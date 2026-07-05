import '../../../core/services/voxora_api_client.dart';

class AiRepository {
  const AiRepository({required VoxoraApiClient apiClient})
    : _apiClient = apiClient;

  final VoxoraApiClient _apiClient;

  Future<String> generateRoomIdeas(String vibe) async {
    final data = await _apiClient.post('ai/room-ideas', data: {'vibe': vibe});
    return data['text'] as String? ?? '';
  }

  Future<bool> moderateText(String text) async {
    final data = await _apiClient.post('moderation/text', data: {'text': text});
    return data['allowed'] as bool? ?? true;
  }
}
