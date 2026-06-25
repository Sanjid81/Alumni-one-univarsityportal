/**
 * @typedef {object} SpaceCardProps
 * @property {string} emblemSrc
 * @property {string} title
 * @property {number} members
 * @property {string} executive
 * @property {string} status [optional]
 * @property {string} href [optional]
 * @property {string} className [optional]
 * @property {() => void} onView [optional]
 * @property {() => void} onEdit [optional]
 * @property {() => void} onDelete [optional]
 * @property {() => void} onAccess [optional]
 */

"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { GraduationCap, MoreVertical, Users, Eye, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
export function SpaceCard({ emblemSrc, title, shortName, school, email, members, executive, status = "active", href, className, onView, onEdit, onDelete, onAccess, }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        if (!isMenuOpen) return;
        const handleOutsideClick = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isMenuOpen]);

    return (<article className={cn("flex h-full w-full flex-col gap-5 rounded-lg border border-border bg-white p-3", className)}>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <div className="relative h-15 w-15 sm:h-20 sm:w-20">
              <div className="h-full w-full overflow-hidden rounded-full">
                <img src={emblemSrc || "/images/space-emblem-1.png"} alt={`${title} emblem`} className="h-full w-full object-cover"/>
              </div>
              <span className={cn(
                "absolute bottom-0.5 right-0.5 size-4 rounded-full border-2 border-white",
                status === "active" ? "bg-accent-green" : "bg-accent-red"
              )} aria-label={status === "active" ? "Active" : "Inactive"}/>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-card-title-lg text-gray-10">{title}</h3>
                {shortName && (
                  <span className="text-[11px] font-semibold font-mono bg-surface text-gray-5 px-1.5 py-0.5 rounded border border-border">
                    {shortName}
                  </span>
                )}
              </div>
              {school && (
                <span className="text-[11px] font-semibold text-primary-blue bg-primary-blue/5 px-2 py-0.5 rounded-full capitalize w-fit mt-1">
                  {school === "engineering" ? "Department" : school === "business" ? "Club" : school === "law" ? "Association" : school}
                </span>
              )}
            </div>
          </div>
          <div ref={menuRef} className="relative">
            <button 
              type="button" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="shrink-0 py-2.5 text-gray-5 hover:text-gray-10 cursor-pointer" 
              aria-label="Space options"
            >
              <MoreVertical className="size-icon-md" strokeWidth={1.5}/>
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 min-w-[120px] rounded-md border border-border bg-white p-1.5 shadow-menu text-tag-1">
                <button 
                  type="button" 
                  onClick={() => { onView?.(); setIsMenuOpen(false); }}
                  className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-neutral-grey rounded-sm text-gray-5 hover:text-gray-10 cursor-pointer"
                >
                  <Eye className="size-3.5 shrink-0" strokeWidth={1.5}/>
                  View
                </button>
                <button 
                  type="button" 
                  onClick={() => { onEdit?.(); setIsMenuOpen(false); }}
                  className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-neutral-grey rounded-sm text-gray-5 hover:text-gray-10 cursor-pointer"
                >
                  <Pencil className="size-3.5 shrink-0" strokeWidth={1.5}/>
                  Edit
                </button>
                <button 
                  type="button" 
                  onClick={() => { onDelete?.(); setIsMenuOpen(false); }}
                  className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-accent-red/5 rounded-sm text-accent-red cursor-pointer border-t border-border/50 pt-2 mt-1.5"
                >
                  <Trash2 className="size-3.5 shrink-0" strokeWidth={1.5}/>
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-1">
          <div className="flex items-center gap-1.5 py-1">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-surface p-1.5">
              <Users className="size-5 text-gray-10" strokeWidth={1.5}/>
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-tag-1 text-gray-5">Members</span>
              <span className="text-card-title-2 text-gray-10 truncate">{members}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 py-1">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-surface p-1.5">
              <GraduationCap className="size-5 text-gray-10" strokeWidth={1.5}/>
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-tag-1 text-gray-5">Space Admin</span>
              <span className="text-card-title-2 text-gray-10 truncate" title={executive}>{executive || "TBA"}</span>
              {email && (
                <span className="text-[10px] text-gray-5 truncate" title={email}>{email}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {href ? (
        <Link href={href} className="mt-auto inline-flex w-full items-center justify-center rounded-md border border-border bg-surface p-2 sm:px-4 sm:py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey">
          Access Portal
        </Link>
      ) : onAccess ? (
        <button 
          type="button" 
          onClick={onAccess}
          className="mt-auto inline-flex w-full items-center justify-center rounded-md border border-border bg-surface p-2 sm:px-4 sm:py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey cursor-pointer animate-pulse-subtle"
        >
          Access Portal
        </button>
      ) : (
        <span className="mt-auto inline-flex w-full cursor-not-allowed items-center justify-center rounded-md border border-border bg-surface p-2 sm:px-4 sm:py-3 text-button-1 text-gray-5" aria-disabled="true" title="Space portal not available yet">
          Access Portal
        </span>
      )}
    </article>);
}
