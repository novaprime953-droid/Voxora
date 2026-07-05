export interface UserProfile {
  uid: string;
  displayName: string;
  handle: string;
  avatarUrl?: string;
  vipLevel: number;
  level: number;
  role: string;
  country?: string;
  bio?: string;
  followers: number;
  following: number;
  visitors: number;
  online: boolean;
  joinDate: string;
  lastActive: string;
}

export interface AdminMetric {
  label: string;
  value: string | number;
}

export interface PanelItem {
  title: string;
  subtitle: string;
  href: string;
}
