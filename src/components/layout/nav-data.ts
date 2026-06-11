import type { NavItemConfig } from "@/components/layout/nav-link";

export interface NavSection {
  title: string;
  items: NavItemConfig[];
}

export const mainMenu: NavItemConfig[] = [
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
  {
    label: "Academics",
    href: "/academics",
    iconKey: "book-open",
  },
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
export const operationsMenu: NavItemConfig[] = [
  {
    label: "Financials",
    iconKey: "credit-card",
    disabled: true,
  },
  {
    label: "Audit Logs",
    iconKey: "file-text",
    disabled: true,
  },
  {
    label: "Branding & ID",
    iconKey: "palette",
    disabled: true,
  },
  {
    label: "Roles & Permissions",
    iconKey: "shield",
    disabled: true,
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

export const navSections: NavSection[] = [
  { title: "Main Menu", items: mainMenu },
  { title: "Operations & Governance", items: operationsMenu },
];
