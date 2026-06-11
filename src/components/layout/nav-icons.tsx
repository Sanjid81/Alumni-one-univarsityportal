import {
  Bell,
  BookOpen,
  Briefcase,
  Calendar,
  CreditCard,
  FileText,
  Home,
  LayoutGrid,
  Palette,
  Settings,
  Shield,
  Users,
} from "lucide-react";

export type NavIconKey =
  | "home"
  | "users"
  | "layout-grid"
  | "book-open"
  | "calendar"
  | "briefcase"
  | "credit-card"
  | "file-text"
  | "palette"
  | "shield"
  | "settings"
  | "bell";

const iconClassName = "size-icon-md";

const navIcons: Record<NavIconKey, React.ReactNode> = {
  home: <Home className={iconClassName} strokeWidth={1.75} />,
  users: <Users className={iconClassName} strokeWidth={1.75} />,
  "layout-grid": <LayoutGrid className={iconClassName} strokeWidth={1.75} />,
  "book-open": <BookOpen className={iconClassName} strokeWidth={1.75} />,
  calendar: <Calendar className={iconClassName} strokeWidth={1.75} />,
  briefcase: <Briefcase className={iconClassName} strokeWidth={1.75} />,
  "credit-card": <CreditCard className={iconClassName} strokeWidth={1.75} />,
  "file-text": <FileText className={iconClassName} strokeWidth={1.75} />,
  palette: <Palette className={iconClassName} strokeWidth={1.75} />,
  shield: <Shield className={iconClassName} strokeWidth={1.75} />,
  settings: <Settings className={iconClassName} strokeWidth={1.75} />,
  bell: <Bell className={iconClassName} strokeWidth={1.75} />,
};

export function getNavIcon(iconKey: NavIconKey) {
  return navIcons[iconKey];
}
