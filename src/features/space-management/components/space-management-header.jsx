"use client";

import { Plus, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export function SpaceManagementHeader() {
    const router = useRouter();
    const handleNewSpace = () => {
        router.push("/space-management/establish-domain");
    };

    const handleExportCSV = () => {
        let spacesList = [];
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("spaces_data");
            if (stored) {
                spacesList = JSON.parse(stored);
            } else if (window.getSpacesList) {
                spacesList = window.getSpacesList();
            }
        }

        if (!spacesList.length) {
            Swal.fire({ title: "No Data", text: "There are no space records to export.", icon: "info", timer: 2000, showConfirmButton: false });
            return;
        }

        const headers = ["ID", "Space Full Name", "Space Short Name", "Category", "Admin Name", "Admin Email", "Members", "Status", "Mandate"];
        const rows = spacesList.map((s) => [
            s.id ?? "",
            s.title ?? "",
            s.shortName ?? "",
            s.school ?? "",
            s.executive ?? "",
            s.email ?? "",
            s.members ?? 0,
            s.status ?? "active",
            s.mandate ?? "",
        ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));

        const csvContent = [headers.join(","), ...rows].join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `spaces-export-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (<header className="flex flex-col gap-6 p-4 sm:p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center">
          <SidebarToggle />
          <h1 className="text-title-1 text-gray-10">Institutional Space Management</h1>
        </div>
        <p className="text-body-1 text-gray-5">
          Governance oversight and administration of university departments
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <Button variant="secondary" onClick={handleExportCSV}>
          <Download className="size-icon-md" strokeWidth={1.5}/>
          Export CSV
        </Button>
        <Button onClick={handleNewSpace}>
          <Plus className="size-icon-md" strokeWidth={1.5}/>
          New Space
        </Button>
      </div>
    </header>);
}
