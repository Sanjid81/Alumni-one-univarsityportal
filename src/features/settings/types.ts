export interface SettingsForm {
  id: string;
  institutionalName: string;
  officialName: string;
  foundedYear: string;
  institutionalMotto: string;
  officialSenderName: string;
  governanceContactEmail: string;
  autoSendEmailAlumni: boolean;
  showNotificationInvitation: boolean;
  showNotificationImports: boolean;
  sendNotificationEventChanges: boolean;
  automatedOnboarding: boolean;
}

export interface NotificationToggleConfig {
  id: string;
  key: keyof Pick<
    SettingsForm,
    | "autoSendEmailAlumni"
    | "showNotificationInvitation"
    | "showNotificationImports"
    | "sendNotificationEventChanges"
  >;
  label: string;
}
