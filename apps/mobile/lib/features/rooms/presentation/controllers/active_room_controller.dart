import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:livekit_client/livekit_client.dart';

import '../../../../core/config/app_environment.dart';
import '../../../../core/providers/firebase_providers.dart';
import '../../../../core/providers/service_providers.dart';
import '../../data/repositories/room_repository_impl.dart';
import '../../domain/entities/voice_room.dart';
import '../../domain/repository/room_repository.dart';

final roomRepositoryProvider = Provider<RoomRepository>((ref) {
  return RoomRepositoryImpl(
    firebaseAuth: ref.watch(firebaseAuthProvider),
    firestore: ref.watch(firestoreProvider),
    apiClient: ref.watch(voxoraApiClientProvider),
    environment: AppEnvironment.current,
  );
});

final activeRoomsListProvider = StreamProvider<List<VoiceRoom>>((ref) {
  return ref.watch(roomRepositoryProvider).activeRooms;
});

class ActiveRoomState {
  const ActiveRoomState({
    this.voiceRoom,
    this.livekitRoom,
    this.isMuted = true,
    this.hasHandRaised = false,
    this.errorMessage,
    this.isJoining = false,
  });

  final VoiceRoom? voiceRoom;
  final Room? livekitRoom;
  final bool isMuted;
  final bool hasHandRaised;
  final String? errorMessage;
  final bool isJoining;

  ActiveRoomState copyWith({
    VoiceRoom? voiceRoom,
    Room? livekitRoom,
    bool? isMuted,
    bool? hasHandRaised,
    String? errorMessage,
    bool clearError = false,
    bool? isJoining,
  }) {
    return ActiveRoomState(
      voiceRoom: voiceRoom ?? this.voiceRoom,
      livekitRoom: livekitRoom ?? this.livekitRoom,
      isMuted: isMuted ?? this.isMuted,
      hasHandRaised: hasHandRaised ?? this.hasHandRaised,
      errorMessage: clearError ? null : errorMessage ?? this.errorMessage,
      isJoining: isJoining ?? this.isJoining,
    );
  }
}

class ActiveRoomController extends StateNotifier<ActiveRoomState> {
  ActiveRoomController(this._repository) : super(const ActiveRoomState());

  final RoomRepository _repository;

  Future<VoiceRoom> createRoom({
    required String title,
    required VoiceRoomType type,
    String topic = 'Social',
    String? communityId,
  }) {
    return _repository.createRoom(
      title: title,
      type: type,
      topic: topic,
      communityId: communityId,
    );
  }

  Future<void> joinVoiceRoom(VoiceRoom room) async {
    state = ActiveRoomState(voiceRoom: room, isJoining: true);
    try {
      final livekitRoom = await _repository.joinRoom(room.id);
      final identity = livekitRoom.localParticipant?.identity;
      final canSpeak = room.hostId == identity || room.activeSpeakers.contains(identity);
      await livekitRoom.localParticipant?.setMicrophoneEnabled(canSpeak);
      state = state.copyWith(
        livekitRoom: livekitRoom,
        isJoining: false,
        isMuted: !canSpeak,
        clearError: true,
      );
    } catch (error) {
      state = state.copyWith(
        isJoining: false,
        errorMessage: error.toString(),
      );
    }
  }

  Future<void> toggleMute() async {
    final room = state.livekitRoom;
    if (room == null) {
      return;
    }
    final nextMuted = !state.isMuted;
    await room.localParticipant?.setMicrophoneEnabled(!nextMuted);
    state = state.copyWith(isMuted: nextMuted);
  }

  Future<void> toggleHand() async {
    final room = state.voiceRoom;
    if (room == null) {
      return;
    }
    final nextRaised = !state.hasHandRaised;
    if (nextRaised) {
      await _repository.raiseHand(room.id);
    } else {
      await _repository.lowerHand(room.id);
    }
    state = state.copyWith(hasHandRaised: nextRaised);
  }

  Future<void> promoteToSpeaker(String participantUid) async {
    final room = state.voiceRoom;
    if (room == null) {
      return;
    }
    await _repository.promoteToSpeaker(room.id, participantUid);
  }

  Future<void> demoteToListener(String participantUid) async {
    final room = state.voiceRoom;
    if (room == null) {
      return;
    }
    await _repository.demoteToListener(room.id, participantUid);
  }

  Future<void> leave() async {
    final livekitRoom = state.livekitRoom;
    final voiceRoom = state.voiceRoom;
    if (livekitRoom != null && voiceRoom != null) {
      await _repository.leaveRoom(livekitRoom, voiceRoom.id);
    }
    state = const ActiveRoomState();
  }
}

final activeRoomControllerProvider =
    StateNotifierProvider<ActiveRoomController, ActiveRoomState>((ref) {
  return ActiveRoomController(ref.watch(roomRepositoryProvider));
});
