export type NotificationTab = "all" | "unread" | "mentioned";

export interface NotificationTabOption {
  id: string;
  value: NotificationTab;
  label: string;
}

export type NotificationIconType =
  | "avatar"
  | "calendar"
  | "upload"
  | "users"
  | "briefcase"
  | "settings";

export interface NotificationRecord {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  timestamp: string;
  isUnread: boolean;
  isMention?: boolean;
  iconType: NotificationIconType;
  avatarSrc?: string;
  avatarAlt?: string;
}
