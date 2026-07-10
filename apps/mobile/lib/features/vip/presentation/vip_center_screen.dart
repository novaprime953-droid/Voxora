import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../core/constants/voxora_assets.dart';
import '../../../core/theme/voxora_theme.dart';
import '../../../shared/widgets/svga_widget.dart';

class VipCenterScreen extends StatefulWidget {
  const VipCenterScreen({super.key});

  @override
  State<VipCenterScreen> createState() => _VipCenterScreenState();
}

class _VipCenterScreenState extends State<VipCenterScreen>
    with SingleTickerProviderStateMixin {
  late final TabController _tabs;
  int _selectedVip = 1;
  int _selectedSvip = 1;

  @override
  void initState() {
    super.initState();
    _tabs = TabController(length: 2, vsync: this);
  }

  @override
  void dispose() {
    _tabs.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: VoxoraShell(
        padding: EdgeInsets.zero,
        child: Column(
          children: [
            _Header(tabs: _tabs),
            Expanded(
              child: TabBarView(
                controller: _tabs,
                children: [
                  _VipTab(
                    selected: _selectedVip,
                    onSelect: (v) => setState(() => _selectedVip = v),
                  ),
                  _SvipTab(
                    selected: _selectedSvip,
                    onSelect: (v) => setState(() => _selectedSvip = v),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _Header extends StatelessWidget {
  const _Header({required this.tabs});
  final TabController tabs;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(16, 52, 16, 0),
      child: Column(
        children: [
          Row(
            children: [
              IconButton(
                icon: const Icon(Icons.arrow_back_ios_new_rounded,
                    color: VoxoraColors.textPrimary),
                onPressed: () => Navigator.pop(context),
              ),
              Text('Premium Center', style: VoxoraTypography.h2),
              const Spacer(),
              Image.asset(VoxoraAssets.svipCenterIcon, height: 32,
                  errorBuilder: (_, __, ___) => const SizedBox.shrink()),
            ],
          ),
          const SizedBox(height: 12),
          Container(
            decoration: BoxDecoration(
              color: VoxoraColors.glass,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: VoxoraColors.glassStroke),
            ),
            child: TabBar(
              controller: tabs,
              labelColor: VoxoraColors.gold,
              unselectedLabelColor: VoxoraColors.textMuted,
              indicatorColor: VoxoraColors.gold,
              indicatorSize: TabBarIndicatorSize.label,
              tabs: const [Tab(text: 'VIP'), Tab(text: 'SVIP')],
            ),
          ),
          const SizedBox(height: 8),
        ],
      ),
    );
  }
}

// ── VIP Tab ──────────────────────────────────────────────────────────────────

class _VipTab extends StatelessWidget {
  const _VipTab({required this.selected, required this.onSelect});
  final int selected;
  final ValueChanged<int> onSelect;

  static const _names = ['', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Crown', 'Legend'];
  static const _prices = ['', '99', '199', '399', '699', '999', '1499', '1999'];
  static const _colors = [
    Colors.transparent,
    Color(0xFFCD7F32), Color(0xFFC0C0C0), Color(0xFFFFD700),
    Color(0xFF00E5FF), Color(0xFF7C4DFF), Color(0xFFFF5EC4), Color(0xFFFFFFFF),
  ];
  static const _benefits = [
    [],
    ['Custom bubble', 'Priority mic', '+5% coins'],
    ['Silver frame', 'VIP badge', '+10% coins', 'Exclusive emojis'],
    ['Gold frame', 'VIP lounge', '+20% coins', 'Custom nickname color'],
    ['Platinum frame', 'Skip queue', '+30% coins', 'Priority support'],
    ['Diamond frame', 'All rooms free', '+40% coins', 'Personal manager'],
    ['Crown frame', 'Create VIP rooms', '+50% coins', 'Crown badge'],
    ['Legend frame', 'Unlimited perks', '+60% coins', 'Legend status'],
  ];

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        children: [
          // Level selector row
          SizedBox(
            height: 72,
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              itemCount: 7,
              itemBuilder: (context, i) {
                final level = i + 1;
                final isSelected = selected == level;
                return GestureDetector(
                  onTap: () => onSelect(level),
                  child: AnimatedContainer(
                    duration: const Duration(milliseconds: 200),
                    margin: const EdgeInsets.only(right: 10),
                    width: 60,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                        color: isSelected ? _colors[level] : VoxoraColors.glassStroke,
                        width: isSelected ? 2 : 1,
                      ),
                      color: isSelected
                          ? _colors[level].withValues(alpha: 0.15)
                          : VoxoraColors.glass,
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        _VipIconAsset(level: level, size: 32),
                        const SizedBox(height: 4),
                        Text('V$level',
                            style: VoxoraTypography.caption.copyWith(
                                color: isSelected ? _colors[level] : VoxoraColors.textMuted,
                                fontSize: 10)),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),

          const SizedBox(height: 20),

          // Selected tier card
          _VipTierCard(
            level: selected,
            name: _names[selected],
            price: _prices[selected],
            color: _colors[selected],
            benefits: _benefits[selected],
          ).animate().fadeIn(duration: 300.ms).slideY(begin: 0.1),
        ],
      ),
    );
  }
}

class _VipIconAsset extends StatelessWidget {
  const _VipIconAsset({required this.level, required this.size});
  final int level;
  final double size;

  @override
  Widget build(BuildContext context) {
    return Image.asset(
      VoxoraAssets.vipIconBg(level),
      width: size, height: size, fit: BoxFit.contain,
      errorBuilder: (_, __, ___) => Icon(Icons.workspace_premium,
          size: size, color: VoxoraColors.gold),
    );
  }
}

class _VipTierCard extends StatelessWidget {
  const _VipTierCard({
    required this.level,
    required this.name,
    required this.price,
    required this.color,
    required this.benefits,
  });
  final int level;
  final String name;
  final String price;
  final Color color;
  final List<String> benefits;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: color.withValues(alpha: 0.4)),
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [color.withValues(alpha: 0.15), VoxoraColors.glass],
        ),
      ),
      child: Column(
        children: [
          // Top banner
          ClipRRect(
            borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
            child: Stack(
              children: [
                Image.asset(
                  VoxoraAssets.vipTopBg(level),
                  width: double.infinity, height: 120, fit: BoxFit.cover,
                  errorBuilder: (_, __, ___) => Container(
                    height: 120,
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        colors: [color.withValues(alpha: 0.4), Colors.transparent],
                      ),
                    ),
                  ),
                ),
                Positioned(
                  bottom: 12, left: 16,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('VIP $level — $name',
                          style: VoxoraTypography.h2.copyWith(color: color)),
                      Text('\$$price / month',
                          style: VoxoraTypography.caption.copyWith(color: Colors.white70)),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // Benefits
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              children: [
                ...benefits.map((b) => Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: Row(
                    children: [
                      Icon(Icons.check_circle_rounded, size: 16, color: color),
                      const SizedBox(width: 10),
                      Text(b, style: VoxoraTypography.bodyMedium),
                    ],
                  ),
                )),
                const SizedBox(height: 8),
                // Line asset
                Image.asset(
                  VoxoraAssets.vipLine(level),
                  height: 4, width: double.infinity, fit: BoxFit.fill,
                  errorBuilder: (_, __, ___) => Divider(color: color.withValues(alpha: 0.3)),
                ),
                const SizedBox(height: 16),
                VoxoraButton(
                  text: 'Upgrade to VIP $level — \$$price',
                  style: VoxoraButtonStyle.secondary,
                  onPressed: () {},
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// ── SVIP Tab ─────────────────────────────────────────────────────────────────

class _SvipTab extends StatelessWidget {
  const _SvipTab({required this.selected, required this.onSelect});
  final int selected;
  final ValueChanged<int> onSelect;

  static const _names = ['', 'Star', 'Nova', 'Galaxy', 'Nebula', 'Cosmos', 'Universe'];
  static const _prices = ['', '299', '599', '999', '1499', '1999', '2999'];
  static const _colors = [
    Colors.transparent,
    Color(0xFFFFD700), Color(0xFF00E5FF), Color(0xFFFF5EC4),
    Color(0xFF7C4DFF), Color(0xFFFF6B4A), Color(0xFFFFFFFF),
  ];

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        children: [
          // SVIP level selector
          SizedBox(
            height: 80,
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              itemCount: 6,
              itemBuilder: (context, i) {
                final level = i + 1;
                final isSelected = selected == level;
                return GestureDetector(
                  onTap: () => onSelect(level),
                  child: AnimatedContainer(
                    duration: const Duration(milliseconds: 200),
                    margin: const EdgeInsets.only(right: 10),
                    width: 68,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                        color: isSelected ? _colors[level] : VoxoraColors.glassStroke,
                        width: isSelected ? 2 : 1,
                      ),
                      color: isSelected
                          ? _colors[level].withValues(alpha: 0.15)
                          : VoxoraColors.glass,
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Image.asset(
                          VoxoraAssets.svipHead(level),
                          width: 36, height: 36, fit: BoxFit.contain,
                          errorBuilder: (_, __, ___) => Icon(
                            Icons.star_rounded,
                            size: 36, color: _colors[level],
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text('S$level',
                            style: VoxoraTypography.caption.copyWith(
                                color: isSelected ? _colors[level] : VoxoraColors.textMuted,
                                fontSize: 10)),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),

          const SizedBox(height: 20),

          // SVIP entry animation preview
          Container(
            height: 200,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: _colors[selected].withValues(alpha: 0.4)),
              color: Colors.black,
            ),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(20),
              child: Stack(
                alignment: Alignment.center,
                children: [
                  SvgaWidget(
                    assetPath: VoxoraAssets.svipEntry(selected),
                    width: double.infinity,
                    height: 200,
                    fit: BoxFit.cover,
                  ),
                  Positioned(
                    bottom: 8,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                      decoration: BoxDecoration(
                        color: Colors.black54,
                        borderRadius: BorderRadius.circular(99),
                      ),
                      child: Text('Entry Animation Preview',
                          style: VoxoraTypography.caption),
                    ),
                  ),
                ],
              ),
            ),
          ).animate().fadeIn(duration: 300.ms),

          const SizedBox(height: 16),

          // SVIP card
          _SvipTierCard(
            level: selected,
            name: _names[selected],
            price: _prices[selected],
            color: _colors[selected],
          ).animate().fadeIn(duration: 300.ms).slideY(begin: 0.1),
        ],
      ),
    );
  }
}

class _SvipTierCard extends StatelessWidget {
  const _SvipTierCard({
    required this.level,
    required this.name,
    required this.price,
    required this.color,
  });
  final int level;
  final String name;
  final String price;
  final Color color;

  static const _perks = [
    [],
    ['Exclusive SVIP entry animation', 'SVIP badge on profile', 'SVIP mic seat icon', '+10% gift bonus'],
    ['Nova entry animation', 'Nova frame', 'SVIP lounge access', '+20% gift bonus'],
    ['Galaxy entry animation', 'Galaxy frame', 'PK priority', '+30% gift bonus'],
    ['Nebula entry animation', 'Nebula frame', 'Create SVIP rooms', '+40% gift bonus'],
    ['Cosmos entry animation', 'Cosmos frame', 'Unlimited rooms', '+50% gift bonus'],
    ['Universe entry animation', 'Universe frame', 'God mode perks', '+60% gift bonus'],
  ];

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: color.withValues(alpha: 0.4)),
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [color.withValues(alpha: 0.12), VoxoraColors.glass],
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Image.asset(VoxoraAssets.svipBadgeBg(level), height: 40,
                  errorBuilder: (_, __, ___) => Icon(Icons.star, color: color, size: 40)),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('SVIP $level — $name',
                      style: VoxoraTypography.h3.copyWith(color: color)),
                  Text('\$$price / month',
                      style: VoxoraTypography.caption),
                ],
              ),
            ],
          ),
          const SizedBox(height: 16),
          ..._perks[level].map((p) => Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: Row(
              children: [
                Icon(Icons.auto_awesome, size: 14, color: color),
                const SizedBox(width: 8),
                Text(p, style: VoxoraTypography.bodyMedium),
              ],
            ),
          )),
          const SizedBox(height: 16),
          VoxoraButton(
            text: 'Upgrade to SVIP $level — \$$price',
            style: VoxoraButtonStyle.primary,
            onPressed: () {},
          ),
        ],
      ),
    );
  }
}
