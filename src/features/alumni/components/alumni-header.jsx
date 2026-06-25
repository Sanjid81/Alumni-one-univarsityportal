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
                        <div id="csv-drop-zone" class="border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:bg-surface/50">
                            <svg class="size-8 text-gray-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
                            </svg>
                            <span class="dropzone-text text-body-2 text-gray-7 text-center">Drag and drop your CSV file here, or click to browse</span>
                            <input type="file" id="bulk-csv-file" accept=".csv" class="hidden">
                        </div>
                    </div>
                    <div class="rounded-md border border-border bg-surface p-3 text-body-3 text-gray-5">
                        <span class="font-semibold text-gray-10">CSV Format Example:</span><br/>
                        Name, Phone, Email, Space, Graduation Year, Batch<br/>
                        John Doe, +8801712345678, john@example.com, Engineering & Technology, 2022, Batch 50
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: "Upload",
            confirmButtonColor: "#4b5af5",
            cancelButtonColor: "#717485",
            didOpen: () => {
                const dropZone = document.getElementById("csv-drop-zone");
                const fileInput = document.getElementById("bulk-csv-file");
                
                if (dropZone && fileInput) {
                    // Trigger click on input
                    dropZone.addEventListener("click", () => {
                        fileInput.click();
                    });

                    // Prevent default drag actions
                    ["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
                        dropZone.addEventListener(eventName, (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }, false);
                    });

                    // Drag highlight
                    ["dragenter", "dragover"].forEach(eventName => {
                        dropZone.addEventListener(eventName, () => {
                            dropZone.classList.add("border-primary-blue", "bg-primary-blue/5");
                        }, false);
                    });

                    ["dragleave", "drop"].forEach(eventName => {
                        dropZone.addEventListener(eventName, () => {
                            dropZone.classList.remove("border-primary-blue", "bg-primary-blue/5");
                        }, false);
                    });

                    // Drop handler
                    dropZone.addEventListener("drop", (e) => {
                        const dt = e.dataTransfer;
                        const files = dt.files;
                        if (files.length > 0) {
                            if (files[0].name.endsWith(".csv")) {
                                fileInput.files = files;
                                const textElem = dropZone.querySelector(".dropzone-text");
                                if (textElem) {
                                    textElem.textContent = `Selected: ${files[0].name}`;
                                }
                            } else {
                                Swal.showValidationMessage("Please upload a valid CSV file");
                            }
                        }
                    });

                    // Input change handler
                    fileInput.addEventListener("change", () => {
                        if (fileInput.files.length > 0) {
                            const textElem = dropZone.querySelector(".dropzone-text");
                            if (textElem) {
                                textElem.textContent = `Selected: ${fileInput.files[0].name}`;
                            }
                        }
                    });
                }
            },
            preConfirm: () => {
                const fileInput = document.getElementById("bulk-csv-file");
                if (!fileInput || !fileInput.files || !fileInput.files[0]) {
                    Swal.showValidationMessage("Please select a CSV file to upload");
                    return false;
                }
                const file = fileInput.files[0];
                return new Promise((resolve) => {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        resolve({ fileName: file.name, csvText: e.target.result });
                    };
                    reader.readAsText(file);
                });
            }
        }).then((result) => {
            if (result.isConfirmed && result.value) {
                const { fileName, csvText } = result.value;
                const lines = csvText.split(/\r?\n/);
                if (lines.length <= 1) {
                    Swal.fire({ title: "Error", text: "CSV file is empty or only has headers.", icon: "error" });
                    return;
                }
                
                const headers = lines[0].split(",").map(h => h.trim().toLowerCase());
                
                const nameIdx = headers.indexOf("name");
                const phoneIdx = headers.indexOf("phone") !== -1 ? headers.indexOf("phone") : headers.indexOf("phone number");
                const emailIdx = headers.indexOf("email") !== -1 ? headers.indexOf("email") : headers.indexOf("email address");
                const deptIdx = headers.indexOf("department") !== -1 ? headers.indexOf("department") : headers.indexOf("space");
                const gradIdx = headers.indexOf("graduation year") !== -1 ? headers.indexOf("graduation year") : headers.indexOf("graduation");
                const batchIdx = headers.indexOf("batch");

                const getColVal = (rowCols, idx, fallback = "") => {
                    return idx !== -1 && rowCols[idx] ? rowCols[idx].trim().replace(/^"|"$/g, "") : fallback;
                };

                let existingList = [];
                if (typeof window !== "undefined") {
                    const stored = localStorage.getItem("alumni_data");
                    if (stored) {
                        existingList = JSON.parse(stored);
                    } else if (window.getApplicants) {
                        existingList = window.getApplicants();
                    }
                }

                const newApplicants = [];
                const skippedApplicants = [];

                for (let i = 1; i < lines.length; i++) {
                    const line = lines[i].trim();
                    if (!line) continue;
                    
                    const cols = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
                    
                    const name = getColVal(cols, nameIdx);
                    const phone = getColVal(cols, phoneIdx);
                    const email = getColVal(cols, emailIdx);
                    const dept = getColVal(cols, deptIdx, "Engineering & Technology");
                    const grad = getColVal(cols, gradIdx, "2023");
                    const batch = getColVal(cols, batchIdx, "Batch 48");

                    if (!name && !email) continue;

                    // Verify duplicates against existing database + already parsed rows in this CSV
                    const isDuplicateEmail = existingList.some(item => String(item.email).toLowerCase() === email.trim().toLowerCase()) ||
                                             newApplicants.some(item => String(item.email).toLowerCase() === email.trim().toLowerCase());
                                             
                    const isDuplicatePhone = existingList.some(item => String(item.phone).replace(/[\s\-\+]/g, "") === phone.trim().replace(/[\s\-\+]/g, "")) ||
                                             newApplicants.some(item => String(item.phone).replace(/[\s\-\+]/g, "") === phone.trim().replace(/[\s\-\+]/g, ""));

                    if (isDuplicateEmail || isDuplicatePhone) {
                        skippedApplicants.push({ name: name || "Unknown", email: email || phone });
                        continue;
                    }

                    const newId = "AL" + Math.floor(1000 + Math.random() * 9000);
                    newApplicants.push({
                        id: newId,
                        name: name || "Unknown Alumni",
                        phone: phone || "+880 1712-345678",
                        email: email || "unknown@email.com",
                        department: dept,
                        graduationYear: grad,
                        batch: batch,
                        status: "pending"
                    });
                }

                let skippedText = "";
                if (skippedApplicants.length > 0) {
                    skippedText = `
                        <div class="mt-3 text-left border-t border-border pt-3">
                            <span class="font-semibold text-accent-red">Skipped duplicates (${skippedApplicants.length}):</span>
                            <ul class="list-disc pl-4 text-xs text-gray-5 max-h-32 overflow-y-auto mt-1 flex flex-col gap-0.5">
                                ${skippedApplicants.map(s => `<li>${s.name} (${s.email})</li>`).join("")}
                            </ul>
                        </div>
                    `;
                }

                if (newApplicants.length > 0) {
                    if (typeof window !== "undefined") {
                        const updatedList = [...newApplicants, ...existingList];
                        localStorage.setItem("alumni_data", JSON.stringify(updatedList));

                        if (window.addApplicant) {
                            for (let j = newApplicants.length - 1; j >= 0; j--) {
                                window.addApplicant(newApplicants[j]);
                            }
                        } else {
                            window.location.reload();
                        }
                    }

                    Swal.fire({
                        title: "Bulk Upload Complete",
                        html: `
                            <div class="text-left text-body-2 text-gray-7">
                                <span>Successfully added: <strong>${newApplicants.length}</strong> alumni records.</span>
                                ${skippedText}
                            </div>
                        `,
                        icon: "success",
                        confirmButtonColor: "#4b5af5"
                    });
                } else if (skippedApplicants.length > 0) {
                    Swal.fire({
                        title: "No Records Added",
                        html: `
                            <div class="text-left text-body-2 text-gray-7">
                                <span>No new records were added. All rows were skipped as duplicates.</span>
                                ${skippedText}
                            </div>
                        `,
                        icon: "warning",
                        confirmButtonColor: "#717485"
                    });
                } else {
                    Swal.fire({ title: "Error", text: "No valid alumni records found in the CSV.", icon: "error" });
                }
            }
        });
    };

    return (<header className="flex flex-col gap-6 px-4 lg:px-6 py-4 sm:p-6 sm:flex-row sm:items-center sm:justify-between">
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
