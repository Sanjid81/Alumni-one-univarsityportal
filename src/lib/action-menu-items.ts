import {
  Check,
  Eye,
  Pencil,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";

export interface ActionMenuItem {
  label: string;
  icon: LucideIcon;
}

export const actionMenuItems: ActionMenuItem[] = [
  { label: "View", icon: Eye },
  { label: "Edit", icon: Pencil },
  { label: "Approve", icon: Check },
  { label: "Reject", icon: X },
  { label: "Delete", icon: Trash2 },
];
