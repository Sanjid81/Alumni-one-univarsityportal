"use client";
import { useMemo, useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { SpaceCard } from "@/components/ui/space-card";
import { isParamValue, useUrlParam } from "@/hooks/use-url-param";

export function SpacesGrid({ tabs, spaces }) {
    const [spacesList, setSpacesList] = useState(spaces);
    const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "all");
    const [search, setSearch] = useUrlParam("q", "");

    useEffect(() => {
        if (typeof window !== "undefined") {
            window.addSpace = (newSpace) => {
                setSpacesList((prev) => [newSpace, ...prev]);
            };
        }
        return () => {
            if (typeof window !== "undefined") {
                delete window.addSpace;
            }
        };
    }, []);

    const tabValues = tabs.map((tab) => tab.value);
    const activeTab = isParamValue(activeTabRaw, tabValues)
        ? activeTabRaw
        : "all";

    const filteredSpaces = useMemo(() => {
        const query = search.trim().toLowerCase();
        return spacesList.filter((space) => {
            const matchesTab = activeTab === "all" || space.school === activeTab;
            const matchesSearch = query.length === 0 ||
                space.title.toLowerCase().includes(query) ||
                space.executive.toLowerCase().includes(query);
            return matchesTab && matchesSearch;
        });
    }, [activeTab, search, spacesList]);

    const handleViewSpace = (space) => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Space Details</span>`,
            html: `
                <div class="text-left text-body-1 text-gray-7 flex flex-col gap-3.5 pt-4">
                    <div><span class="font-semibold text-gray-5">Topological Designation:</span> ${space.title}</div>
                    <div><span class="font-semibold text-gray-5">Domain Classification:</span> <span class="capitalize">${space.school === "engineering" ? "Academic (School of Engineering)" : space.school === "business" ? "Academic (School of Business)" : space.school === "law" ? "Academic (School of Law)" : space.school}</span></div>
                    <div><span class="font-semibold text-gray-5">Operational Status:</span> <span class="capitalize font-medium text-${(space.status || "active") === "inactive" ? "accent-red" : "accent-green"}">${space.status || "active"}</span></div>
                    <div><span class="font-semibold text-gray-5">Principal Executor (Space Admin):</span> ${space.executive || "TBA"}</div>
                    <div><span class="font-semibold text-gray-5">Institutional Communication (Email):</span> ${space.email || "TBA"}</div>
                    <div><span class="font-semibold text-gray-5">Total Members:</span> ${space.members}</div>
                    ${space.mandate ? `<div><span class="font-semibold text-gray-5">Space Mandate / Description:</span> ${space.mandate}</div>` : ""}
                </div>
            `,
            confirmButtonText: "Close",
            confirmButtonColor: "#4b5af5",
        });
    };

    const handleEditSpace = (space) => {
        const isPredefined = ["/images/space-emblem-1.png", "/images/space-emblem-2.png", "/images/space-emblem-3.png"].includes(space.emblemSrc);
        const isUploaded = space.emblemSrc && space.emblemSrc.startsWith("data:");
        const selectedEmblem = isPredefined ? space.emblemSrc : "/images/space-emblem-1.png";
        const customEmblemVal = (isPredefined || isUploaded) ? "" : (space.emblemSrc || "");
        const initialPreview = space.emblemSrc || "/images/space-emblem-1.png";

        Swal.fire({
            html: `
                <div class="text-left">
                    <!-- Header -->
                    <div class="border-b border-border pb-4 mb-4">
                        <h2 class="text-card-title-lg font-semibold text-gray-10">Edit Institutional Domain</h2>
                        <p class="text-body-3 text-gray-5 mt-1">Modify the governance metrics and topological reach of this node.</p>
                    </div>
                    
                    <!-- Form Body -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                        <!-- Topological Designation -->
                        <div class="flex flex-col gap-1.5 md:col-span-2">
                            <label class="text-body-2 text-gray-5 font-semibold">Topological Designation <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-space-title" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="${space.title}" placeholder="e.g. Computer Science & Artificial Intelligence Lab">
                        </div>
                        
                        <!-- Domain Classification -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Domain Classification <span class="text-accent-red font-bold">*</span></label>
                            <select id="swal-space-school" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30">
                                <option value="engineering" ${space.school === "engineering" ? "selected" : ""}>Academic (School of Engineering)</option>
                                <option value="business" ${space.school === "business" ? "selected" : ""}>Academic (School of Business)</option>
                                <option value="law" ${space.school === "law" ? "selected" : ""}>Academic (School of Law)</option>
                            </select>
                        </div>
                        
                        <!-- Operational Status -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Operational Status <span class="text-accent-red font-bold">*</span></label>
                            <select id="swal-space-status" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30">
                                <option value="active" ${(space.status || "active") === "active" ? "selected" : ""}>Active</option>
                                <option value="inactive" ${space.status === "inactive" ? "selected" : ""}>Inactive</option>
                            </select>
                        </div>

                        <!-- Emblem Logo Section -->
                        <div class="md:col-span-2 border border-border/80 rounded-md p-4 bg-gray-50/50 flex flex-col gap-3">
                            <span class="text-body-2 font-semibold text-gray-10">Institutional Emblem / Logo</span>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <!-- File Upload -->
                                <div class="flex flex-col gap-1.5">
                                    <label class="text-body-3 text-gray-5 font-semibold">Upload Logo Image</label>
                                    <input type="file" id="swal-space-logo-file" accept="image/*" class="w-full rounded-md border border-border bg-white px-3 py-1.5 text-body-3 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-body-3 file:font-semibold file:bg-gray-10 file:text-white hover:file:bg-gray-10/90 file:cursor-pointer">
                                </div>
                                <!-- Custom URL -->
                                <div class="flex flex-col gap-1.5">
                                    <label class="text-body-3 text-gray-5 font-semibold">Or Custom Logo URL</label>
                                    <input id="swal-space-custom-emblem" class="w-full rounded-md border border-border bg-white px-3 py-2 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" placeholder="https://example.com/logo.png" value="${customEmblemVal}">
                                </div>
                            </div>
                        </div>
                        
                        <!-- Principal Executor -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Principal Executor (Space Admin) <span class="text-accent-red font-bold">*</span></label>
                            <select id="swal-space-leader" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30">
                                <option value="">Select Administrator</option>
                                <option value="Asfak Khan" ${space.executive === "Asfak Khan" ? "selected" : ""}>Asfak Khan</option>
                                <option value="Dr. Sarah Ahmed" ${space.executive === "Dr. Sarah Ahmed" ? "selected" : ""}>Dr. Sarah Ahmed</option>
                                <option value="Dr. Mahmud Rahman" ${space.executive === "Dr. Mahmud Rahman" ? "selected" : ""}>Dr. Mahmud Rahman</option>
                            </select>
                        </div>
                        
                        <!-- Institutional Communication -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Institutional Communication (Email) <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-space-email" type="email" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="${space.email || ""}" placeholder="e.g. yourname@domain.com">
                        </div>

                        <!-- Total Members -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Total Members <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-space-members" type="number" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="${space.members}" min="1">
                        </div>
                        
                        <!-- Space Mandate -->
                        <div class="flex flex-col gap-1.5 md:col-span-2">
                            <label class="text-body-2 text-gray-5 font-semibold">Space Mandate (Description)</label>
                            <textarea id="swal-space-mandate" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 h-24 resize-none" placeholder="Briefly define the mandate for this institutional space...">${space.mandate || ""}</textarea>
                        </div>
                    </div>
                    
                    <!-- Footer / Buttons -->
                    <div class="flex justify-between items-center pt-4 border-t border-border mt-2">
                        <button id="swal-cancel-btn" type="button" class="text-gray-5 hover:text-gray-10 text-body-2 font-semibold cursor-pointer py-2">Cancel</button>
                        <button id="swal-confirm-btn" type="button" class="flex items-center gap-2 rounded-md bg-gray-10 px-4 py-2.5 text-white hover:bg-gray-10/90 text-body-2 font-semibold cursor-pointer shrink-0">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                            Save Changes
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
                const title = document.getElementById('swal-space-title').value;
                const school = document.getElementById('swal-space-school').value;
                const status = document.getElementById('swal-space-status').value;
                const customEmblem = document.getElementById('swal-space-custom-emblem').value.trim();
                const fileInput = document.getElementById('swal-space-logo-file');
                const executive = document.getElementById('swal-space-leader').value;
                const email = document.getElementById('swal-space-email').value;
                const membersInput = document.getElementById('swal-space-members').value;
                const members = membersInput ? parseInt(membersInput, 10) : 1;
                const mandate = document.getElementById('swal-space-mandate').value || "";

                if (!title) {
                    Swal.showValidationMessage("Please fill in Topological Designation");
                    return false;
                }
                if (!executive) {
                    Swal.showValidationMessage("Please select Principal Executor");
                    return false;
                }
                if (!email) {
                    Swal.showValidationMessage("Please fill in Institutional Communication Email");
                    return false;
                }

                // Determine new emblemSrc: file upload > custom URL > keep existing
                let emblemSrc = space.emblemSrc;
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

                return { title, school, status, executive, email, members, mandate, emblemSrc };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                setSpacesList(spacesList.map(s => 
                    s.id === space.id ? { ...s, ...result.value } : s
                ));
                Swal.fire({
                    title: "Updated!",
                    text: "Space details updated successfully.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleDeleteSpace = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to delete this space?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#717485",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                setSpacesList(spacesList.filter(s => s.id !== id));
                Swal.fire({
                    title: "Deleted!",
                    text: "Space has been deleted.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleAccessPortal = (space) => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Access Space Portal</span>`,
            text: `Choose action for "${space.title}":`,
            icon: "question",
            showCancelButton: true,
            showDenyButton: true,
            confirmButtonText: "Edit Space",
            denyButtonText: "View Details",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#4b5af5",
            denyButtonColor: "#101828",
            cancelButtonColor: "#717485",
            customClass: {
                popup: "rounded-lg"
            }
        }).then((result) => {
            if (result.isConfirmed) {
                handleEditSpace(space);
            } else if (result.isDenied) {
                handleViewSpace(space);
            }
        });
    };

    return (<FilterableGridShell tabs={tabs} activeTab={activeTab} onTabChange={setActiveTabRaw} search={search} onSearchChange={setSearch} searchPlaceholder="Search spaces by title or executive...">
      {filteredSpaces.map((space) => (
        <SpaceCard 
          key={space.id} 
          emblemSrc={space.emblemSrc} 
          title={space.title} 
          members={space.members} 
          executive={space.executive} 
          status={space.status}
          hasNotification={space.hasNotification}
          onView={() => handleViewSpace(space)}
          onEdit={() => handleEditSpace(space)}
          onDelete={() => handleDeleteSpace(space.id)}
          onAccess={() => handleAccessPortal(space)}
        />
      ))}
    </FilterableGridShell>);
}
