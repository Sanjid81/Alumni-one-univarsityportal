import { defaultSettingsForm, notificationToggles } from "@/features/settings/data";
import type { NotificationToggleConfig, SettingsForm } from "@/features/settings/types";

export async function getDefaultSettingsForm(): Promise<SettingsForm> {
  return defaultSettingsForm;
}

export async function getNotificationToggles(): Promise<NotificationToggleConfig[]> {
  return notificationToggles;
}
