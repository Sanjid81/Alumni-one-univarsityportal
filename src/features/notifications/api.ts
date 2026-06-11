import { notificationTabs, notifications } from "@/features/notifications/data";
import type { NotificationRecord, NotificationTabOption } from "@/features/notifications/types";

export async function getNotificationTabs(): Promise<NotificationTabOption[]> {
  return notificationTabs;
}

export async function getNotifications(): Promise<NotificationRecord[]> {
  return notifications;
}
