"use client";

import Swal from "sweetalert2";
import { Calendar, ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export function EventCenterHeader() {
    const handleCreateEvent = () => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Create New Event</span>`,
            html: `
                <div class="flex flex-col gap-4 text-left pt-2">
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Event Title</label>
                        <input id="event-title" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" placeholder="Ex: Alumni Homecoming 2026">
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Category</label>
                        <select id="event-cat" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none">
                            <option value="Career">Career & Placement</option>
                            <option value="Homecoming">Homecoming</option>
                            <option value="Seminar">Seminar & Panel</option>
                            <option value="Workshop">Workshop</option>
                        </select>
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Location / Venue</label>
                        <input id="event-loc" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" placeholder="Ex: Audiorium, BRAC University">
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="flex flex-col gap-1.5">
                            <label class="text-body-2 text-gray-5">Date</label>
                            <input id="event-date" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" placeholder="Ex: 12th Feb, 2026">
                        </div>
                        <div class="flex flex-col gap-1.5">
                            <label class="text-body-2 text-gray-5">Time</label>
                            <input id="event-time" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" placeholder="Ex: 9:15 AM">
                        </div>
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: "Create Event",
            confirmButtonColor: "#4b5af5",
            cancelButtonColor: "#717485",
            preConfirm: () => {
                const title = document.getElementById("event-title").value;
                const category = document.getElementById("event-cat").value;
                const location = document.getElementById("event-loc").value;
                const date = document.getElementById("event-date").value || "TBA";
                const time = document.getElementById("event-time").value || "TBA";
                
                if (!title || !location) {
                    Swal.showValidationMessage("Please fill in Event Title and Location");
                    return false;
                }
                return {
                    id: "evt-" + Math.floor(100 + Math.random() * 900),
                    imageSrc: `/images/event-thumb-${Math.floor(1 + Math.random() * 3)}.jpg`,
                    tab: "active",
                    category,
                    urgencyLabel: "Just Created",
                    title,
                    date,
                    time,
                    location,
                    rsvpCount: 0
                };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                if (typeof window !== "undefined" && window.addEvent) {
                    window.addEvent(result.value);
                }
                Swal.fire({
                    title: "Created!",
                    text: `New event "${result.value.title}" created successfully.`,
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    return (<header className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center">
          <SidebarToggle />
          <h1 className="text-title-1 text-gray-10">Event Center</h1>
        </div>
        <p className="text-body-1 text-gray-5">
          Organize and manage institutional events and RSVP tracking.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <Button variant="secondary" className="border bg-white">
          <Calendar className="size-icon-md" strokeWidth={1.5}/>
          03 June 2026
          <ChevronDown className="size-icon-md" strokeWidth={1.5}/>
        </Button>
        <Button onClick={handleCreateEvent}>
          <Plus className="size-icon-md" strokeWidth={1.5}/>
          Create New Event
        </Button>
      </div>
    </header>);
}
