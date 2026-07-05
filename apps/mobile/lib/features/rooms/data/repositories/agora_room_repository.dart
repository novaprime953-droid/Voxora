import 'dart:convert';
import 'package:http/http.dart' as http;

class AgoraRoomRepository {
  AgoraRoomRepository({required this.baseUrl});

  final String baseUrl;

  Future<Map<String, dynamic>> createRoom(Map<String, dynamic> payload) async {
    final response = await http.post(
      Uri.parse('$baseUrl/rooms'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode(payload),
    );
    if (response.statusCode >= 400) {
      throw Exception('Failed to create room: ${response.body}');
    }
    return jsonDecode(response.body) as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> joinRoom(String roomId, String userId) async {
    final response = await http.post(
      Uri.parse('$baseUrl/rooms/$roomId/join'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'userId': userId}),
    );
    if (response.statusCode >= 400) {
      throw Exception('Failed to join room: ${response.body}');
    }
    return jsonDecode(response.body) as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> requestSeat(
    String roomId,
    String userId,
    String seatId,
  ) async {
    final response = await http.post(
      Uri.parse('$baseUrl/rooms/$roomId/seats/request'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'userId': userId, 'seatId': seatId}),
    );
    if (response.statusCode >= 400) {
      throw Exception('Failed to request seat: ${response.body}');
    }
    return jsonDecode(response.body) as Map<String, dynamic>;
  }
}
