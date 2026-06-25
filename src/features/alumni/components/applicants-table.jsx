/**
 * @typedef {object} ApplicantsTableProps
 * @property {AlumniApplicant[]} applicants
 * @property {ApplicantTabOption[]} tabs
 * @property {ApplicantsPagination} pagination
 */

"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import Swal from "sweetalert2";
import { Filter, MoreHorizontal, Eye, Pencil, Check, X, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Pagination } from "@/components/ui/pagination";
import { Tabs } from "@/components/ui/tabs";
import { SearchInput } from "@/components/ui/input";
import { isParamValue, useUrlPageParam, useUrlParam } from "@/hooks/use-url-param";
import { applicantStatusLabels } from "@/features/alumni/types";

function StatusCell({ status }) {
    return (
        <Badge variant={status} appearance="pill">
            {applicantStatusLabels[status]}
        </Badge>
    );
}

function RowActionDropdown({ row, onDelete, onStatusChange, onView, onEdit }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;
        const handleOutsideClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isOpen]);

    return (
        <div ref={dropdownRef} className="relative">
            <button 
                type="button" 
                onClick={() => setIsOpen(!isOpen)} 
                className="flex size-7 items-center justify-center rounded-md border border-border bg-white text-gray-5 hover:text-gray-10 cursor-pointer" 
                aria-label={`Actions for ${row.name}`}
            >
                <MoreHorizontal className="size-icon-md"/>
            </button>
            {isOpen && (
                <div className="absolute right-0 top-full z-20 mt-1 min-w-[120px] rounded-md border border-border bg-white p-1.5 shadow-menu text-tag-1">
                    <button 
                        type="button" 
                        onClick={() => { onView(); setIsOpen(false); }}
                        className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-neutral-grey rounded-sm text-gray-5 hover:text-gray-10 cursor-pointer"
                    >
                        <Eye className="size-3.5 shrink-0" strokeWidth={1.5}/>
                        View
                    </button>
                    <button 
                        type="button" 
                        onClick={() => { onEdit(); setIsOpen(false); }}
                        className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-neutral-grey rounded-sm text-gray-5 hover:text-gray-10 cursor-pointer"
                    >
                        <Pencil className="size-3.5 shrink-0" strokeWidth={1.5}/>
                        Edit
                    </button>
                    <button 
                        type="button" 
                        onClick={() => { onStatusChange("active"); setIsOpen(false); }}
                        className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-neutral-grey rounded-sm text-gray-5 hover:text-gray-10 cursor-pointer"
                    >
                        <Check className="size-3.5 shrink-0" strokeWidth={1.5}/>
                        Approve
                    </button>
                    <button 
                        type="button" 
                        onClick={() => { onStatusChange("rejected"); setIsOpen(false); }}
                        className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-neutral-grey rounded-sm text-gray-5 hover:text-gray-10 cursor-pointer"
                    >
                        <X className="size-3.5 shrink-0" strokeWidth={1.5}/>
                        Reject
                    </button>
                    <button 
                        type="button" 
                        onClick={() => { onDelete(); setIsOpen(false); }}
                        className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-accent-red/5 rounded-sm text-accent-red cursor-pointer border-t border-border/50 pt-2 mt-1.5"
                    >
                        <Trash2 className="size-3.5 shrink-0" strokeWidth={1.5}/>
                        Delete
                    </button>
                </div>
            )}
        </div>
    );
}

export function ApplicantsTable({ applicants: initialApplicants, tabs, pagination }) {
    const [applicantsList, setApplicantsList] = useState([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "all");
    const [currentPage, setCurrentPage] = useUrlPageParam("page", 1);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDepartment, setSelectedDepartment] = useState("all");
    const [selectedBatch, setSelectedBatch] = useState("all");
    const [selectedIds, setSelectedIds] = useState([]);

    const departments = useMemo(() => {
        const depts = new Set(applicantsList.map(a => a.department).filter(Boolean));
        return Array.from(depts).sort();
    }, [applicantsList]);

    const batches = useMemo(() => {
        const bts = new Set(applicantsList.map(a => a.batch).filter(Boolean));
        return Array.from(bts).sort((a, b) => {
            return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
        });
    }, [applicantsList]);

    // Initialize/Sync with localStorage
    useEffect(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("alumni_data");
            if (stored) {
                setApplicantsList(JSON.parse(stored));
            } else {
                localStorage.setItem("alumni_data", JSON.stringify(initialApplicants));
                setApplicantsList(initialApplicants);
            }
            setIsInitialized(true);
        }
    }, [initialApplicants]);

    // Save back to localStorage on change
    useEffect(() => {
        if (isInitialized && typeof window !== "undefined") {
            localStorage.setItem("alumni_data", JSON.stringify(applicantsList));
        }
    }, [applicantsList, isInitialized]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            window.addApplicant = (newApplicant) => {
                setApplicantsList((prev) => [newApplicant, ...prev]);
            };
            window.getApplicants = () => applicantsList;
        }
        return () => {
            if (typeof window !== "undefined") {
                delete window.addApplicant;
                delete window.getApplicants;
            }
        };
    }, [applicantsList]);

    const tabValues = tabs.map((tab) => tab.value);
    const activeTab = isParamValue(activeTabRaw, tabValues)
        ? activeTabRaw
        : "all";

    useEffect(() => {
        setSelectedIds([]);
        setSelectedDepartment("all");
        setSelectedBatch("all");
    }, [activeTab]);

    const filteredApplicants = useMemo(() => {
        return applicantsList.filter((applicant) => {
            if (activeTab !== "all" && applicant.status !== activeTab) {
                return false;
            }
            if (selectedDepartment !== "all" && applicant.department !== selectedDepartment) {
                return false;
            }
            if (selectedBatch !== "all" && applicant.batch !== selectedBatch) {
                return false;
            }
            if (searchQuery.trim() !== "") {
                const query = searchQuery.toLowerCase();
                return (
                    applicant.name.toLowerCase().includes(query) ||
                    applicant.email.toLowerCase().includes(query) ||
                    applicant.id.toLowerCase().includes(query) ||
                    applicant.phone.toLowerCase().includes(query) ||
                    applicant.department.toLowerCase().includes(query)
                );
            }
            return true;
        });
    }, [activeTab, applicantsList, searchQuery, selectedDepartment, selectedBatch]);

    function handleTabChange(tab) {
        setActiveTabRaw(tab);
        setCurrentPage(1);
    }

    const handleViewApplicant = (row) => {
        Swal.fire({
            title: `<span class="text-card-title-lg font-semibold text-gray-10">Applicant Details</span>`,
            html: `
                <div class="text-left text-body-1 text-gray-7 flex flex-col gap-3.5 pt-4">
                    <div><span class="font-semibold text-gray-5">ID:</span> ${row.id}</div>
                    <div><span class="font-semibold text-gray-5">Name:</span> ${row.name}</div>
                    <div><span class="font-semibold text-gray-5">Phone:</span> ${row.phone}</div>
                    <div><span class="font-semibold text-gray-5">Email:</span> ${row.email}</div>
                    <div><span class="font-semibold text-gray-5">Space:</span> ${row.department}</div>
                    <div><span class="font-semibold text-gray-5">Graduation Year:</span> ${row.graduationYear}</div>
                    <div><span class="font-semibold text-gray-5">Batch:</span> ${row.batch}</div>
                    <div><span class="font-semibold text-gray-5">Status:</span> <span class="capitalize font-medium text-${row.status === "active" ? "accent-green" : row.status === "rejected" ? "accent-red" : "accent-orange"}">${row.status}</span></div>
                </div>
            `,
            confirmButtonText: "Close",
            confirmButtonColor: "#4b5af5",
        });
    };

    const handleEditApplicant = (row) => {
        Swal.fire({
            title: 'Edit Applicant Information',
            html: `
                <div class="flex flex-col gap-4 text-left pt-4">
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Alumni ID</label>
                        <input id="swal-id" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" value="${row.id}">
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Full Name</label>
                        <input id="swal-name" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" value="${row.name}">
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Phone Number</label>
                        <input id="swal-phone" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" value="${row.phone}">
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Email Address</label>
                        <input id="swal-email" type="email" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" value="${row.email}">
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Space</label>
                        <select id="swal-dept" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none">
                            <option value="Engineering & Technology" ${row.department === "Engineering & Technology" ? "selected" : ""}>Engineering & Technology</option>
                            <option value="Arts, Humanities & Social Sciences" ${row.department === "Arts, Humanities & Social Sciences" ? "selected" : ""}>Arts, Humanities & Social Sciences</option>
                            <option value="Business & Economics" ${row.department === "Business & Economics" ? "selected" : ""}>Business & Economics</option>
                            <option value="Science" ${row.department === "Science" ? "selected" : ""}>Science</option>
                            <option value="Health & Medicine" ${row.department === "Health & Medicine" ? "selected" : ""}>Health & Medicine</option>
                            <option value="Law & Political Science" ${row.department === "Law & Political Science" ? "selected" : ""}>Law & Political Science</option>
                            <option value="Education & Pedagogy" ${row.department === "Education & Pedagogy" ? "selected" : ""}>Education & Pedagogy</option>
                            <option value="Psychology & Cognitive Sciences" ${row.department === "Psychology & Cognitive Sciences" ? "selected" : ""}>Psychology & Cognitive Sciences</option>
                        </select>
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label class="text-body-2 text-gray-5">Batch</label>
                        <input id="swal-batch" class="w-full rounded-md border border-border bg-white px-4 py-3 text-card-title-2 text-gray-10 focus:outline-none" value="${row.batch}">
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Save Changes',
            confirmButtonColor: '#4b5af5',
            cancelButtonColor: '#717485',
            preConfirm: () => {
                return {
                    id: document.getElementById('swal-id').value,
                    name: document.getElementById('swal-name').value,
                    phone: document.getElementById('swal-phone').value,
                    email: document.getElementById('swal-email').value,
                    department: document.getElementById('swal-dept').value,
                    batch: document.getElementById('swal-batch').value,
                }
            }
        }).then((result) => {
            if (result.isConfirmed) {
                setApplicantsList(applicantsList.map(a => 
                    a.id === row.id ? { ...a, ...result.value } : a
                ));
                Swal.fire({
                    title: "Updated!",
                    text: "Applicant details updated successfully.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleDeleteApplicant = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to delete this applicant?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#717485",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                setApplicantsList(applicantsList.filter(a => a.id !== id));
                setSelectedIds(prev => prev.filter(item => item !== id));
                Swal.fire({
                    title: "Deleted!",
                    text: "Applicant has been deleted.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleStatusChange = (id, newStatus) => {
        setApplicantsList(applicantsList.map(a => 
            a.id === id ? { ...a, status: newStatus } : a
        ));
        
        const statusText = newStatus.charAt(0).toUpperCase() + newStatus.slice(1);
        Swal.fire({
            title: "Updated!",
            text: `Applicant status updated to ${statusText}.`,
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    const totalPages = Math.ceil(filteredApplicants.length / pagination.pageSize);
    const activePage = Math.min(currentPage, totalPages || 1);

    const paginatedApplicants = useMemo(() => {
        const startIndex = (activePage - 1) * pagination.pageSize;
        return filteredApplicants.slice(startIndex, startIndex + pagination.pageSize);
    }, [filteredApplicants, activePage, pagination.pageSize]);

    const isAllVisibleSelected = paginatedApplicants.length > 0 && paginatedApplicants.every(p => selectedIds.includes(p.id));

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const visibleIds = paginatedApplicants.map(p => p.id);
            setSelectedIds(prev => Array.from(new Set([...prev, ...visibleIds])));
        } else {
            const visibleIds = paginatedApplicants.map(p => p.id);
            setSelectedIds(prev => prev.filter(id => !visibleIds.includes(id)));
        }
    };

    const handleSelectRow = (id, checked) => {
        if (checked) {
            setSelectedIds(prev => [...prev, id]);
        } else {
            setSelectedIds(prev => prev.filter(item => item !== id));
        }
    };

    const handleBulkApprove = () => {
        Swal.fire({
            title: "Approve Selected?",
            text: `Are you sure you want to approve the ${selectedIds.length} selected applicants?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, approve",
            confirmButtonColor: "#10b981",
            cancelButtonColor: "#717485"
        }).then((result) => {
            if (result.isConfirmed) {
                setApplicantsList(prev => prev.map(a => 
                    selectedIds.includes(a.id) ? { ...a, status: "active" } : a
                ));
                setSelectedIds([]);
                Swal.fire({ title: "Approved!", text: "Selected applicants have been approved.", icon: "success", timer: 1500, showConfirmButton: false });
            }
        });
    };

    const handleBulkReject = () => {
        Swal.fire({
            title: "Reject Selected?",
            text: `Are you sure you want to reject the ${selectedIds.length} selected applicants?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, reject",
            confirmButtonColor: "#f59e0b",
            cancelButtonColor: "#717485"
        }).then((result) => {
            if (result.isConfirmed) {
                setApplicantsList(prev => prev.map(a => 
                    selectedIds.includes(a.id) ? { ...a, status: "rejected" } : a
                ));
                setSelectedIds([]);
                Swal.fire({ title: "Rejected!", text: "Selected applicants have been rejected.", icon: "success", timer: 1500, showConfirmButton: false });
            }
        });
    };

    const handleBulkDelete = () => {
        Swal.fire({
            title: "Delete Selected?",
            text: `Are you sure you want to delete the ${selectedIds.length} selected records? This cannot be undone!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete them",
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#717485"
        }).then((result) => {
            if (result.isConfirmed) {
                setApplicantsList(prev => prev.filter(a => !selectedIds.includes(a.id)));
                setSelectedIds([]);
                Swal.fire({ title: "Deleted!", text: "Selected records have been deleted.", icon: "success", timer: 1500, showConfirmButton: false });
            }
        });
    };

    const columns = [
        {
            key: "checkbox",
            label: (
                <input 
                    type="checkbox" 
                    checked={isAllVisibleSelected} 
                    onChange={handleSelectAll}
                    className="rounded border-border text-primary-blue focus:ring-accent-blue/30 cursor-pointer size-4"
                />
            ),
            cell: (row) => (
                <input 
                    type="checkbox" 
                    checked={selectedIds.includes(row.id)} 
                    onChange={(e) => handleSelectRow(row.id, e.target.checked)}
                    className="rounded border-border text-primary-blue focus:ring-accent-blue/30 cursor-pointer size-4"
                />
            )
        },
        { key: "id", label: "ID", cell: (row) => row.id },
        { key: "name", label: "Name", cell: (row) => row.name },
        { key: "phone", label: "Phone Number", cell: (row) => row.phone },
        { key: "department", label: "Space", cell: (row) => row.department },
        {
            key: "batch",
            label: "Batch",
            cell: (row) => row.batch,
        },
        {
            key: "status",
            label: "Status",
            cell: (row) => <StatusCell status={row.status}/>,
        },
        {
            key: "action",
            label: "Action",
            cell: (row) => (
                <RowActionDropdown 
                    row={row} 
                    onDelete={() => handleDeleteApplicant(row.id)}
                    onStatusChange={(newStatus) => handleStatusChange(row.id, newStatus)}
                    onView={() => handleViewApplicant(row)}
                    onEdit={() => handleEditApplicant(row)}
                />
            ),
        },
    ];

    return (
        <Card className="p-0">
            <div className="flex flex-col gap-4 border-b border-border px-4 py-3.5 sm:px-6 sm:py-4 xl:flex-row xl:items-center xl:justify-between">
                <Tabs options={tabs} value={activeTab} onChange={handleTabChange} className="w-full xl:w-auto"/>
                <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                    <SearchInput 
                        placeholder="Search alumni" 
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-full xl:w-[240px]"
                    />
                    <select
                        value={selectedDepartment}
                        onChange={(e) => {
                            setSelectedDepartment(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="flex h-10 w-full sm:w-[180px] rounded-md border border-border bg-white px-3 py-1.5 text-body-2 text-gray-10 focus:outline-none cursor-pointer overflow-x-auto whitespace-nowrap no-scrollbar"
                    >
                        <option value="all">All Spaces</option>
                        {departments.map((dept) => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                    <select
                        value={selectedBatch}
                        onChange={(e) => {
                            setSelectedBatch(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="flex h-10 w-full sm:w-[130px] rounded-md border border-border bg-white px-3 py-1.5 text-body-2 text-gray-10 focus:outline-none cursor-pointer overflow-x-auto whitespace-nowrap no-scrollbar"
                    >
                        <option value="all">All Batches</option>
                        {batches.map((batch) => (
                            <option key={batch} value={batch}>{batch}</option>
                        ))}
                    </select>
                </div>
            </div>

            {selectedIds.length > 0 && (
                <div className="flex items-center justify-between bg-primary-blue/5 border-b border-primary-blue/20 px-6 py-3 animate-in slide-in-from-top-2 duration-200">
                    <div className="flex items-center gap-2 text-body-2 text-primary-blue font-semibold">
                        <span>{selectedIds.length} selected</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button 
                            variant="secondary" 
                            onClick={handleBulkApprove}
                            className="flex items-center gap-1.5 text-body-3 text-accent-green hover:bg-accent-green/5 border-accent-green/20 py-1.5 px-3 cursor-pointer"
                        >
                            <Check className="size-3.5" />
                            Approve
                        </Button>
                        <Button 
                            variant="secondary" 
                            onClick={handleBulkReject}
                            className="flex items-center gap-1.5 text-body-3 text-accent-orange hover:bg-accent-orange/5 border-accent-orange/20 py-1.5 px-3 cursor-pointer"
                        >
                            <X className="size-3.5" />
                            Reject
                        </Button>
                        <Button 
                            variant="secondary" 
                            onClick={handleBulkDelete}
                            className="flex items-center gap-1.5 text-body-3 text-accent-red hover:bg-accent-red/5 border-accent-red/20 py-1.5 px-3 cursor-pointer"
                        >
                            <Trash2 className="size-3.5" />
                            Delete
                        </Button>
                    </div>
                </div>
            )}

            <div className="overflow-x-auto px-4 sm:px-6 h-screen">
                <DataTable columns={columns} rows={paginatedApplicants} rowKey={(row) => row.id} minWidth="md" theadRowClassName="border-b border-border"/>
            </div>

            <div className="border-t border-border px-4 py-3.5 sm:px-6 sm:py-4">
                <Pagination showing={paginatedApplicants.length} total={filteredApplicants.length} entityLabel="Applicants" currentPage={activePage} totalPages={totalPages || 1} onPageChange={setCurrentPage}/>
            </div>
        </Card>
    );
}
