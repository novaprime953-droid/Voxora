import 'dart:convert';
import 'package:http/http.dart' as http;

class AgoraVoiceRepository {
  AgoraVoiceRepository({required this.baseUrl});

  final String baseUrl;

  Future<Map<String, dynamic>> requestToken(
    String channelName,
    String uid,
  ) async {
    final response = await http.post(
      Uri.parse('$baseUrl/voice/token'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'channelName': channelName, 'uid': uid}),
    );
    if (response.statusCode >= 400) {
      throw Exception('Failed to request Agora token: ${response.body}');
    }
    return jsonDecode(response.body) as Map<String, dynamic>;
  }
}
