"use client";

import Link from "next/link";
import Swal from "sweetalert2";
import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export function CareersHubHeader() {
    const handleExportCSV = () => {
        Swal.fire({
            title: "Exported!",
            text: "Jobs CSV exported successfully.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    return (<header className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center">
          <SidebarToggle />
          <h1 className="text-title-1 text-gray-10">Career Hub</h1>
        </div>
        <p className="text-body-1 text-gray-5">
          Discover job and internship opportunities shared by our alumni network
          and partner companies
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <Button variant="secondary" className="border bg-white" onClick={handleExportCSV}>
          <Download className="size-icon-md" strokeWidth={1.5}/>
          Export CSV
        </Button>
        <Link href="/careers-hub/post-a-job" className="inline-flex items-center justify-center gap-2 rounded-md bg-gray-10 px-4 py-3 text-button-1 text-white transition-colors hover:bg-gray-10/90">
          <Plus className="size-icon-md" strokeWidth={1.5}/>
          Post a Job
        </Link>
      </div>
    </header>);
}
