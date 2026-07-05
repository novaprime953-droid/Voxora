import 'package:dio/dio.dart';
import 'package:firebase_auth/firebase_auth.dart';

import '../config/app_environment.dart';

class VoxoraApiClient {
  VoxoraApiClient({
    required FirebaseAuth auth,
    required AppEnvironment environment,
    Dio? dio,
  })  : _auth = auth,
        _environment = environment,
        _dio = dio ??
            Dio(
              BaseOptions(
                connectTimeout: const Duration(seconds: 20),
                receiveTimeout: const Duration(seconds: 30),
                headers: const {'Content-Type': 'application/json'},
              ),
            );

  final FirebaseAuth _auth;
  final AppEnvironment _environment;
  final Dio _dio;

  Future<Map<String, dynamic>> post(
    String path, {
    Map<String, dynamic> data = const {},
  }) async {
    final user = _auth.currentUser;
    if (user == null) {
      throw Exception('Authentication required.');
    }

    final token = await user.getIdToken();
    final response = await _dio.post<Object?>(
      _url(path),
      data: data,
      options: Options(headers: {'Authorization': 'Bearer $token'}),
    );

    return Map<String, dynamic>.from(response.data as Map? ?? const {});
  }

  String _url(String path) {
    final base = _environment.apiBaseUrl.replaceFirst(RegExp(r'/$'), '');
    final cleanPath = path.replaceFirst(RegExp(r'^/'), '');
    return '$base/api/$cleanPath';
  }
}
