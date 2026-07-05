import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/providers/service_providers.dart';
import '../../../core/theme/voxora_theme.dart';

final adminDashboardProvider = FutureProvider<AdminDashboard>((ref) async {
  final api = ref.watch(voxoraApiClientProvider);
  final result = await api.post('admin/dashboard');
  return AdminDashboard.fromJson(result);
});

class AdminDashboard {
  const AdminDashboard({
    required this.metrics,
    required this.rooms,
    required this.reports,
    required this.gifts,
  });

  final Map<String, int> metrics;
  final List<Map<String, dynamic>> rooms;
  final List<Map<String, dynamic>> reports;
  final List<Map<String, dynamic>> gifts;

  factory AdminDashboard.fromJson(Map<String, dynamic> json) {
    List<Map<String, dynamic>> list(String key) {
      return (json[key] as List? ?? const [])
          .map((item) => Map<String, dynamic>.from(item as Map))
          .toList();
    }

    return AdminDashboard(
      metrics: Map<String, int>.from(
        (json['metrics'] as Map? ?? const {}).map(
          (key, value) => MapEntry(key.toString(), (value as num).toInt()),
        ),
      ),
      rooms: list('rooms'),
      reports: list('reports'),
      gifts: list('gifts'),
    );
  }
}

class AdminDashboardScreen extends ConsumerWidget {
  const AdminDashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final dashboard = ref.watch(adminDashboardProvider);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Command Center'),
        actions: [
          IconButton(
            tooltip: 'Refresh',
            icon: const Icon(Icons.refresh),
            onPressed: () => ref.invalidate(adminDashboardProvider),
          ),
        ],
      ),
      body: VoxoraShell(
        child: dashboard.when(
          loading: () => const Center(
            child: CircularProgressIndicator(color: VoxoraColors.electricCyan),
          ),
          error: (error, _) => Center(
            child: VoxoraGlassContainer(
              isGlowing: true,
              child: Text(
                error.toString(),
                textAlign: TextAlign.center,
                style: VoxoraTypography.bodyMedium.copyWith(
                  color: VoxoraColors.rose,
                ),
              ),
            ),
          ),
          data: (data) => ListView(
            children: [
              Text('Voxora Ops', style: VoxoraTypography.display),
              const SizedBox(height: VoxoraSpacing.sm),
              Text(
                'Live platform health, moderation queue, VIP economy, and room activity.',
                style: VoxoraTypography.bodyMedium,
              ),
              const SizedBox(height: VoxoraSpacing.xl),
              GridView.count(
                crossAxisCount: MediaQuery.sizeOf(context).width > 720 ? 4 : 2,
                childAspectRatio: 1.45,
                crossAxisSpacing: VoxoraSpacing.sm,
                mainAxisSpacing: VoxoraSpacing.sm,
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                children: [
                  _MetricCard(
                    icon: Icons.people_outline,
                    label: 'Users',
                    value: data.metrics['totalUsers'] ?? 0,
                  ),
                  _MetricCard(
                    icon: Icons.mic_none,
                    label: 'Rooms',
                    value: data.metrics['totalRooms'] ?? 0,
                  ),
                  _MetricCard(
                    icon: Icons.report_outlined,
                    label: 'Reports',
                    value: data.metrics['totalReports'] ?? 0,
                  ),
                  _MetricCard(
                    icon: Icons.shield_outlined,
                    label: 'Open',
                    value: data.metrics['openReports'] ?? 0,
                  ),
                ],
              ),
              const SizedBox(height: VoxoraSpacing.xl),
              _Section(
                title: 'Rooms',
                icon: Icons.graphic_eq,
                children: [
                  for (final room in data.rooms)
                    _InfoRow(
                      title: room['title']?.toString() ?? 'Untitled',
                      subtitle:
                          '${room['topic'] ?? 'Social'} - ${room['listenerCount'] ?? 0} listening',
                      trailing: room['endedAt'] == null ? 'live' : 'ended',
                    ),
                ],
              ),
              const SizedBox(height: VoxoraSpacing.md),
              _Section(
                title: 'Moderation',
                icon: Icons.gavel_outlined,
                children: [
                  for (final report in data.reports)
                    _InfoRow(
                      title: report['targetType']?.toString() ?? 'report',
                      subtitle: report['reason']?.toString() ?? '',
                      trailing: report['status']?.toString() ?? 'open',
                    ),
                ],
              ),
              const SizedBox(height: VoxoraSpacing.md),
              _Section(
                title: 'VIP Economy',
                icon: Icons.diamond_outlined,
                children: [
                  for (final gift in data.gifts)
                    _InfoRow(
                      title: gift['giftName']?.toString() ?? 'Gift',
                      subtitle: 'Room ${gift['roomId'] ?? ''}',
                      trailing: '+${gift['total'] ?? 0}',
                    ),
                ],
              ),
              const SizedBox(height: VoxoraSpacing.md),
              const _Section(
                title: 'Operations',
                icon: Icons.tune,
                children: [
                  _InfoRow(
                    title: 'Notifications',
                    subtitle: 'Campaign composer and delivery analytics boundary',
                    trailing: 'ready',
                  ),
                  _InfoRow(
                    title: 'Payments',
                    subtitle: 'Wallet ledger, purchase verification, refunds',
                    trailing: 'server',
                  ),
                  _InfoRow(
                    title: 'Analytics',
                    subtitle: 'Retention, room duration, gifts, VIP conversion',
                    trailing: 'tracked',
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _MetricCard extends StatelessWidget {
  const _MetricCard({
    required this.icon,
    required this.label,
    required this.value,
  });

  final IconData icon;
  final String label;
  final int value;

  @override
  Widget build(BuildContext context) {
    return VoxoraGlassContainer(
      padding: const EdgeInsets.all(VoxoraSpacing.md),
      isGlowing: label == 'Open' && value > 0,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Icon(icon, color: VoxoraColors.electricCyan),
          Text('$value', style: VoxoraTypography.h1),
          Text(label, style: VoxoraTypography.caption),
        ],
      ),
    );
  }
}

class _Section extends StatelessWidget {
  const _Section({
    required this.title,
    required this.icon,
    required this.children,
  });

  final String title;
  final IconData icon;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    return VoxoraGlassContainer(
      padding: const EdgeInsets.all(VoxoraSpacing.md),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, color: VoxoraColors.electricCyan),
              const SizedBox(width: VoxoraSpacing.sm),
              Text(title, style: VoxoraTypography.h2),
            ],
          ),
          const SizedBox(height: VoxoraSpacing.md),
          if (children.isEmpty)
            Text('No activity yet', style: VoxoraTypography.bodyMedium)
          else
            ...children,
        ],
      ),
    );
  }
}

class _InfoRow extends StatelessWidget {
  const _InfoRow({
    required this.title,
    required this.subtitle,
    required this.trailing,
  });

  final String title;
  final String subtitle;
  final String trailing;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: VoxoraSpacing.sm),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: VoxoraTypography.h3),
                Text(subtitle, style: VoxoraTypography.caption),
              ],
            ),
          ),
          const SizedBox(width: VoxoraSpacing.sm),
          Chip(label: Text(trailing.toUpperCase())),
        ],
      ),
    );
  }
}
