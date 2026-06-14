"use client";

import Swal from "sweetalert2";
import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export function AcademicsHeader() {
    const handleExportCSV = () => {
        Swal.fire({
            title: "Exported!",
            text: "Academics CSV exported successfully.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    const handleAddBatch = () => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Add New Batch</span>`,
            html: `
                <div class="flex flex-col gap-4 text-left pt-2">
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Batch Title / Name</label>
                        <input id="batch-name" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" placeholder="Ex: Batch 45">
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Department</label>
                        <select id="batch-dept" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none">
                            <option value="Engineering & Technology">Engineering & Technology</option>
                            <option value="Arts, Humanities & Social Sciences">Arts, Humanities & Social Sciences</option>
                            <option value="Business & Economics">Business & Economics</option>
                            <option value="Science">Science</option>
                            <option value="Health & Medicine">Health & Medicine</option>
                            <option value="Law & Political Science">Law & Political Science</option>
                        </select>
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Year Range</label>
                        <input id="batch-year" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" placeholder="Ex: 2020 - 2024">
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: "Add Batch",
            confirmButtonColor: "#4b5af5",
            cancelButtonColor: "#717485",
            preConfirm: () => {
                const name = document.getElementById("batch-name").value;
                const department = document.getElementById("batch-dept").value;
                const year = document.getElementById("batch-year").value;
                
                if (!name || !year) {
                    Swal.showValidationMessage("Please fill in Batch Name and Year Range");
                    return false;
                }
                return { name, department, year };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Added!",
                    text: `New batch "${result.value.name}" added successfully.`,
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
        <Button onClick={handleAddBatch}>
          <Plus className="size-icon-md" strokeWidth={1.5}/>
          Add Batch
        </Button>
      </div>
    </header>);
}
