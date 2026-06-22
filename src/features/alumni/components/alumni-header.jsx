"use client";

import Swal from "sweetalert2";
import { Download, Plus, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button, SplitButton } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export function AlumniHeader() {
    const router = useRouter();
    const handleExportCSV = () => {
        const applicants = typeof window !== "undefined" && window.getApplicants
            ? window.getApplicants()
            : [];

        if (!applicants.length) {
            Swal.fire({ title: "No Data", text: "There are no alumni records to export.", icon: "info", timer: 2000, showConfirmButton: false });
            return;
        }

        const headers = ["ID", "Name", "Phone", "Email", "Department", "Graduation Year", "Batch", "Status"];
        const rows = applicants.map((a) => [
            a.id ?? "",
            a.name ?? "",
            a.phone ?? "",
            a.email ?? "",
            a.department ?? "",
            a.graduationYear ?? "",
            a.batch ?? "",
            a.status ?? "",
        ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));

        const csvContent = [headers.join(","), ...rows].join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `alumni-export-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        Swal.fire({ title: "Exported!", text: `${applicants.length} alumni records exported successfully.`, icon: "success", timer: 2000, showConfirmButton: false });
    };

    const handleAddAlumni = () => {
        router.push("/alumni-directory/add-alumni");
    };

    const handleBulkUpload = () => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Bulk Alumni Upload</span>`,
            html: `
                <div class="flex flex-col gap-4 text-left pt-2">
                    <p class="text-body-2 text-gray-5">Upload a CSV file containing alumni data. The file should have columns: Name, Phone, Email, Department, Graduation Year, Batch.</p>
                    <div class="flex flex-col gap-2">
                        <label class="text-body-2 text-gray-5 font-semibold">Select CSV File</label>
                        <input type="file" id="bulk-csv-file" accept=".csv" class="w-full rounded-md border border-border bg-white px-4 py-3 text-body-2 text-gray-10 focus:outline-none file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-body-2 file:font-semibold file:bg-gray-10 file:text-white hover:file:bg-gray-10/90 file:cursor-pointer">
                    </div>
                    <div class="rounded-md border border-border bg-surface p-3 text-body-3 text-gray-5">
                        <span class="font-semibold text-gray-10">CSV Format Example:</span><br/>
                        Name, Phone, Email, Department, Graduation Year, Batch<br/>
                        John Doe, +8801712345678, john@example.com, Engineering, 2022, Batch 50
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: "Upload",
            confirmButtonColor: "#4b5af5",
            cancelButtonColor: "#717485",
            preConfirm: () => {
                const fileInput = document.getElementById("bulk-csv-file");
                if (!fileInput || !fileInput.files || !fileInput.files[0]) {
                    Swal.showValidationMessage("Please select a CSV file to upload");
                    return false;
                }
                return { fileName: fileInput.files[0].name };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Uploaded!",
                    text: `"${result.value.fileName}" has been uploaded successfully.`,
                    icon: "success",
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });
    };

    return (<header className="flex flex-col gap-6 px-2 py-4 sm:p-6 sm:flex-row sm:items-center sm:justify-between">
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
        <Button variant="secondary" onClick={handleExportCSV}>
          <Download className="size-icon-md" strokeWidth={1.5}/>
          Export CSV
        </Button>
        <SplitButton 
          label="Add Alumni" 
          onPrimaryClick={handleAddAlumni}
          items={[
            {
              label: "Add an Alumni",
              icon: <Plus size={15} strokeWidth={2}/>,
              onClick: handleAddAlumni,
            },
            {
              label: "Bulk Alumni Upload",
              icon: <Upload size={15} strokeWidth={2}/>,
              onClick: handleBulkUpload,
            },
          ]}
        />
      </div>
    </header>);
}
