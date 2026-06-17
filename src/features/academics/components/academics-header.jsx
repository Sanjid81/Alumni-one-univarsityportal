"use client";

import Swal from "sweetalert2";
import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export function AcademicsHeader({ onAddDepartment }) {
    const handleExportCSV = () => {
        Swal.fire({
            title: "Exported!",
            text: "Academics CSV exported successfully.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    return (<header className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center">
          <SidebarToggle />
          <h1 className="text-title-1 text-gray-10">Academics Management</h1>
        </div>
        <p className="text-body-1 text-gray-5">
          Sustaining the legacy of your institutional pedigree.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <Button variant="secondary" onClick={handleExportCSV}>
          <Download className="size-icon-md" strokeWidth={1.5}/>
          Export CSV
        </Button>
        <Button onClick={onAddDepartment}>
          <Plus className="size-icon-md" strokeWidth={1.5}/>
          Add Batch
        </Button>
      </div>
    </header>);
}
