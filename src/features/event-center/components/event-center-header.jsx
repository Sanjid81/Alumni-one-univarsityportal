import { Calendar, ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
export function EventCenterHeader() {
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
        <Button>
          <Plus className="size-icon-md" strokeWidth={1.5}/>
          Create New Event
        </Button>
      </div>
    </header>);
}
