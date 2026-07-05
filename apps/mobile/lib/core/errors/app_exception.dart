class AppException implements Exception {
  const AppException(this.message, {this.code, this.cause});

  final String message;
  final String? code;
  final Object? cause;

  @override
  String toString() => code == null ? message : '$code: $message';
}

class AuthAppException extends AppException {
  const AuthAppException(super.message, {super.code, super.cause});
}

class NetworkAppException extends AppException {
  const NetworkAppException(super.message, {super.code, super.cause});
}

class PermissionAppException extends AppException {
  const PermissionAppException(super.message, {super.code, super.cause});
}
