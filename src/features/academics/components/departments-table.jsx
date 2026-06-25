/**
 * @typedef {object} DepartmentsTableProps
 * @property {DepartmentRecord[]} departments
 * @property {AcademicsTabOption[]} tabs
 * @property {DepartmentsPagination} pagination
 */

"use client";
import { useState, useMemo } from "react";
import Swal from "sweetalert2";
import { Users, BookOpen, GraduationCap, ChevronRight, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Pagination } from "@/components/ui/pagination";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { isParamValue, useUrlPageParam, useUrlParam } from "@/hooks/use-url-param";
import { departmentStatusLabels } from "@/features/academics/types";
import { cn } from "@/lib/cn";
import { AcademicsHeader } from "@/features/academics/components/academics-header";
import { AcademicsStatCardsRow } from "@/features/academics/components/academics-stat-cards-row";

function DepartmentCard({ dept, onManage, onDelete }) {
    const isActive = dept.status === "active";
    return (
        <article className="relative flex h-full w-full flex-col gap-4 rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md duration-200">
            {/* Logo Row */}
            <div className="h-8 flex items-center shrink-0 pr-8">
                <img
                    src={dept.emblemSrc || "/images/space-emblem-1.png"}
                    alt={`${dept.name} emblem`}
                    className="h-full w-auto object-contain"
                />
            </div>

            {/* Delete button (top right corner) */}
            <button
                type="button"
                onClick={onDelete}
                className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-lg border border-border bg-white text-accent-red hover:text-accent-red hover:bg-accent-red/5 hover:border-accent-red/20 transition-all cursor-pointer shadow-sm"
                title="Delete Department"
            >
                <Trash2 className="size-4" strokeWidth={1.5} />
            </button>

            {/* Title & Info */}
            <div className="flex flex-col gap-1.5">
                <h3 className="text-card-title-1 text-gray-10 font-bold tracking-tight leading-snug">{dept.name}</h3>
                <p className="text-body-3 text-gray-5 line-clamp-2">{dept.description}</p>
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-[4px] bg-icon-bg-purple px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-purple">
                    {dept.code}
                </span>
                <span className={cn(
                    "inline-flex items-center rounded-[4px] px-2 py-1 text-[10px] font-bold uppercase tracking-wider",
                    isActive ? "text-accent-green bg-icon-bg-green" : "text-accent-orange bg-icon-bg-orange"
                )}>
                    {isActive ? "APPROVED" : "PENDING"}
                </span>
            </div>

            {/* Shaded bottom container wrapping Stats & Button */}
            <div className="mt-auto flex flex-col gap-4 rounded-xl bg-surface p-3.5 border border-border/20">
                {/* Stats row */}
                <div className="flex gap-6">
                    <div className="flex items-center gap-2 min-w-0">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white border border-border/60 shadow-sm">
                            <Users className="size-4 text-gray-10" strokeWidth={1.5} />
                        </div>
                        <div className="flex flex-col min-w-0 leading-tight">
                            <span className="text-[10px] font-semibold text-gray-5">Students</span>
                            <span className="text-[13px] font-bold text-gray-10 truncate">{dept.activeStudents}</span>
                        </div>
                    </div>
                    {/* <div className="flex items-center gap-2 min-w-0">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white border border-border/60 shadow-sm">
                            <BookOpen className="size-4 text-gray-10" strokeWidth={1.5} />
                        </div>
                        <div className="flex flex-col min-w-0 leading-tight">
                            <span className="text-[10px] font-semibold text-gray-5">Courses</span>
                            <span className="text-[13px] font-bold text-gray-10 truncate">{dept.courses}</span>
                        </div>
                    </div> */}
                    <div className="flex items-center gap-2 min-w-0">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white border border-border/60 shadow-sm">
                            <GraduationCap className="size-4 text-gray-10" strokeWidth={1.5} />
                        </div>
                        <div className="flex flex-col min-w-0 leading-tight">
                            <span className="text-[10px] font-semibold text-gray-5">Alumni</span>
                            <span className="text-[13px] font-bold text-gray-10 truncate">{dept.faculty}</span>
                        </div>
                    </div>
                </div>

                {/* Manage button */}
                <button
                    type="button"
                    onClick={onManage}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-white px-4 py-2.5 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey cursor-pointer shadow-sm"
                >
                    <span className="text-[13px] font-semibold">Edit Department</span>
                    <ChevronRight className="size-4 shrink-0 text-gray-10" strokeWidth={1.5} />
                </button>
            </div>
        </article>
    );
}

export function DepartmentsTable({ departments, tabs, pagination, stats }) {
    const [departmentsList, setDepartmentsList] = useState(departments);
    const [search, setSearch] = useUrlParam("q", "");
    const [currentPage, setCurrentPage] = useUrlPageParam("page", 1);

    const filteredDepartments = useMemo(() => {
        const query = search.trim().toLowerCase();
        return departmentsList.filter((dept) => {
            if (!query) return true;
            return (
                dept.name.toLowerCase().includes(query) ||
                dept.code.toLowerCase().includes(query) ||
                dept.headOfDepartment.toLowerCase().includes(query)
            );
        });
    }, [departmentsList, search]);

    const pageSize = pagination.pageSize;
    const totalPages = Math.ceil(filteredDepartments.length / pageSize);
    const activePage = Math.min(currentPage, totalPages || 1);

    const paginatedDepts = useMemo(() => {
        const start = (activePage - 1) * pageSize;
        return filteredDepartments.slice(start, start + pageSize);
    }, [filteredDepartments, activePage, pageSize]);

    const handleManageDepartment = (dept) => {
        const isPredefined = ["/images/space-emblem-1.png", "/images/space-emblem-2.png", "/images/space-emblem-3.png"].includes(dept.emblemSrc);
        const isUploaded = dept.emblemSrc && dept.emblemSrc.startsWith("data:");
        const customEmblemVal = (isPredefined || isUploaded) ? "" : (dept.emblemSrc || "");

        Swal.fire({
            html: `
                <div class="text-left">
                    <!-- Header -->
                    <div class="border-b border-border pb-4 mb-4">
                        <h2 class="text-card-title-lg font-semibold text-gray-10">Manage Department</h2>
                        <p class="text-body-3 text-gray-5 mt-1">Modify the details and metrics of this academic department.</p>
                    </div>
                    
                    <!-- Form Body -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                        <!-- Department Name -->
                        <div class="flex flex-col gap-1.5 md:col-span-2">
                            <label class="text-body-2 text-gray-5 font-semibold">Department Name <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-name" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="${dept.name}" placeholder="e.g. Computer Science & Engineering">
                        </div>
                        
                        <!-- Department Code -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Code <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-code" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="${dept.code}" placeholder="e.g. CSE">
                        </div>
                        
                        <!-- Status -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Status <span class="text-accent-red font-bold">*</span></label>
                            <select id="swal-dept-status" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30">
                                <option value="active" ${dept.status === "active" ? "selected" : ""}>Active</option>
                                <option value="pending" ${dept.status === "pending" ? "selected" : ""}>Pending</option>
                            </select>
                        </div>

                        <!-- Emblem Logo Section -->
                        <div class="md:col-span-2 border border-border/80 rounded-md p-4 bg-gray-50/50 flex flex-col gap-3">
                            <span class="text-body-2 font-semibold text-gray-10">Department Emblem / Logo</span>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <!-- File Upload -->
                                <div class="flex flex-col gap-1.5">
                                    <label class="text-body-3 text-gray-5 font-semibold">Upload Logo Image</label>
                                    <input type="file" id="swal-dept-logo-file" accept="image/*" class="w-full rounded-md border border-border bg-white px-3 py-1.5 text-body-3 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-body-3 file:font-semibold file:bg-gray-10 file:text-white hover:file:bg-gray-10/90 file:cursor-pointer">
                                </div>
                                <!-- Custom URL -->
                                <div class="flex flex-col gap-1.5">
                                    <label class="text-body-3 text-gray-5 font-semibold">Or Custom Logo URL</label>
                                    <input id="swal-dept-custom-emblem" class="w-full rounded-md border border-border bg-white px-3 py-2 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" placeholder="https://example.com/logo.png" value="${customEmblemVal}">
                                </div>
                            </div>
                        </div>
                        
                        <!-- Head of Department -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Head of Department <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-head" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="${dept.headOfDepartment}" placeholder="e.g. Dr. Jane Doe">
                        </div>
                        
                        <!-- Active Students -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Active Students <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-students" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="${dept.activeStudents}" placeholder="e.g. 1,200">
                        </div>

                        <!-- Faculty -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Faculty Count <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-faculty" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="${dept.faculty}" placeholder="e.g. 45">
                        </div>
                        
                        <!-- Description -->
                        <div class="flex flex-col gap-1.5 md:col-span-2">
                            <label class="text-body-2 text-gray-5 font-semibold">Description</label>
                            <textarea id="swal-dept-desc" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 h-24 resize-none" placeholder="Briefly describe the department...">${dept.description || ""}</textarea>
                        </div>
                    </div>
                    
                    <!-- Footer / Buttons -->
                    <div class="flex justify-between items-center pt-4 border-t border-border mt-2">
                        <button id="swal-dept-cancel-btn" type="button" class="text-gray-5 hover:text-gray-10 text-body-2 font-semibold cursor-pointer py-2">Cancel</button>
                        <button id="swal-dept-confirm-btn" type="button" class="flex items-center gap-2 rounded-md bg-gray-10 px-4 py-2.5 text-white hover:bg-gray-10/90 text-body-2 font-semibold cursor-pointer shrink-0">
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
                document.getElementById("swal-dept-cancel-btn").addEventListener("click", () => {
                    Swal.close();
                });
                document.getElementById("swal-dept-confirm-btn").addEventListener("click", () => {
                    Swal.clickConfirm();
                });
            },
            preConfirm: async () => {
                const name = document.getElementById('swal-dept-name').value;
                const code = document.getElementById('swal-dept-code').value;
                const status = document.getElementById('swal-dept-status').value;
                const customEmblem = document.getElementById('swal-dept-custom-emblem').value.trim();
                const fileInput = document.getElementById('swal-dept-logo-file');
                const headOfDepartment = document.getElementById('swal-dept-head').value;
                const activeStudents = document.getElementById('swal-dept-students').value;
                const faculty = document.getElementById('swal-dept-faculty').value;
                const description = document.getElementById('swal-dept-desc').value || "";

                if (!name) {
                    Swal.showValidationMessage("Please fill in Department Name");
                    return false;
                }
                if (!code) {
                    Swal.showValidationMessage("Please fill in Code");
                    return false;
                }
                if (!headOfDepartment) {
                    Swal.showValidationMessage("Please fill in Head of Department");
                    return false;
                }
                if (!activeStudents) {
                    Swal.showValidationMessage("Please fill in Active Students count");
                    return false;
                }
                if (!faculty) {
                    Swal.showValidationMessage("Please fill in Faculty count");
                    return false;
                }

                // Determine new emblemSrc: file upload > custom URL > keep existing
                let emblemSrc = dept.emblemSrc;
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

                return { name, code, status, emblemSrc, headOfDepartment, activeStudents, faculty, description };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                setDepartmentsList(departmentsList.map(d => 
                    d.id === dept.id ? { ...d, ...result.value } : d
                ));
                Swal.fire({
                    title: "Updated!",
                    text: "Department details updated successfully.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleDeleteDepartment = (dept) => {
        Swal.fire({
            title: "Are you sure?",
            text: `You are about to delete the department "${dept.name}". This action cannot be undone!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#EF4444",
            cancelButtonColor: "#6B7280",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
            customClass: {
                popup: "rounded-lg"
            }
        }).then((result) => {
            if (result.isConfirmed) {
                setDepartmentsList(prev => prev.filter(d => d.id !== dept.id));
                Swal.fire({
                    title: "Deleted!",
                    text: "Department has been deleted.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleAddDepartment = () => {
        Swal.fire({
            html: `
                <div class="text-left">
                    <!-- Header -->
                    <div class="border-b border-border pb-4 mb-4">
                        <h2 class="text-card-title-lg font-semibold text-gray-10">Add Department</h2>
                        <p class="text-body-3 text-gray-5 mt-1">Create a new academic department.</p>
                    </div>
                    
                    <!-- Form Body -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                        <!-- Department Name -->
                        <div class="flex flex-col gap-1.5 md:col-span-2">
                            <label class="text-body-2 text-gray-5 font-semibold">Department Name <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-name" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="" placeholder="e.g. Computer Science & Engineering">
                        </div>
                        
                        <!-- Department Code -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Code <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-code" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="" placeholder="e.g. CSE">
                        </div>
                        
                        <!-- Status -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Status <span class="text-accent-red font-bold">*</span></label>
                            <select id="swal-dept-status" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30">
                                <option value="active">Active</option>
                                <option value="pending">Pending</option>
                            </select>
                        </div>

                        <!-- Emblem Logo Section -->
                        <div class="md:col-span-2 border border-border/80 rounded-md p-4 bg-gray-50/50 flex flex-col gap-3">
                            <span class="text-body-2 font-semibold text-gray-10">Department Emblem / Logo</span>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <!-- File Upload -->
                                <div class="flex flex-col gap-1.5">
                                    <label class="text-body-3 text-gray-5 font-semibold">Upload Logo Image</label>
                                    <input type="file" id="swal-dept-logo-file" accept="image/*" class="w-full rounded-md border border-border bg-white px-3 py-1.5 text-body-3 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-body-3 file:font-semibold file:bg-gray-10 file:text-white hover:file:bg-gray-10/90 file:cursor-pointer">
                                </div>
                                <!-- Custom URL -->
                                <div class="flex flex-col gap-1.5">
                                    <label class="text-body-3 text-gray-5 font-semibold">Or Custom Logo URL</label>
                                    <input id="swal-dept-custom-emblem" class="w-full rounded-md border border-border bg-white px-3 py-2 text-body-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" placeholder="https://example.com/logo.png" value="">
                                </div>
                            </div>
                        </div>
                        
                        <!-- Head of Department -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Head of Department <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-head" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="" placeholder="e.g. Dr. Jane Doe">
                        </div>
                        
                        <!-- Active Students -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Active Students <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-students" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="" placeholder="e.g. 1,200">
                        </div>

                        <!-- Faculty -->
                        <div class="flex flex-col gap-1.5 col-span-1">
                            <label class="text-body-2 text-gray-5 font-semibold">Faculty Count <span class="text-accent-red font-bold">*</span></label>
                            <input id="swal-dept-faculty" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30" value="" placeholder="e.g. 45">
                        </div>
                        
                        <!-- Description -->
                        <div class="flex flex-col gap-1.5 md:col-span-2">
                            <label class="text-body-2 text-gray-5 font-semibold">Description</label>
                            <textarea id="swal-dept-desc" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 h-24 resize-none" placeholder="Briefly describe the department..."></textarea>
                        </div>
                    </div>
                    
                    <!-- Footer / Buttons -->
                    <div class="flex justify-between items-center pt-4 border-t border-border mt-2">
                        <button id="swal-dept-cancel-btn" type="button" class="text-gray-5 hover:text-gray-10 text-body-2 font-semibold cursor-pointer py-2">Cancel</button>
                        <button id="swal-dept-confirm-btn" type="button" class="flex items-center gap-2 rounded-md bg-gray-10 px-4 py-2.5 text-white hover:bg-gray-10/90 text-body-2 font-semibold cursor-pointer shrink-0">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                            Add Department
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
                document.getElementById("swal-dept-cancel-btn").addEventListener("click", () => {
                    Swal.close();
                });
                document.getElementById("swal-dept-confirm-btn").addEventListener("click", () => {
                    Swal.clickConfirm();
                });
            },
            preConfirm: async () => {
                const name = document.getElementById('swal-dept-name').value;
                const code = document.getElementById('swal-dept-code').value;
                const status = document.getElementById('swal-dept-status').value;
                const customEmblem = document.getElementById('swal-dept-custom-emblem').value.trim();
                const fileInput = document.getElementById('swal-dept-logo-file');
                const headOfDepartment = document.getElementById('swal-dept-head').value;
                const activeStudents = document.getElementById('swal-dept-students').value;
                const faculty = document.getElementById('swal-dept-faculty').value;
                const description = document.getElementById('swal-dept-desc').value || "";

                if (!name) {
                    Swal.showValidationMessage("Please fill in Department Name");
                    return false;
                }
                if (!code) {
                    Swal.showValidationMessage("Please fill in Code");
                    return false;
                }
                if (!headOfDepartment) {
                    Swal.showValidationMessage("Please fill in Head of Department");
                    return false;
                }
                if (!activeStudents) {
                    Swal.showValidationMessage("Please fill in Active Students count");
                    return false;
                }
                if (!faculty) {
                    Swal.showValidationMessage("Please fill in Faculty count");
                    return false;
                }

                // Determine emblemSrc: file upload > custom URL > default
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

                return { name, code, status, emblemSrc, headOfDepartment, activeStudents, faculty, description };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                const newId = departmentsList.length > 0 ? Math.max(...departmentsList.map(d => d.id)) + 1 : 1;
                setDepartmentsList([
                    ...departmentsList,
                    { id: newId, ...result.value }
                ]);
                Swal.fire({
                    title: "Added!",
                    text: "Department created successfully.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    return (
        <div className="flex flex-col gap-5 pb-6">
            <AcademicsHeader onAddDepartment={handleAddDepartment} />
            <div className="flex flex-col gap-5 px-2 lg:px-6">
                <AcademicsStatCardsRow stats={stats}/>
                <FilterableGridShell
                    title="ALL Academic"
                    search={search}
                    onSearchChange={setSearch}
                    searchPlaceholder="Search departments..."
                    contentClassName="grid grid-cols-1 gap-4 p-4 sm:p-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
                >
                    {paginatedDepts.map((dept) => (
                        <DepartmentCard 
                            key={dept.id} 
                            dept={dept} 
                            onManage={() => handleManageDepartment(dept)} 
                            onDelete={() => handleDeleteDepartment(dept)}
                        />
                    ))}
                </FilterableGridShell>

                <Pagination
                    showing={paginatedDepts.length}
                    total={filteredDepartments.length}
                    entityLabel="Departments"
                    currentPage={activePage}
                    totalPages={totalPages || 1}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
}
