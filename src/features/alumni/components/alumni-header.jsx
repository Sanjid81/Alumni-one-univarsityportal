import { Download } from "lucide-react";
import { Button, SplitButton } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";
export function AlumniHeader() {
    return (<header className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-start">
          <SidebarToggle />
          <h1 className="text-title-1 text-gray-10">Alumni Directory</h1>
        </div>
        <p className="text-body-1 text-gray-5">
          Manage and connect with all graduates of BRAC University
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <Button variant="secondary">
          <Download className="size-icon-md" strokeWidth={1.5}/>
          Export CSV
        </Button>
        <SplitButton label="Add Alumni"/>
      </div>
    </header>);
}
