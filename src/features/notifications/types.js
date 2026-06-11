/**
 * @typedef {"all" | "unread" | "mentioned"} NotificationTab
 */

/**
 * @typedef {object} NotificationTabOption
 * @property {string} id
 * @property {NotificationTab} value
 * @property {string} label
 */

/**
 * @typedef {| "avatar"
  | "calendar"
  | "upload"
  | "users"
  | "briefcase"
  | "settings"} NotificationIconType
 */

/**
 * @typedef {object} NotificationRecord
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} createdAt
 * @property {string} timestamp
 * @property {boolean} isUnread
 * @property {boolean} isMention [optional]
 * @property {NotificationIconType} iconType
 * @property {string} avatarSrc [optional]
 * @property {string} avatarAlt [optional]
 */
