class AppEnvironment {
  const AppEnvironment({
    required this.name,
    required this.apiBaseUrl,
    required this.livekitHost,
    required this.enableFirebase,
  });

  final String name;
  final String apiBaseUrl;
  final String livekitHost;
  final bool enableFirebase;

  static const current = AppEnvironment(
    name: String.fromEnvironment('APP_NAME', defaultValue: 'Voxora Dev'),
    apiBaseUrl: String.fromEnvironment(
      'API_BASE_URL',
      defaultValue: 'https://api-dev.voxora.app',
    ),
    livekitHost: String.fromEnvironment(
      'LIVEKIT_HOST',
      defaultValue: 'wss://sfu-dev.voxora.app',
    ),
    enableFirebase: bool.fromEnvironment(
      'ENABLE_FIREBASE',
      defaultValue: true,
    ),
  );
}
