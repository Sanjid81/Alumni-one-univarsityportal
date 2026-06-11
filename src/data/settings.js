/**
 * @typedef {object} SettingsForm
 * @property {string} id
 * @property {string} institutionalName
 * @property {string} officialName
 * @property {string} foundedYear
 * @property {string} institutionalMotto
 * @property {string} officialSenderName
 * @property {string} governanceContactEmail
 * @property {boolean} autoSendEmailAlumni
 * @property {boolean} showNotificationInvitation
 * @property {boolean} showNotificationImports
 * @property {boolean} sendNotificationEventChanges
 * @property {boolean} automatedOnboarding
 */

/**
 * @typedef {object} NotificationToggle
 * @property {string} id
 * @property {keyof SettingsForm} key
 * @property {string} label
 */

/** @type {SettingsForm} */
export const defaultSettingsForm = {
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
export const notificationToggles = [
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
