import type { NotificationToggleConfig, SettingsForm } from "@/features/settings/types";

export const defaultSettingsForm: SettingsForm = {
  id: "settings-default",
  institutionalName: "North South University",
  officialName: "",
  foundedYear: "On-Site",
  institutionalMotto: "North South University",
  officialSenderName: "",
  governanceContactEmail: "",
  autoSendEmailAlumni: true,
  showNotificationInvitation: false,
  showNotificationImports: true,
  sendNotificationEventChanges: false,
  automatedOnboarding: true,
};

export const notificationToggles: NotificationToggleConfig[] = [
  {
    id: "toggle-auto-email",
    key: "autoSendEmailAlumni",
    label: "Auto send email notification for all Alumni",
  },
  {
    id: "toggle-invitation",
    key: "showNotificationInvitation",
    label: "Show Notification for invitation",
  },
  {
    id: "toggle-imports",
    key: "showNotificationImports",
    label: "Show notification for any imports",
  },
  {
    id: "toggle-event-changes",
    key: "sendNotificationEventChanges",
    label: "Send notification when any event changes",
  },
];
