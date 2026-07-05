import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:voxora/features/auth/presentation/views/splash_screen.dart';

void main() {
  testWidgets('Splash screen shows premium hero content', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: SplashScreen()));

    expect(find.text('VOXORA'), findsOneWidget);
    expect(find.textContaining('premium voice rooms'), findsOneWidget);
    expect(find.text('Network ready'), findsOneWidget);
  });
}
