"use client";
import { PanelLeft } from "lucide-react";

export function SidebarToggle() {
    return (
        <button 
            type="button" 
            onClick={() => {
                if (typeof window !== "undefined" && typeof window.openSidebar === "function") {
                    window.openSidebar();
                }
            }}
            className="lg:hidden text-gray-10 hover:text-gray-5 cursor-pointer mr-2.5 inline-flex items-center justify-center align-middle"
            aria-label="Open sidebar"
        >
          <PanelLeft className="size-7" strokeWidth={1.5} />
        </button>
    );
}

