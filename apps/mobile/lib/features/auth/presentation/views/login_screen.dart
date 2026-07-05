import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../controllers/auth_controller.dart';

class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key});

  @override
  ConsumerState<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends ConsumerState<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _nameController = TextEditingController();
  bool _isRegistering = false;

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    _nameController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final auth = ref.watch(authControllerProvider);

    ref.listen(authControllerProvider, (previous, next) {
      next.whenOrNull(
        error: (error, stackTrace) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text(error.toString())),
          );
        },
      );
    });

    return Scaffold(
      body: VoxoraShell(
        child: Center(
          child: SingleChildScrollView(
            child: Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Text(
                    'VOXORA',
                    textAlign: TextAlign.center,
                    style: VoxoraTypography.display.copyWith(
                      color: VoxoraColors.electricCyan,
                    ),
                  ),
                  const SizedBox(height: VoxoraSpacing.sm),
                  Text(
                    'Premium live voice rooms and communities.',
                    textAlign: TextAlign.center,
                    style: VoxoraTypography.bodyMedium,
                  ),
                  const SizedBox(height: VoxoraSpacing.xxl),
                  VoxoraGlassContainer(
                    isGlowing: true,
                    child: Column(
                      children: [
                        if (_isRegistering) ...[
                          TextFormField(
                            controller: _nameController,
                            textInputAction: TextInputAction.next,
                            decoration: const InputDecoration(
                              labelText: 'Display name',
                            ),
                            validator: (value) =>
                                value == null || value.trim().length < 2
                                    ? 'Enter your display name'
                                    : null,
                          ),
                          const SizedBox(height: VoxoraSpacing.md),
                        ],
                        TextFormField(
                          controller: _emailController,
                          keyboardType: TextInputType.emailAddress,
                          textInputAction: TextInputAction.next,
                          decoration: const InputDecoration(labelText: 'Email'),
                          validator: (value) =>
                              value != null && value.contains('@')
                                  ? null
                                  : 'Enter a valid email',
                        ),
                        const SizedBox(height: VoxoraSpacing.md),
                        TextFormField(
                          controller: _passwordController,
                          obscureText: true,
                          decoration:
                              const InputDecoration(labelText: 'Password'),
                          validator: (value) =>
                              value != null && value.length >= 6
                                  ? null
                                  : 'Use at least 6 characters',
                        ),
                        const SizedBox(height: VoxoraSpacing.xl),
                        VoxoraButton(
                          text: _isRegistering ? 'Create Account' : 'Sign In',
                          icon: Icons.lock_open_outlined,
                          isLoading: auth.isLoading,
                          onPressed: _submit,
                        ),
                        const SizedBox(height: VoxoraSpacing.md),
                        VoxoraButton(
                          text: 'Continue with Google',
                          icon: Icons.g_mobiledata,
                          style: VoxoraButtonStyle.glass,
                          isLoading: auth.isLoading,
                          onPressed: () => ref
                              .read(authControllerProvider.notifier)
                              .signInWithGoogle(),
                        ),
                        const SizedBox(height: VoxoraSpacing.md),
                        VoxoraButton(
                          text: 'Enter as Guest',
                          icon: Icons.person_outline,
                          style: VoxoraButtonStyle.secondary,
                          isLoading: auth.isLoading,
                          onPressed: () => ref
                              .read(authControllerProvider.notifier)
                              .signInAnonymously(),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: VoxoraSpacing.lg),
                  TextButton(
                    onPressed: () {
                      setState(() => _isRegistering = !_isRegistering);
                    },
                    child: Text(
                      _isRegistering
                          ? 'Already have an account? Sign in'
                          : 'New to Voxora? Create an account',
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) {
      return;
    }
    final controller = ref.read(authControllerProvider.notifier);
    final email = _emailController.text.trim();
    final password = _passwordController.text;
    if (_isRegistering) {
      await controller.signUpWithEmailAndPassword(
        email,
        password,
        _nameController.text.trim(),
      );
      return;
    }
    await controller.signInWithEmailAndPassword(email, password);
  }
}
