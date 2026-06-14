"use client";

/**
 * @typedef {import("@/features/layout/types").NavSection} NavSection
 */

/**
 * @typedef {object} DashboardShellProps
 * @property {import('react').ReactNode} children
 * @property {NavSection[]} navSections
 */

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";

export function DashboardShell({ children, navSections }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        if (typeof window !== "undefined") {
            window.openSidebar = () => setIsSidebarOpen(true);
        }
        return () => {
            if (typeof window !== "undefined") {
                delete window.openSidebar;
            }
        };
    }, []);


    return (<div className="flex h-screen w-screen overflow-hidden bg-surface">
      <Sidebar navSections={navSections} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)}/>
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </main>
    </div>);
}


