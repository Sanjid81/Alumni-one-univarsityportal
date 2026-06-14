"use client";

/**
 * @typedef {import("@/features/layout/types").NavSection} NavSection
 */

/**
 * @typedef {object} SidebarProps
 * @property {NavSection[]} navSections
 * @property {boolean} [isOpen]
 * @property {() => void} [onClose]
 */

import Image from "next/image";
import Link from "next/link";
import { MoreVertical, X } from "lucide-react";
import { NavLink } from "@/components/layout/nav-link";
import { cn } from "@/lib/cn";

function NavSectionList({ section, }) {
    return (<div className="flex flex-col gap-1">
      <p className="text-caption-2 text-gray-5">{section.title}</p>
      <div className="flex flex-col gap-1">
        {section.items.map((item) => (<NavLink key={item.label} item={item}/>))}
      </div>
    </div>);
}

/** @param {SidebarProps} props */
export function Sidebar({ navSections, isOpen, onClose }) {
    return (<>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 z-40 bg-black/40 lg:hidden cursor-pointer" 
          aria-hidden="true"
        />
      )}

      <aside className={cn(
        "flex h-full w-[280px] shrink-0 flex-col bg-surface pb-4 pl-4 transition-transform duration-300",
        "fixed inset-y-0 left-0 z-50 lg:static lg:translate-x-0 border-r border-border/40 lg:border-none",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Mobile close (cross) button */}
        <div className="flex justify-end pr-4 pt-4 lg:hidden">
          <button type="button" onClick={onClose} className="text-gray-5 hover:text-gray-10 cursor-pointer" aria-label="Close sidebar">
            <X className="size-6" />
          </button>
        </div>

        <Link href="/" className="flex items-center gap-2 rounded-md py-2 transition-colors hover:opacity-90">
          <div className="relative size-14 shrink-0 overflow-hidden">
            <Image src="/images/nsu-logo.png" alt="North South University logo" fill className="object-contain"/>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-card-title-1 text-gray-10">
              North South University
            </p>
            <p className="text-body-3 text-gray-5">University Admin Portal</p>
          </div>
        </Link>

        <hr className="mb-4 border-border mr-4"/>

        <nav className="flex flex-1 flex-col gap-4 pr-4 overflow-y-auto">
          {navSections.map((section) => (<NavSectionList key={section.title} section={section}/>))}
        </nav>

        <div className="mr-4 mt-auto flex items-center gap-3 rounded-md border border-border bg-white p-3">
          <div className="relative size-10 shrink-0">
            <Image src="/images/admin-avatar.png" alt="University Admin profile" fill className="rounded-full object-cover"/>
            <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-white bg-accent-green" aria-label="Online"/>
          </div>
          <div className="flex flex-1 flex-col gap-0.5">
            <p className="text-body-2 text-gray-10">University Admin</p>
            <p className="text-body-3 text-gray-5">Super Administrator</p>
          </div>
          <button type="button" className="text-gray-5 hover:text-gray-10" aria-label="User menu">
            <MoreVertical className="size-icon-md"/>
          </button>
        </div>
      </aside>
    </>);
}

