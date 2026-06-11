/**
 * @typedef {object} NotificationTab
 * @property {string} id
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} NotificationRecord
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} createdAt ISO-8601 date string
 * @property {string} timestamp
 * @property {boolean} isUnread
 * @property {boolean} [isMention]
 * @property {"avatar"|"calendar"|"upload"|"users"|"briefcase"|"settings"} iconType
 * @property {string} [avatarSrc]
 * @property {string} [avatarAlt]
 */

/** @type {NotificationTab[]} */
export const notificationTabs = [
    { id: "tab-all", value: "all", label: "All" },
    { id: "tab-unread", value: "unread", label: "Unread" },
    { id: "tab-mentioned", value: "mentioned", label: "Mentioned" },
];
export const notifications = [
    {
        id: "notification-1",
        title: "New Alumni Joined",
        description: "Sarah Jenkins (Class of '22) just joined the Alumni Directory.",
        createdAt: "2026-02-11T10:28:00.000Z",
        timestamp: "2 mins ago",
        isUnread: true,
        iconType: "avatar",
        avatarSrc: "/images/notification-avatar-sarah.png",
        avatarAlt: "Sarah Jenkins",
    },
    {
        id: "notification-2",
        title: "Event Invitation",
        description: "You have been invited to the 'Annual Alumni Gala 2025' by the Dean's Office.",
        createdAt: "2026-02-11T09:30:00.000Z",
        timestamp: "1 hour ago",
        isUnread: true,
        iconType: "calendar",
    },
    {
        id: "notification-3",
        title: "Import Completed",
        description: "Successfully imported 1,240 records to the 2024 Graduate database.",
        createdAt: "2026-02-11T07:30:00.000Z",
        timestamp: "3 hours ago",
        isUnread: false,
        iconType: "upload",
    },
    {
        id: "notification-4",
        title: "Mention in Comment",
        description: "James Wilson mentioned you in a comment on 'Alumni Weekend Schedule'.",
        createdAt: "2026-02-11T05:30:00.000Z",
        timestamp: "5 hours ago",
        isUnread: true,
        isMention: true,
        iconType: "avatar",
        avatarSrc: "/images/notification-avatar-james.png",
        avatarAlt: "James Wilson",
    },
    {
        id: "notification-5",
        title: "Event Changes",
        description: "The location for 'Career Fair 2025' has been moved to Hall B.",
        createdAt: "2026-02-10T12:00:00.000Z",
        timestamp: "Yesterday",
        isUnread: false,
        iconType: "users",
    },
    {
        id: "notification-6",
        title: "New Job Posting",
        description: "A new Senior Developer role has been posted in the Careers Hub.",
        createdAt: "2026-02-10T12:00:00.000Z",
        timestamp: "Yesterday",
        isUnread: false,
        iconType: "briefcase",
    },
    {
        id: "notification-7",
        title: "System Update",
        description: "Institutional Identity settings were updated by Admin Sabbir.",
        createdAt: "2026-02-09T12:00:00.000Z",
        timestamp: "2 days ago",
        isUnread: false,
        iconType: "settings",
    },
    {
        id: "notification-8",
        title: "New Alumni Joined",
        description: "Marcus Chen (Class of '18) just joined the Alumni Directory.",
        createdAt: "2026-02-09T12:00:00.000Z",
        timestamp: "2 days ago",
        isUnread: false,
        iconType: "avatar",
        avatarSrc: "/images/notification-avatar-marcus.png",
        avatarAlt: "Marcus Chen",
    },
];
