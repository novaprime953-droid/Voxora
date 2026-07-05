import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:livekit_client/livekit_client.dart';

import '../../../../core/config/app_environment.dart';
import '../../../../core/models/firestore_converters.dart';
import '../../../../core/services/voxora_api_client.dart';
import '../../domain/entities/voice_room.dart';
import '../../domain/repository/room_repository.dart';

class RoomRepositoryImpl implements RoomRepository {
  RoomRepositoryImpl({
    required FirebaseAuth firebaseAuth,
    required FirebaseFirestore firestore,
    required VoxoraApiClient apiClient,
    required AppEnvironment environment,
  })  : _auth = firebaseAuth,
        _firestore = firestore,
        _apiClient = apiClient,
        _environment = environment;

  final FirebaseAuth _auth;
  final FirebaseFirestore _firestore;
  final VoxoraApiClient _apiClient;
  final AppEnvironment _environment;

  String get _currentUid {
    final uid = _auth.currentUser?.uid;
    if (uid == null) {
      throw Exception('Authentication required.');
    }
    return uid;
  }

  @override
  Stream<List<VoiceRoom>> get activeRooms {
    return _firestore
        .collection('rooms')
        .where('endedAt', isNull: true)
        .orderBy('createdAt', descending: true)
        .limit(50)
        .snapshots()
        .map(
          (snapshot) => snapshot.docs
              .map((doc) => VoiceRoom.fromJson(documentData(doc)))
              .toList(),
        );
  }

  @override
  Future<VoiceRoom> createRoom({
    required String title,
    required VoiceRoomType type,
    String topic = 'Social',
    bool isTemporary = true,
    DateTime? scheduledFor,
    String? communityId,
  }) async {
    final roomId = _firestore.collection('rooms').doc().id;
    final now = DateTime.now();
    final room = VoiceRoom(
      id: roomId,
      title: title.trim(),
      hostId: _currentUid,
      type: type,
      topic: topic.trim().isEmpty ? 'Social' : topic.trim(),
      isTemporary: isTemporary,
      scheduledFor: scheduledFor,
      createdAt: now,
      livekitRoomName: 'voxora_$roomId',
      activeSpeakers: [_currentUid],
      listenerCount: 1,
      communityId: communityId,
    );

    await _firestore.collection('rooms').doc(roomId).set(room.toJson());
    await _firestore
        .collection('roomParticipants')
        .doc(roomId)
        .collection('items')
        .doc(_currentUid)
        .set({
      'uid': _currentUid,
      'role': 'host',
      'muted': false,
      'joinedAt': FieldValue.serverTimestamp(),
      'lastActiveAt': FieldValue.serverTimestamp(),
    });
    return room;
  }

  @override
  Future<Room> joinRoom(String roomId) async {
    final data = await _apiClient.post('livekit/token', data: {'roomId': roomId});
    final token = data['token'] as String?;
    final wsUrl = data['wsUrl'] as String? ?? _environment.livekitHost;

    if (token == null || token.isEmpty) {
      throw Exception('LiveKit token was not returned by backend.');
    }

    final room = Room(
      roomOptions: const RoomOptions(
        adaptiveStream: true,
        defaultAudioPublishOptions: AudioPublishOptions(
          dtx: true,
        ),
      ),
    );
    await room.connect(wsUrl, token);

    return room;
  }

  @override
  Future<void> leaveRoom(Room room, String roomId) async {
    await room.disconnect();
    await _apiClient.post('rooms/leave', data: {'roomId': roomId});
  }

  @override
  Future<void> raiseHand(String roomId) {
    return _apiClient.post('rooms/request-speaker', data: {'roomId': roomId});
  }

  @override
  Future<void> lowerHand(String roomId) {
    return _apiClient.post('rooms/cancel-speaker', data: {'roomId': roomId});
  }

  @override
  Future<void> promoteToSpeaker(String roomId, String participantUid) {
    return _apiClient.post('rooms/promote', data: {
      'roomId': roomId,
      'participantUid': participantUid,
    });
  }

  @override
  Future<void> demoteToListener(String roomId, String participantUid) {
    return _apiClient.post('rooms/demote', data: {
      'roomId': roomId,
      'participantUid': participantUid,
    });
  }
}
