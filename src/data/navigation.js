/**
 * @typedef {object} NavItem
 * @property {string} label
 * @property {string} [href]
 * @property {string} iconKey
 * @property {boolean} [disabled]
 * @property {string} [badge]
 */

/**
 * @typedef {object} NavSection
 * @property {string} title
 * @property {NavItem[]} items
 */

/** @type {NavItem[]} */
export const mainMenu = [
    {
        label: "Dashboard",
        href: "/",
        iconKey: "home",
    },
    {
        label: "Alumni Directory",
        href: "/alumni-directory",
        iconKey: "users",
    },
    {
        label: "Space Management",
        href: "/space-management",
        iconKey: "layout-grid",
    },
    /*
    {
        label: "Academics",
        href: "/academics",
        iconKey: "book-open",
    },
    */
    {
        label: "Event Center",
        href: "/event-center",
        iconKey: "calendar",
    },
    {
        label: "Careers Hub",
        href: "/careers-hub",
        iconKey: "briefcase",
    },
];
/** Routes not yet implemented — shown disabled in the sidebar until pages exist. */
export const operationsMenu = [
    {
        label: "Financials",
        href: "/financials",
        iconKey: "credit-card",
    },
    {
        label: "Audit Logs",
        href: "/audit-logs",
        iconKey: "file-text",
    },
    {
        label: "Branding & ID",
        href: "/branding-id",
        iconKey: "palette",
    },
    {
        label: "Roles & Permissions",
        href: "/roles-permissions",
        iconKey: "shield",
    },
    {
        label: "Settings",
        href: "/settings",
        iconKey: "settings",
    },
    {
        label: "Notifications",
        href: "/notifications",
        iconKey: "bell",
        badge: "10+",
    },
];
export const navSections = [
    { title: "Main Menu", items: mainMenu },
    { title: "Operations & Governance", items: operationsMenu },
];
