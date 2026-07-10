class VoxoraAssets {
  VoxoraAssets._();

  // ── Badges ──────────────────────────────────────────────
  static const badgeOwner        = 'assets/badges/Owner Badge.png';
  static const badgeAdmin        = 'assets/badges/Admin Badge.png';
  static const badgeSuperAdmin   = 'assets/badges/Super Admin Badge.png';
  static const badgeManager      = 'assets/badges/Manager Badge.png';
  static const badgeBD           = 'assets/badges/BD Badge.png';
  static const badgeAgency       = 'assets/badges/Agency Badge.png';
  static const badgeCoinsSeller  = 'assets/badges/Coins Seller Badge.png';
  static const badgeFamily       = 'assets/badges/Family Badge.png';
  static const badgeKingElite    = 'assets/badges/King Elite Badge.png';
  static const badgeTopGifter    = 'assets/badges/Top Gifter Badge.png';
  static const badgeEventWinner  = 'assets/badges/Event Winner Badge.png';

  static const Map<String, String> roleBadges = {
    'owner':        badgeOwner,
    'super-admin':  badgeSuperAdmin,
    'manager':      badgeManager,
    'admin':        badgeAdmin,
    'bd':           badgeBD,
    'agency':       badgeAgency,
    'coins-seller': badgeCoinsSeller,
    'family':       badgeFamily,
  };

  // ── VIP Tiers ────────────────────────────────────────────
  static String vipTopBg(int level)    => 'assets/vip/vip_$level/ui/ic_vip_top_bg_$level.webp';
  static String vipIconBg(int level)   => 'assets/vip/vip_$level/ui/ic_vip_icon_bg_$level.webp';
  static String vipLine(int level)     => 'assets/vip/vip_$level/ui/ic_vip_line_$level.webp';
  static String vipBubble(int level)   => 'assets/vip/vip_$level/ui/ic_vip_bubble_$level.9.png';
  static String vipMeBg(int level)     => 'assets/vip/vip_$level/ui/ic_me_vip_bg.webp';

  // ── SVIP Tiers ───────────────────────────────────────────
  static String svipEntry(int level)      => 'assets/svip/svip_$level/entry.svga';
  static String svipBadgeBg(int level)    => 'assets/svip/svip_$level/ic_svip_badge_bg_$level.webp';
  static String svipHead(int level)       => 'assets/svip/svip_$level/ic_svip_head_$level.webp';
  static String svipInfoBg(int level)     => 'assets/svip/svip_$level/ic_svip_info_bg_level_$level.webp';
  static String svipRoomIcon(int level)   => 'assets/svip/svip_$level/ic_svip_room_icon_$level.webp';
  static String svipTab(int level)        => 'assets/svip/svip_$level/ic_svip_tab_$level.webp';
  static String svipOnlineBg(int level)   => 'assets/svip/svip_$level/ic_svip_online_bg_$level.webp';
  static String svipCenterBg             = 'assets/svip/svip_1/ic_svip_center_bg.webp';
  static String svipCenterIcon           = 'assets/svip/svip_1/ic_svip_center_icon.webp';

  // ── SVIP Entry Animations ────────────────────────────────
  static String svipEnterAnim(int level) => 'assets/entries/svip_enter_$level/animation.svga';

  // ── Gifts ────────────────────────────────────────────────
  static const giftSuper1  = 'assets/gifts/super/yogo_super_gift_1.svga';
  static const giftSuper2  = 'assets/gifts/super/yogo_super_gift_2.svga';
  static const giftSuper3  = 'assets/gifts/super/yogo_super_gift_3.svga';
  static const giftLucky10   = 'assets/gifts/lucky/yogo_lucky_gift_10.svga';
  static const giftLucky50   = 'assets/gifts/lucky/yogo_lucky_gift_50.svga';
  static const giftLucky100  = 'assets/gifts/lucky/yogo_lucky_gift_100.svga';
  static const giftLucky1000 = 'assets/gifts/lucky/yogo_lucky_gift_1000.svga';
  static const giftPanelBanner = 'assets/gifts/other/ic_gift_banner.webp';
  static const giftPanelGoldArrow = 'assets/gifts/other/ic_gift_panel_gold_arrow.webp';
  static const giftVoice = 'assets/gifts/other/ic_gift_voice.webp';

  // ── Room / Mic ───────────────────────────────────────────
  static const micSeat        = 'assets/room/mic/ic_capsule_mic_seat.webp';
  static const micLocked      = 'assets/room/mic/ic_capsule_mic_locked.webp';
  static const micBan         = 'assets/room/mic/ic_capsule_mic_ban.webp';
  static const micClose       = 'assets/room/mic/ic_capsule_mic_close.webp';
  static const micOpen        = 'assets/room/mic/ic_capsule_open_mic.webp';
  static const micSeatCpBlue  = 'assets/room/mic/ic_capsule_mic_seat_cross_pk_blue.webp';
  static const micSeatCpRed   = 'assets/room/mic/ic_capsule_mic_seat_cross_pk_red.webp';
  static const micTheme       = 'assets/room/mic/ic_mic_theme.webp';

  // ── Room Animations ──────────────────────────────────────
  static const animPkBattle   = 'assets/room/animations/yogo_cross_pk.svga';
  static const animGameWinAll = 'assets/room/animations/svga_game_win_all.svga';
  static const animGameWinRoom= 'assets/room/animations/svga_game_win_room.svga';

  // ── Frames ───────────────────────────────────────────────
  static const luxuryFrame    = 'assets/luxury_frame.png';
}
