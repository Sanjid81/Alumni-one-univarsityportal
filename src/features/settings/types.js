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
 * @typedef {object} NotificationToggleConfig
 * @property {string} id
 * @property {keyof Pick<
    SettingsForm,
    | "autoSendEmailAlumni"
    | "showNotificationInvitation"
    | "showNotificationImports"
    | "sendNotificationEventChanges"
  >} key
 * @property {string} label
 */
