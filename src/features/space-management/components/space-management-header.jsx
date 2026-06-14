"use client";

import Swal from "sweetalert2";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export function SpaceManagementHeader() {
    const handleNewSpace = () => {
        Swal.fire({
            html: `
                <div class="text-left">
                    <!-- Header -->
                    <div class="border-b border-border pb-4 mb-4">
                        <h2 class="text-card-title-lg font-semibold text-gray-10">Establish Institutional Domain</h2>
                        <p class="text-body-3 text-gray-5 mt-1">Define the governance metrics and topological reach of this node.</p>
                    </div>
                    
                    <!-- Form Body -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                        <!-- Topological Designation -->
                        <div class="flex flex-col gap-1.5 md:col-span-2">
                            <label class="text-body-2 text-gray-5 font-semibold">Topological Designation <span class="text-accent-red font-bold">*</span></label>
                            <input id="space-title" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" placeholder="e.g. Computer Science & Artificial Intelligence Lab">
                        </div>
                        
                        <!-- Domain Classification -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Domain Classification <span class="text-accent-red font-bold">*</span></label>
                            <select id="space-school" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30">
                                <option value="engineering">Academic (School of Engineering)</option>
                                <option value="business">Academic (School of Business)</option>
                                <option value="law">Academic (School of Law)</option>
                            </select>
                        </div>
                        
                        <!-- Operational Status -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Operational Status <span class="text-accent-red font-bold">*</span></label>
                            <select id="space-status" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        
                        <!-- Emblem Logo Section -->
                        <div class="md:col-span-2 border border-border/80 rounded-md p-4 bg-gray-50/50 flex flex-col gap-3">
                            <span class="text-body-2 font-semibold text-gray-10">Institutional Emblem / Logo</span>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <!-- File Upload -->
                                <div class="flex flex-col gap-1.5">
                                    <label class="text-body-3 text-gray-5 font-semibold">Upload Logo Image</label>
                                    <input type="file" id="space-logo-file" accept="image/*" class="w-full rounded-md border border-border bg-white px-3 py-1.5 text-body-3 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-body-3 file:font-semibold file:bg-gray-10 file:text-white hover:file:bg-gray-10/90 file:cursor-pointer">
                                </div>
                                <!-- Custom URL -->
                                <div class="flex flex-col gap-1.5">
                                    <label class="text-body-3 text-gray-5 font-semibold">Or Custom Logo URL</label>
                                    <input id="space-custom-emblem" class="w-full rounded-md border border-border bg-white px-3 py-2 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" placeholder="https://example.com/logo.png">
                                </div>
                            </div>
                        </div>

                        <!-- Principal Executor -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Principal Executor (Space Admin) <span class="text-accent-red font-bold">*</span></label>
                            <select id="space-leader" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30">
                                <option value="">Select Administrator</option>
                                <option value="Asfak Khan">Asfak Khan</option>
                                <option value="Dr. Sarah Ahmed">Dr. Sarah Ahmed</option>
                                <option value="Dr. Mahmud Rahman">Dr. Mahmud Rahman</option>
                            </select>
                        </div>
                        
                        <!-- Institutional Communication -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Institutional Communication (Email) <span class="text-accent-red font-bold">*</span></label>
                            <input id="space-email" type="email" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" placeholder="e.g. yourname@domain.com">
                        </div>

                        <!-- Total Members -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Total Members <span class="text-accent-red font-bold">*</span></label>
                            <input id="space-members" type="number" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" placeholder="e.g. 1" value="1" min="1">
                        </div>
                        
                        <!-- Space Mandate -->
                        <div class="flex flex-col gap-1.5 md:col-span-2">
                            <label class="text-body-2 text-gray-5 font-semibold">Space Mandate (Description)</label>
                            <textarea id="space-mandate" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 h-24 resize-none" placeholder="Briefly define the mandate for this institutional space..."></textarea>
                        </div>
                    </div>
                    
                    <!-- Footer / Buttons -->
                    <div class="flex justify-between items-center pt-4 border-t border-border mt-2">
                        <button id="swal-cancel-btn" type="button" class="text-gray-5 hover:text-gray-10 text-body-2 font-semibold cursor-pointer py-2">Cancel</button>
                        <button id="swal-confirm-btn" type="button" class="flex items-center gap-2 rounded-md bg-gray-10 px-4 py-2.5 text-white hover:bg-gray-10/90 text-body-2 font-semibold cursor-pointer shrink-0">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            Establish Domain
                        </button>
                    </div>
                </div>
            `,
            width: "680px",
            showConfirmButton: false,
            showCancelButton: false,
            customClass: {
                popup: "rounded-lg"
            },
            didOpen: () => {

                document.getElementById("swal-cancel-btn").addEventListener("click", () => {
                    Swal.close();
                });
                document.getElementById("swal-confirm-btn").addEventListener("click", () => {
                    Swal.clickConfirm();
                });
            },
            preConfirm: async () => {
                const title = document.getElementById("space-title").value;
                const school = document.getElementById("space-school").value;
                const status = document.getElementById("space-status").value;
                const customEmblem = document.getElementById("space-custom-emblem").value.trim();
                const fileInput = document.getElementById("space-logo-file");
                const leader = document.getElementById("space-leader").value;
                const email = document.getElementById("space-email").value;
                const membersInput = document.getElementById("space-members").value;
                const members = membersInput ? parseInt(membersInput, 10) : 1;
                const mandate = document.getElementById("space-mandate").value || "";
                
                if (!title) {
                    Swal.showValidationMessage("Please fill in Topological Designation");
                    return false;
                }
                if (!leader) {
                    Swal.showValidationMessage("Please select Principal Executor");
                    return false;
                }
                if (!email) {
                    Swal.showValidationMessage("Please fill in Institutional Communication Email");
                    return false;
                }

                // Resolve emblemSrc: file upload > custom URL > default
                let emblemSrc = "/images/space-emblem-1.png";
                if (fileInput && fileInput.files && fileInput.files[0]) {
                    try {
                        emblemSrc = await new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = (e) => resolve(e.target.result);
                            reader.onerror = (err) => reject(err);
                            reader.readAsDataURL(fileInput.files[0]);
                        });
                    } catch (error) {
                        Swal.showValidationMessage("Failed to read uploaded image file");
                        return false;
                    }
                } else if (customEmblem) {
                    emblemSrc = customEmblem;
                }

                return {
                    id: "space-" + Math.floor(100 + Math.random() * 900),
                    emblemSrc,
                    school,
                    title,
                    members,
                    executive: leader,
                    status,
                    email,
                    mandate,
                    hasNotification: false
                };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                if (typeof window !== "undefined" && window.addSpace) {
                    window.addSpace(result.value);
                }
                Swal.fire({
                    title: "Created!",
                    text: `New space "${result.value.title}" has been created.`,
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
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
