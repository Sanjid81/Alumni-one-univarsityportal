import { defaultSettingsForm, notificationToggles } from "@/data/settings";
export async function getDefaultSettingsForm() {
    return defaultSettingsForm;
}
export async function getNotificationToggles() {
    return notificationToggles;
}
