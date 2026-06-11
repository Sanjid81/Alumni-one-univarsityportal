/**
 * @typedef {import("@/features/layout/types").NavSection} NavSection
 */

/**
 * @typedef {object} DashboardShellProps
 * @property {import('react').ReactNode} children
 * @property {NavSection[]} navSections
 */

import { Sidebar } from "@/components/layout/sidebar";
export function DashboardShell({ children, navSections }) {
    return (<div className="flex min-h-screen bg-surface">
      <Sidebar navSections={navSections}/>
      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>);
}
