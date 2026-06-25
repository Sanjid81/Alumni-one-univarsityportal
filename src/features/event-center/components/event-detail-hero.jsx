"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Swal from "sweetalert2";
import { ArrowLeft, ChevronDown, Pencil, Download, Ban, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";

export function EventDetailHero({ event }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleCopyLink = () => {
        setIsDropdownOpen(false);
        void navigator.clipboard.writeText(event.shareUrl || window.location.href).then(() => {
            Swal.fire({
                title: "Copied!",
                text: "Event link copied to clipboard.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });
        });
    };

    const handleExportRegistrants = () => {
        setIsDropdownOpen(false);
        Swal.fire({
            title: "Exporting...",
            text: "Generating registrants CSV file...",
            icon: "info",
            timer: 1000,
            showConfirmButton: false
        }).then(() => {
            Swal.fire({
                title: "Exported!",
                text: "Registrants list CSV exported successfully.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });
        });
    };

    const handleCancelEvent = () => {
        setIsDropdownOpen(false);
        Swal.fire({
            title: "Are you sure?",
            text: "Do you really want to cancel this event?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, cancel it",
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#717485"
        }).then((result) => {
            if (result.isConfirmed) {
                if (typeof window !== "undefined") {
                    const stored = localStorage.getItem("custom_events");
                    let parsed = [];
                    if (stored) {
                        try {
                            parsed = JSON.parse(stored);
                        } catch (e) {}
                    }
                    const index = parsed.findIndex((e) => e.id === event.id);
                    if (index !== -1) {
                        parsed[index].statusLabel = "Cancelled";
                        parsed[index].urgencyLabel = "Cancelled";
                        localStorage.setItem("custom_events", JSON.stringify(parsed));
                    }
                }
                
                Swal.fire({
                    title: "Cancelled!",
                    text: "The event has been cancelled.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    window.location.reload();
                });
            }
        });
    };

    return (<div className="flex flex-col gap-6 rounded-md bg-white p-4 sm:p-8 lg:flex-row lg:items-stretch lg:gap-12">
      <div className="flex flex-1 flex-col gap-8">
        <Link href="/event-center" className="inline-flex w-fit items-center gap-2 text-button-1 text-gray-10 transition-colors hover:text-gray-10/80 text-sm font-medium">
          <ArrowLeft className="size-icon-md" strokeWidth={1.5} aria-hidden/>
          Back
        </Link>

        <div className="flex flex-1 flex-col justify-center gap-8">
          <div className="flex flex-col gap-4">
            <div>
              <Tag variant="urgency">{event.statusLabel}</Tag>
            </div>
            <div className="flex flex-col gap-3">
              <h1 className="text-title-1 text-gray-10">{event.title}</h1>
              <p className="text-body-1 text-gray-5">{event.summary}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3" ref={dropdownRef}>
            <Link href={`/event-center/${event.id}/edit`} className="inline-flex items-center justify-center gap-2 rounded-md bg-gray-10 px-4 py-3 text-button-1 text-white transition-colors hover:bg-gray-10/90 text-sm font-medium h-9">
              <Pencil className="size-icon-md" strokeWidth={1.5}/>
              Edit Event
            </Link>
            
            <div className="relative">
              <Button 
                variant="secondary" 
                className="border bg-white flex items-center gap-2 text-sm font-medium h-9"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                More Options
                <ChevronDown className="size-icon-md" strokeWidth={1.5}/>
              </Button>
              
              {isDropdownOpen && (
                <div className="absolute left-0 mt-1.5 w-48 rounded-md border border-border bg-white p-1 shadow-menu z-30">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-left text-body-2 text-gray-10 hover:bg-surface cursor-pointer"
                  >
                    <Copy className="size-icon-md text-gray-5" strokeWidth={1.5} />
                    Copy Invite Link
                  </button>
                  <button
                    type="button"
                    onClick={handleExportRegistrants}
                    className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-left text-body-2 text-gray-10 hover:bg-surface cursor-pointer"
                  >
                    <Download className="size-icon-md text-gray-5" strokeWidth={1.5} />
                    Export Registrants
                  </button>
                  <div className="my-1 border-t border-border" />
                  <button
                    type="button"
                    onClick={handleCancelEvent}
                    className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-left text-body-2 text-accent-red hover:bg-accent-red/5 cursor-pointer"
                  >
                    <Ban className="size-icon-md text-accent-red" strokeWidth={1.5} />
                    Cancel Event
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative aspect-[356/250] w-full min-h-[250px] flex-1 overflow-hidden rounded-md lg:aspect-auto lg:min-h-0 lg:min-w-0 lg:self-stretch">
        <Image src={event.heroImageSrc} alt={event.title} fill className="object-contain object-center" sizes="(max-width: 1024px) 100vw, 50vw" priority/>
      </div>
    </div>);
}
