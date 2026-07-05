# PowerShell script to scaffold the complete directory structure for the Voxora voice social platform.
# Run this script in the root directory to generate the production-ready boilerplate files.

$root = Get-Item .
Write-Host "Scaffolding Voxora Project Architecture inside: $($root.FullName)" -ForegroundColor Cyan

# 1. Create Core Folders
$folders = @(
    "config",
    "lib",
    "lib/core",
    "lib/core/constants",
    "lib/core/theme",
    "lib/core/router",
    "lib/core/network",
    "lib/core/storage",
    "lib/core/errors",
    "lib/core/utils",
    "lib/shared",
    "lib/shared/widgets",
    "lib/features",
    "lib/features/auth",
    "lib/features/auth/domain",
    "lib/features/auth/domain/entities",
    "lib/features/auth/domain/repository",
    "lib/features/auth/data",
    "lib/features/auth/data/repositories",
    "lib/features/auth/data/datasources",
    "lib/features/auth/presentation",
    "lib/features/auth/presentation/controllers",
    "lib/features/auth/presentation/views",
    "lib/features/auth/presentation/widgets",
    "lib/features/rooms",
    "lib/features/rooms/domain",
    "lib/features/rooms/domain/entities",
    "lib/features/rooms/domain/repository",
    "lib/features/rooms/data",
    "lib/features/rooms/data/repositories",
    "lib/features/rooms/data/datasources",
    "lib/features/rooms/presentation",
    "lib/features/rooms/presentation/controllers",
    "lib/features/rooms/presentation/views",
    "lib/features/rooms/presentation/widgets",
    "lib/features/chat",
    "lib/features/profile"
)

foreach ($folder in $folders) {
    if (-not (Test-Path $folder)) {
        New-Item -ItemType Directory -Path $folder -Force | Out-Null
        Write-Host "Created Directory: $folder" -ForegroundColor Green
    }
}

# 2. Generate configuration files
$envDevContent = @{
    "APP_NAME" = "Voxora Dev"
    "API_BASE_URL" = "https://api-dev.voxora.app"
    "LIVEKIT_HOST" = "wss://sfu-dev.voxora.app"
    "FIREBASE_CLIENT_ID" = "dev-client-id"
} | ConvertTo-Json -Depth 10

$envProdContent = @{
    "APP_NAME" = "Voxora"
    "API_BASE_URL" = "https://api.voxora.app"
    "LIVEKIT_HOST" = "wss://sfu.voxora.app"
    "FIREBASE_CLIENT_ID" = "prod-client-id"
} | ConvertTo-Json -Depth 10

Set-Content -Path "config/env_dev.json" -Value $envDevContent -Force
Set-Content -Path "config/env_prod.json" -Value $envProdContent -Force
Write-Host "Created environment configs in config/" -ForegroundColor Green

# 3. Create analysis_options.yaml
$analysisOptions = @"
include: package:very_good_analysis/analysis_options.yaml

analyzer:
  exclude:
    - "**/*.g.dart"
    - "**/*.freezed.dart"
  errors:
    missing_required_param: error
    missing_return: error
    todo: info

linter:
  rules:
    - prefer_relative_imports: true
    - public_member_api_docs: false
    - always_specify_types: false
    - require_trailing_commas: true
    - avoid_print: error
"@
Set-Content -Path "analysis_options.yaml" -Value $analysisOptions -Force
Write-Host "Created analysis_options.yaml" -ForegroundColor Green

# 4. Create base README.md
$readme = @"
# Voxora - Next Generation Voice Social Platform

This repository is organized according to the Feature-First MVVM-R pattern.

## Architecture Guidelines
- **MVVM Pattern**: View -> ViewModel (Riverpod Notifier) -> Repository -> Datasources.
- **State Management**: Riverpod (with build_runner code generation).
- **Core Integrations**: Firebase (Auth, Firestore, Functions) & LiveKit (SFU Audio streaming).

## Running the Project
Use flavors and configuration files:
```bash
# Run Development Environment
flutter run --flavor development --dart-define-from-file=config/env_dev.json

# Run Production Environment
flutter run --flavor production --dart-define-from-file=config/env_prod.json
```
"@
Set-Content -Path "README.md" -Value $readme -Force
Write-Host "Created README.md" -ForegroundColor Green

# 5. Create boilerplate pubspec.yaml
$pubspec = @"
name: voxora
description: A next-generation voice social platform.
version: 1.0.0+1
publish_to: 'none'

environment:
  sdk: '>=3.2.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  
  # State Management & DI
  flutter_riverpod: ^2.4.9
  riverpod_annotation: ^2.3.3
  
  # Navigation & UI Support
  go_router: ^12.1.3
  cached_network_image: ^3.3.1
  flutter_svg: ^2.0.9
  google_fonts: ^6.1.0
  
  # Network & Local DB
  dio: ^5.4.0
  isar: ^3.1.0+1
  isar_generator: ^3.1.0+1
  
  # Service Integrations
  firebase_core: ^2.24.2
  firebase_auth: ^4.15.3
  cloud_firestore: ^4.13.6
  cloud_functions: ^4.5.2
  livekit_client: ^1.5.3

dev_dependencies:
  flutter_test:
    sdk: flutter
  
  # Code Generation
  build_runner: ^2.4.8
  riverpod_generator: ^2.3.9
  freezed: ^2.4.6
  freezed_annotation: ^2.4.1
  json_serializable: ^6.7.1
  
  # Static Analysis
  very_good_analysis: ^5.1.0
"@
Set-Content -Path "pubspec.yaml" -Value $pubspec -Force
Write-Host "Created pubspec.yaml" -ForegroundColor Green

# 6. Create main.dart placeholder
$mainDart = @"
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

void main() {
  // Bootstrap services here
  runApp(
    const ProviderScope(
      child: VoxoraApp(),
    ),
  );
}

class VoxoraApp extends StatelessWidget {
  const VoxoraApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Voxora',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple, brightness: Brightness.dark),
        useMaterial3: true,
      ),
      home: const Scaffold(
        body: Center(
          child: Text(
            'Welcome to Voxora',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
          ),
        ),
      ),
    );
  }
}
"@
Set-Content -Path "lib/main.dart" -Value $mainDart -Force
Write-Host "Created lib/main.dart" -ForegroundColor Green

Write-Host "Scaffolding Complete!" -ForegroundColor Cyan
