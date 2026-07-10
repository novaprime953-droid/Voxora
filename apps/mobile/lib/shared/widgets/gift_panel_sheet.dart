import 'package:flutter/material.dart';
import '../../core/constants/voxora_assets.dart';
import '../../core/theme/voxora_theme.dart';
import 'svga_widget.dart';

class GiftItem {
  const GiftItem({
    required this.name,
    required this.coins,
    required this.assetPath,
    this.isSuper = false,
    this.isLucky = false,
  });
  final String name;
  final int coins;
  final String assetPath;
  final bool isSuper;
  final bool isLucky;
}

final _gifts = [
  const GiftItem(name: 'Super Gift 1', coins: 1000, assetPath: VoxoraAssets.giftSuper1, isSuper: true),
  const GiftItem(name: 'Super Gift 2', coins: 2000, assetPath: VoxoraAssets.giftSuper2, isSuper: true),
  const GiftItem(name: 'Super Gift 3', coins: 5000, assetPath: VoxoraAssets.giftSuper3, isSuper: true),
  const GiftItem(name: 'Lucky x10',   coins: 10,   assetPath: VoxoraAssets.giftLucky10,   isLucky: true),
  const GiftItem(name: 'Lucky x50',   coins: 50,   assetPath: VoxoraAssets.giftLucky50,   isLucky: true),
  const GiftItem(name: 'Lucky x100',  coins: 100,  assetPath: VoxoraAssets.giftLucky100,  isLucky: true),
  const GiftItem(name: 'Lucky x1000', coins: 1000, assetPath: VoxoraAssets.giftLucky1000, isLucky: true),
];

class GiftPanelSheet extends StatefulWidget {
  const GiftPanelSheet({required this.onSend, super.key});
  final void Function(GiftItem gift, int count) onSend;

  static Future<void> show(BuildContext context, void Function(GiftItem, int) onSend) {
    return showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => GiftPanelSheet(onSend: onSend),
    );
  }

  @override
  State<GiftPanelSheet> createState() => _GiftPanelSheetState();
}

class _GiftPanelSheetState extends State<GiftPanelSheet>
    with SingleTickerProviderStateMixin {
  late final TabController _tabs;
  GiftItem? _selected;
  int _count = 1;
  bool _playing = false;

  @override
  void initState() {
    super.initState();
    _tabs = TabController(length: 3, vsync: this);
    _selected = _gifts.first;
  }

  @override
  void dispose() {
    _tabs.dispose();
    super.dispose();
  }

  List<GiftItem> get _tabGifts {
    switch (_tabs.index) {
      case 1: return _gifts.where((g) => g.isSuper).toList();
      case 2: return _gifts.where((g) => g.isLucky).toList();
      default: return _gifts;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      height: MediaQuery.of(context).size.height * 0.52,
      decoration: BoxDecoration(
        borderRadius: const BorderRadius.vertical(top: Radius.circular(28)),
        gradient: const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFF151129), Color(0xFF0A0F1F)],
        ),
        border: Border.all(color: VoxoraColors.glassStroke),
      ),
      child: Column(
        children: [
          // Handle
          Container(
            margin: const EdgeInsets.only(top: 10),
            width: 40, height: 4,
            decoration: BoxDecoration(
              color: VoxoraColors.glassStroke,
              borderRadius: BorderRadius.circular(99),
            ),
          ),

          // Header with banner
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            child: Row(
              children: [
                Image.asset(VoxoraAssets.giftPanelBanner, height: 28, fit: BoxFit.contain,
                    errorBuilder: (_, __, ___) => const SizedBox.shrink()),
                const SizedBox(width: 8),
                Text('Gift Store', style: VoxoraTypography.h3),
                const Spacer(),
                Image.asset(VoxoraAssets.giftVoice, height: 24,
                    errorBuilder: (_, __, ___) => const SizedBox.shrink()),
              ],
            ),
          ),

          // Tabs
          TabBar(
            controller: _tabs,
            labelColor: VoxoraColors.gold,
            unselectedLabelColor: VoxoraColors.textMuted,
            indicatorColor: VoxoraColors.gold,
            indicatorSize: TabBarIndicatorSize.label,
            onTap: (_) => setState(() {}),
            tabs: const [Tab(text: 'All'), Tab(text: 'Super'), Tab(text: 'Lucky')],
          ),

          // Gift grid
          Expanded(
            child: GridView.builder(
              padding: const EdgeInsets.all(12),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 4,
                crossAxisSpacing: 10,
                mainAxisSpacing: 10,
                childAspectRatio: 0.75,
              ),
              itemCount: _tabGifts.length,
              itemBuilder: (context, i) {
                final gift = _tabGifts[i];
                final isSelected = _selected == gift;
                return GestureDetector(
                  onTap: () => setState(() { _selected = gift; _playing = false; }),
                  child: AnimatedContainer(
                    duration: const Duration(milliseconds: 200),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                        color: isSelected ? VoxoraColors.gold : VoxoraColors.glassStroke,
                        width: isSelected ? 2 : 1,
                      ),
                      color: isSelected
                          ? VoxoraColors.gold.withValues(alpha: 0.1)
                          : VoxoraColors.glass,
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        SizedBox(
                          height: 52,
                          child: _playing && isSelected
                              ? SvgaWidget(assetPath: gift.assetPath, width: 52, height: 52)
                              : SvgaWidget(assetPath: gift.assetPath, width: 52, height: 52),
                        ),
                        const SizedBox(height: 4),
                        Text(gift.name,
                            style: VoxoraTypography.caption,
                            textAlign: TextAlign.center,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis),
                        Text('${gift.coins} 🪙',
                            style: VoxoraTypography.caption.copyWith(
                                color: VoxoraColors.gold, fontSize: 10)),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),

          // Bottom send bar
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            decoration: BoxDecoration(
              border: Border(top: BorderSide(color: VoxoraColors.glassStroke)),
            ),
            child: Row(
              children: [
                // Count selector
                _CountButton(count: _count, onChanged: (v) => setState(() => _count = v)),
                const Spacer(),
                // Send button
                GestureDetector(
                  onTap: _selected == null ? null : () {
                    widget.onSend(_selected!, _count);
                    setState(() => _playing = true);
                    Navigator.pop(context);
                  },
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 12),
                    decoration: BoxDecoration(
                      gradient: const LinearGradient(
                        colors: [VoxoraColors.gold, Color(0xFFC9A227)],
                      ),
                      borderRadius: BorderRadius.circular(99),
                    ),
                    child: Text(
                      _selected != null
                          ? 'Send  ${_selected!.coins * _count} 🪙'
                          : 'Select Gift',
                      style: VoxoraTypography.label.copyWith(color: Colors.black),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _CountButton extends StatelessWidget {
  const _CountButton({required this.count, required this.onChanged});
  final int count;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) {
    final options = [1, 10, 66, 99, 188, 520];
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: options.map((n) {
        final sel = count == n;
        return GestureDetector(
          onTap: () => onChanged(n),
          child: Container(
            margin: const EdgeInsets.only(right: 6),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: sel ? VoxoraColors.gold.withValues(alpha: 0.2) : VoxoraColors.glass,
              borderRadius: BorderRadius.circular(99),
              border: Border.all(
                color: sel ? VoxoraColors.gold : VoxoraColors.glassStroke,
              ),
            ),
            child: Text('x$n',
                style: VoxoraTypography.caption.copyWith(
                    color: sel ? VoxoraColors.gold : VoxoraColors.textMuted,
                    fontSize: 10)),
          ),
        );
      }).toList(),
    );
  }
}
