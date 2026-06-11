/**
 * @typedef {object} ActionMenuItem
 * @property {string} label
 * @property {LucideIcon} icon
 */

import { Check, Eye, Pencil, Trash2, X } from "lucide-react";
export const actionMenuItems = [
    { label: "View", icon: Eye },
    { label: "Edit", icon: Pencil },
    { label: "Approve", icon: Check },
    { label: "Reject", icon: X },
    { label: "Delete", icon: Trash2 },
];
