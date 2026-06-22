"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export function SpaceManagementHeader() {
    const router = useRouter();
    const handleNewSpace = () => {
        router.push("/space-management/establish-domain");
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
      <Button className="shrink-0" onClick={handleNewSpace}>
        <Plus className="size-icon-md" strokeWidth={1.5}/>
        New Space
      </Button>
    </header>);
}
