import 'package:livekit_client/livekit_client.dart';

import '../entities/voice_room.dart';

abstract class RoomRepository {
  Stream<List<VoiceRoom>> get activeRooms;

  Future<VoiceRoom> createRoom({
    required String title,
    required VoiceRoomType type,
    String topic,
    bool isTemporary,
    DateTime? scheduledFor,
    String? communityId,
  });

  Future<Room> joinRoom(String roomId);

  Future<void> leaveRoom(Room room, String roomId);

  Future<void> raiseHand(String roomId);

  Future<void> lowerHand(String roomId);

  Future<void> promoteToSpeaker(String roomId, String participantUid);

  Future<void> demoteToListener(String roomId, String participantUid);
}
