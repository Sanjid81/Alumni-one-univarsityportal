"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/stat-card";
import { 
    Download, 
    Plus, 
    Search, 
    Filter, 
    MoreHorizontal, 
    Pencil, 
    Trash2, 
    Clock, 
    CheckCircle, 
    XCircle,
    ArrowUpRight,
    ArrowDownRight,
    TrendingUp
} from "lucide-react";
import Swal from "sweetalert2";
import { cn } from "@/lib/cn";
import { CareersStatCardsRow } from "@/features/careers-hub/components/careers-stat-cards-row";
import { careersStats } from "@/data/careers";

export default function FinancialsPage() {
    // -------------------------------------------------------------
    // State for Transactions History (Monthly Overview)
    // -------------------------------------------------------------
    const [historyList, setHistoryList] = useState([
        { uid: "hist-1", id: "TXN-2025-1048", month: "Jan 2025", revenue: 420000, expenses: 180000, status: "Pending" },
        { uid: "hist-2", id: "TXN-2025-1047", month: "Feb 2025", revenue: 510000, expenses: 210000, status: "Pending" },
        { uid: "hist-3", id: "TXN-2025-1046", month: "Apr 2025", revenue: 680000, expenses: 275000, status: "Pending" },
        { uid: "hist-4", id: "TXN-2025-1045", month: "May 2025", revenue: 590000, expenses: 275000, status: "Pending" },
        { uid: "hist-5", id: "TXN-2025-1044", month: "Jun 2025", revenue: 820000, expenses: 360000, status: "Complete" },
    ]);
    const [historySearch, setHistorySearch] = useState("");
    const [historyStatusFilter, setHistoryStatusFilter] = useState("all");
    const [isHistoryFilterOpen, setIsHistoryFilterOpen] = useState(false);
    const historyFilterRef = useRef(null);

    // -------------------------------------------------------------
    // State for Recent Transactions (Individual Contributors)
    // -------------------------------------------------------------
    const [recentList, setRecentList] = useState([
        { uid: "rec-1", id: "TXN-2025-1048", contributor: "Moinul Hasan", category: "Alumni Donation", department: "CSE", amount: 25000, date: "Jun 12, 2025", status: "Completed" },
        { uid: "rec-2", id: "TXN-2025-1044", contributor: "Taslima Akter", category: "Sponsorship", department: "BBA", amount: 150000, date: "Jun 10, 2025", status: "Completed" },
        { uid: "rec-3", id: "TXN-2025-1043", contributor: "Anika Rahman", category: "Student Aid", department: "CSE", amount: 25000, date: "Jun 12, 2025", status: "Completed" },
        { uid: "rec-4", id: "TXN-2025-1044", contributor: "Sabbir Hosen", category: "Alumni Donation", department: "CSE", amount: 25000, date: "Jun 12, 2025", status: "Pending" },
        { uid: "rec-5", id: "TXN-2025-1043", contributor: "Fahim Chowdhury", category: "Event Funding", department: "BBA", amount: 75000, date: "Jun 10, 2025", status: "Completed" },
    ]);
    const [recentSearch, setRecentSearch] = useState("");
    const [recentStatusFilter, setRecentStatusFilter] = useState("all");
    const [isRecentFilterOpen, setIsRecentFilterOpen] = useState(false);
    const recentFilterRef = useRef(null);

    // -------------------------------------------------------------
    // Action Dropdowns Control
    // -------------------------------------------------------------
    const [activeDropdown, setActiveDropdown] = useState(null); // format: "history-{id}" or "recent-{id}"
    const dropdownRef = useRef(null);

    // Close dropdowns & filters when clicking outside
    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setActiveDropdown(null);
            }
            if (historyFilterRef.current && !historyFilterRef.current.contains(e.target)) {
                setIsHistoryFilterOpen(false);
            }
            if (recentFilterRef.current && !recentFilterRef.current.contains(e.target)) {
                setIsRecentFilterOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    // -------------------------------------------------------------
    // Search / Filter Calculations
    // -------------------------------------------------------------
    const filteredHistory = useMemo(() => {
        return historyList.filter(item => {
            const query = historySearch.toLowerCase();
            const matchesSearch = item.id.toLowerCase().includes(query) || item.month.toLowerCase().includes(query);
            const matchesFilter = historyStatusFilter === "all" || item.status.toLowerCase() === historyStatusFilter.toLowerCase();
            return matchesSearch && matchesFilter;
        });
    }, [historyList, historySearch, historyStatusFilter]);

    const filteredRecent = useMemo(() => {
        return recentList.filter(item => {
            const query = recentSearch.toLowerCase();
            const matchesSearch = 
                item.id.toLowerCase().includes(query) || 
                item.contributor.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query) ||
                item.department.toLowerCase().includes(query);
            const matchesFilter = recentStatusFilter === "all" || item.status.toLowerCase() === recentStatusFilter.toLowerCase();
            return matchesSearch && matchesFilter;
        });
    }, [recentList, recentSearch, recentStatusFilter]);

    // -------------------------------------------------------------
    // Summary Cards Stat Totals
    // -------------------------------------------------------------
    const totalRevenueSum = useMemo(() => {
        return historyList.reduce((acc, curr) => acc + curr.revenue, 0);
    }, [historyList]);

    const totalExpensesSum = useMemo(() => {
        return historyList.reduce((acc, curr) => acc + curr.expenses, 0);
    }, [historyList]);

    const pendingValue = useMemo(() => {
        const pendingCount = recentList.filter(item => item.status === "Pending").length;
        const pendingPercentage = recentList.length > 0 ? (pendingCount / recentList.length) * 100 : 0;
        return `${pendingPercentage.toFixed(1)}%`;
    }, [recentList]);

    // -------------------------------------------------------------
    // Handlers: Edit, Delete, Status Transitions
    // -------------------------------------------------------------
    const handleSetStatus = (table, id, newStatus) => {
        setActiveDropdown(null);
        if (table === "history") {
            setHistoryList(prev => prev.map(item => item.uid === id ? { ...item, status: newStatus } : item));
        } else {
            setRecentList(prev => prev.map(item => item.uid === id ? { ...item, status: newStatus } : item));
        }
        Swal.fire({
            title: "Status Updated",
            text: `Transaction status updated to ${newStatus} successfully.`,
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        });
    };

    const handleDelete = (table, id) => {
        setActiveDropdown(null);
        Swal.fire({
            title: "Are you sure?",
            text: `Do you want to delete this ${table === "history" ? "monthly record" : "contributor transaction"}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#717485",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                if (table === "history") {
                    setHistoryList(prev => prev.filter(item => item.uid !== id));
                } else {
                    setRecentList(prev => prev.filter(item => item.uid !== id));
                }
                Swal.fire({
                    title: "Deleted!",
                    text: "Record has been removed successfully.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleEdit = (table, item) => {
        setActiveDropdown(null);
        if (table === "history") {
            Swal.fire({
                title: "Edit Monthly Record",
                html: `
                    <div class="text-left flex flex-col gap-3">
                        <div>
                            <label class="text-body-2 font-semibold text-gray-7">Month</label>
                            <input id="edit-month" class="w-full mt-1 border rounded px-3 py-2 text-body-1" value="${item.month}">
                        </div>
                        <div>
                            <label class="text-body-2 font-semibold text-gray-7">Revenue (৳)</label>
                            <input id="edit-revenue" type="number" class="w-full mt-1 border rounded px-3 py-2 text-body-1" value="${item.revenue}">
                        </div>
                        <div>
                            <label class="text-body-2 font-semibold text-gray-7">Expenses (৳)</label>
                            <input id="edit-expenses" type="number" class="w-full mt-1 border rounded px-3 py-2 text-body-1" value="${item.expenses}">
                        </div>
                    </div>
                `,
                showCancelButton: true,
                confirmButtonText: "Save",
                confirmButtonColor: "#4b5af5",
                preConfirm: () => {
                    const month = document.getElementById("edit-month").value;
                    const revenue = parseInt(document.getElementById("edit-revenue").value) || 0;
                    const expenses = parseInt(document.getElementById("edit-expenses").value) || 0;
                    if (!month) {
                        Swal.showValidationMessage("Month is required");
                        return false;
                    }
                    return { month, revenue, expenses };
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    setHistoryList(prev => prev.map(i => i.uid === item.uid ? { ...i, ...result.value } : i));
                    Swal.fire({
                        title: "Updated",
                        text: "Monthly record updated successfully.",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            });
        } else {
            Swal.fire({
                title: "Edit Contributor Transaction",
                html: `
                    <div class="text-left flex flex-col gap-3">
                        <div>
                            <label class="text-body-2 font-semibold text-gray-7">Contributor Name</label>
                            <input id="edit-contrib" class="w-full mt-1 border rounded px-3 py-2 text-body-1" value="${item.contributor}">
                        </div>
                        <div>
                            <label class="text-body-2 font-semibold text-gray-7">Category</label>
                            <input id="edit-category" class="w-full mt-1 border rounded px-3 py-2 text-body-1" value="${item.category}">
                        </div>
                        <div>
                            <label class="text-body-2 font-semibold text-gray-7">Department</label>
                            <input id="edit-dept" class="w-full mt-1 border rounded px-3 py-2 text-body-1" value="${item.department}">
                        </div>
                        <div>
                            <label class="text-body-2 font-semibold text-gray-7">Amount (৳)</label>
                            <input id="edit-amount" type="number" class="w-full mt-1 border rounded px-3 py-2 text-body-1" value="${item.amount}">
                        </div>
                    </div>
                `,
                showCancelButton: true,
                confirmButtonText: "Save",
                confirmButtonColor: "#4b5af5",
                preConfirm: () => {
                    const contributor = document.getElementById("edit-contrib").value;
                    const category = document.getElementById("edit-category").value;
                    const department = document.getElementById("edit-dept").value;
                    const amount = parseInt(document.getElementById("edit-amount").value) || 0;
                    if (!contributor) {
                        Swal.showValidationMessage("Contributor name is required");
                        return false;
                    }
                    return { contributor, category, department, amount };
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    setRecentList(prev => prev.map(i => i.uid === item.uid ? { ...i, ...result.value } : i));
                    Swal.fire({
                        title: "Updated",
                        text: "Contributor transaction updated successfully.",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            });
        }
    };

    // -------------------------------------------------------------
    // Add New Entry Modal Trigger
    // -------------------------------------------------------------
    const handleNewEntry = () => {
        Swal.fire({
            title: "New Contributor Entry",
            html: `
                <div class="text-left flex flex-col gap-3">
                    <div>
                        <label class="text-body-2 font-semibold text-gray-7">Contributor Name</label>
                        <input id="new-contrib" class="w-full mt-1 border rounded px-3 py-2 text-body-1" placeholder="e.g. Asfak Khan">
                    </div>
                    <div>
                        <label class="text-body-2 font-semibold text-gray-7">Category</label>
                        <select id="new-category" class="w-full mt-1 border rounded px-3 py-2 text-body-1">
                            <option value="Alumni Donation">Alumni Donation</option>
                            <option value="Sponsorship">Sponsorship</option>
                            <option value="Student Aid">Student Aid</option>
                            <option value="Event Funding">Event Funding</option>
                        </select>
                    </div>
                    <div>
                        <label class="text-body-2 font-semibold text-gray-7">Department</label>
                        <input id="new-dept" class="w-full mt-1 border rounded px-3 py-2 text-body-1" placeholder="e.g. CSE">
                    </div>
                    <div>
                        <label class="text-body-2 font-semibold text-gray-7">Amount (৳)</label>
                        <input id="new-amount" type="number" class="w-full mt-1 border rounded px-3 py-2 text-body-1" placeholder="e.g. 5000">
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: "Add Transaction",
            confirmButtonColor: "#4b5af5",
            preConfirm: () => {
                const contributor = document.getElementById("new-contrib").value;
                const category = document.getElementById("new-category").value;
                const department = document.getElementById("new-dept").value || "N/A";
                const amount = parseInt(document.getElementById("new-amount").value) || 0;
                if (!contributor) {
                    Swal.showValidationMessage("Contributor name is required");
                    return false;
                }
                return { contributor, category, department, amount };
            }
        }).then((res) => {
            if (res.isConfirmed) {
                const newId = `TXN-2025-${Math.floor(1000 + Math.random() * 9000)}`;
                const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                setRecentList(prev => [
                    { uid: `rec-${Math.random().toString(36).substr(2, 9)}`, id: newId, ...res.value, date: today, status: "Pending" },
                    ...prev
                ]);
                Swal.fire({
                    title: "Created",
                    text: "New contributor transaction added successfully.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleExportLedger = () => {
        console.log("handleExportLedger called");
        Swal.fire({
            title: "Export Ledger",
            text: "Exporting all ledger transaction items to Excel format...",
            icon: "info",
            timer: 1500,
            showConfirmButton: false
        });
    };

    return (
        <div className="flex flex-col gap-5 pb-6">
            <div className="px-6 pt-8">
                <Breadcrumbs items={[
                    { label: "Dashboard", href: "/" },
                    { label: "Overview" },
                ]}/>
            </div>

            <div className="px-6 flex flex-col gap-6">
                {/* Header section matching exact copy */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-title-1 text-gray-10">Financial Overview</h1>
                        <p className="text-body-1 text-gray-5">
                            Track donations, scholarship funds, and institutional giving trends.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="secondary" className="shrink-0 border bg-white cursor-pointer" onClick={handleExportLedger}>
                            <Download className="size-icon-md" strokeWidth={1.5}/>
                            Export Ledger
                        </Button>
                        <Button className="shrink-0 bg-gray-10 text-white hover:bg-gray-10/95 cursor-pointer flex items-center gap-1.5" onClick={handleNewEntry}>
                            <Plus className="size-4" strokeWidth={2}/>
                            New Entry
                        </Button>
                    </div>
                </div>

                <CareersStatCardsRow stats={careersStats.map(s => ({ ...s, href: "/financials" }))}/>

                

                {/* Table 1: Transactions History (Monthly Overview) */}
                <Card className="p-3 flex flex-col gap-4 bg-white">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-col gap-1">
                            <h2 className="text-card-title-1 text-gray-10">Transactions History</h2>
                            <p className="text-body-3 text-gray-5">Latest donations and fund transfers</p>
                        </div>
                        
                        <div className="flex items-center gap-2.5">
                            <div className="relative w-full sm:w-[260px] flex items-center">
                                <Search className="size-4 text-gray-5 absolute left-3 pointer-events-none" />
                                <input 
                                    type="text" 
                                    placeholder="Search donor or Transaction ID" 
                                    value={historySearch}
                                    onChange={(e) => setHistorySearch(e.target.value)}
                                    className="h-9 w-full rounded-md border border-border bg-white pl-9 pr-4 text-[13px] text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                                />
                            </div>

                            <div ref={historyFilterRef} className="relative">
                                <Button 
                                    variant="secondary" 
                                    onClick={() => setIsHistoryFilterOpen(!isHistoryFilterOpen)}
                                    className="flex items-center gap-2 cursor-pointer border bg-white h-9 py-1 px-3.5"
                                >
                                    <Filter className="size-3.5" strokeWidth={1.5}/>
                                    {historyStatusFilter === "all" ? "Filter" : `Filter: ${historyStatusFilter}`}
                                </Button>
                                {isHistoryFilterOpen && (
                                    <div className="absolute right-0 top-full z-20 mt-1 min-w-[150px] rounded-md border border-border bg-white p-1.5 shadow-menu text-body-3 text-gray-7">
                                        {["all", "Pending", "Complete"].map((status) => (
                                            <button 
                                                key={status}
                                                type="button"
                                                onClick={() => {
                                                    setHistoryStatusFilter(status);
                                                    setIsHistoryFilterOpen(false);
                                                }}
                                                className={cn(
                                                    "flex w-full items-center px-3 py-1.5 text-left rounded-sm transition-colors cursor-pointer text-[13px]",
                                                    historyStatusFilter === status ? "bg-accent-blue/10 text-accent-blue font-medium" : "hover:bg-neutral-grey hover:text-gray-10"
                                                )}
                                            >
                                                {status === "all" ? "All Statuses" : status}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto border border-border rounded-lg">
                        <table className="w-full text-left text-body-3 border-collapse whitespace-nowrap">
                            <thead>
                                <tr className="bg-surface border-b border-border text-gray-5 text-[11px] font-bold uppercase tracking-wider">
                                    <th className="px-4 py-3">Transaction ID</th>
                                    <th className="px-4 py-3">Month</th>
                                    <th className="px-4 py-3">Revenue</th>
                                    <th className="px-4 py-3">Expenses</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border text-[13px]">
                                {filteredHistory.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-12 text-center text-gray-5 font-medium">No monthly records match your query.</td>
                                    </tr>
                                ) : (
                                    filteredHistory.map((item) => (
                                        <tr key={item.uid} className="hover:bg-surface/50 border-b border-border transition-colors">
                                            <td className="px-4 py-3.5 font-semibold text-gray-10">{item.id}</td>
                                            <td className="px-4 py-3.5 text-gray-7">{item.month}</td>
                                            <td className="px-4 py-3.5 text-gray-10 font-medium">৳ {item.revenue.toLocaleString()}</td>
                                            <td className="px-4 py-3.5 text-gray-5">৳ {item.expenses.toLocaleString()}</td>
                                            <td className="px-4 py-3.5">
                                                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-10">
                                                    <span className={cn(
                                                        "size-2 rounded-full",
                                                        item.status === "Complete" ? "bg-emerald-500" : item.status === "Pending" ? "bg-amber-500" : "bg-red-500"
                                                    )} />
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 text-right relative">
                                                <button 
                                                    type="button" 
                                                    onClick={() => setActiveDropdown(activeDropdown === item.uid ? null : item.uid)}
                                                    className="p-1 hover:bg-surface rounded text-gray-5 hover:text-gray-10 cursor-pointer"
                                                >
                                                    <MoreHorizontal className="size-4" />
                                                </button>

                                                {activeDropdown === item.uid && (
                                                    <div ref={dropdownRef} className="absolute right-4 top-full z-20 mt-1 min-w-[140px] rounded-md border border-border bg-white p-1.5 shadow-menu text-body-3 text-left">
                                                        <button 
                                                            type="button" 
                                                            onClick={() => handleEdit("history", item)}
                                                            className="flex w-full items-center gap-2 px-2.5 py-1.5 text-gray-7 hover:bg-neutral-grey rounded-sm cursor-pointer"
                                                        >
                                                            <Pencil className="size-3.5" />
                                                            Edit
                                                        </button>
                                                        <button 
                                                            type="button" 
                                                            onClick={() => handleDelete("history", item.uid)}
                                                            className="flex w-full items-center gap-2 px-2.5 py-1.5 text-red-600 hover:bg-red-50/50 rounded-sm cursor-pointer"
                                                        >
                                                            <Trash2 className="size-3.5" />
                                                            Delete
                                                        </button>
                                                        <div className="border-t border-border/80 my-1 pt-1">
                                                            <button 
                                                                type="button" 
                                                                onClick={() => handleSetStatus("history", item.uid, "Pending")}
                                                                className="flex w-full items-center gap-2 px-2.5 py-1.5 text-amber-600 hover:bg-amber-50/30 rounded-sm cursor-pointer text-[12px]"
                                                            >
                                                                Set Pending
                                                            </button>
                                                            <button 
                                                                type="button" 
                                                                onClick={() => handleSetStatus("history", item.uid, "Complete")}
                                                                className="flex w-full items-center gap-2 px-2.5 py-1.5 text-emerald-600 hover:bg-emerald-50/30 rounded-sm cursor-pointer text-[12px]"
                                                            >
                                                                Set Complete
                                                            </button>
                                                            <button 
                                                                type="button" 
                                                                onClick={() => handleSetStatus("history", item.uid, "Reject")}
                                                                className="flex w-full items-center gap-2 px-2.5 py-1.5 text-red-600 hover:bg-red-50/30 rounded-sm cursor-pointer text-[12px]"
                                                            >
                                                                Set Reject
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Table 2: Recent Transactions (Individual Contributions) */}
                <Card className="p-3 flex flex-col gap-4 bg-white">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-col gap-1">
                            <h2 className="text-card-title-1 text-gray-10">Recent Transactions</h2>
                            <p className="text-body-3 text-gray-5">Latest donations and fund transfers</p>
                        </div>
                        
                        <div className="flex items-center gap-2.5">
                            <div className="relative w-full sm:w-[260px] flex items-center">
                                <Search className="size-4 text-gray-5 absolute left-3 pointer-events-none" />
                                <input 
                                    type="text" 
                                    placeholder="Search donor or Transaction ID" 
                                    value={recentSearch}
                                    onChange={(e) => setRecentSearch(e.target.value)}
                                    className="h-9 w-full rounded-md border border-border bg-white pl-9 pr-4 text-[13px] text-gray-10 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                                />
                            </div>

                            <div ref={recentFilterRef} className="relative">
                                <Button 
                                    variant="secondary" 
                                    onClick={() => setIsRecentFilterOpen(!isRecentFilterOpen)}
                                    className="flex items-center gap-2 cursor-pointer border bg-white h-9 py-1 px-3.5"
                                >
                                    <Filter className="size-3.5" strokeWidth={1.5}/>
                                    {recentStatusFilter === "all" ? "Filter" : `Filter: ${recentStatusFilter}`}
                                </Button>
                                {isRecentFilterOpen && (
                                    <div className="absolute right-0 top-full z-20 mt-1 min-w-[150px] rounded-md border border-border bg-white p-1.5 shadow-menu text-body-3 text-gray-7">
                                        {["all", "Pending", "Completed", "Rejected"].map((status) => (
                                            <button 
                                                key={status}
                                                type="button"
                                                onClick={() => {
                                                    setRecentStatusFilter(status);
                                                    setIsRecentFilterOpen(false);
                                                }}
                                                className={cn(
                                                    "flex w-full items-center px-3 py-1.5 text-left rounded-sm transition-colors cursor-pointer text-[13px]",
                                                    recentStatusFilter === status ? "bg-accent-blue/10 text-accent-blue font-medium" : "hover:bg-neutral-grey hover:text-gray-10"
                                                )}
                                            >
                                                {status === "all" ? "All Statuses" : status}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto border border-border rounded-lg">
                        <table className="w-full text-left text-body-3 border-collapse whitespace-nowrap">
                            <thead>
                                <tr className="bg-surface border-b border-border text-gray-5 text-[11px] font-bold uppercase tracking-wider">
                                    <th className="px-4 py-3">Transaction ID</th>
                                    <th className="px-4 py-3">Contributor</th>
                                    <th className="px-4 py-3">Category</th>
                                    <th className="px-4 py-3">Department</th>
                                    <th className="px-4 py-3">Amount</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border text-[13px]">
                                {filteredRecent.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-4 py-12 text-center text-gray-5 font-medium">No contributor transactions match your query.</td>
                                    </tr>
                                ) : (
                                    filteredRecent.map((item) => (
                                        <tr key={item.uid} className="hover:bg-surface/50 border-b border-border transition-colors">
                                            <td className="px-4 py-3.5 font-semibold text-gray-10">{item.id}</td>
                                            <td className="px-4 py-3.5 text-gray-10 font-medium">{item.contributor}</td>
                                            <td className="px-4 py-3.5 text-gray-5">{item.category}</td>
                                            <td className="px-4 py-3.5 text-gray-5">{item.department}</td>
                                            <td className="px-4 py-3.5 text-gray-10 font-medium">৳ {item.amount.toLocaleString()}</td>
                                            <td className="px-4 py-3.5 text-gray-5">{item.date}</td>
                                            <td className="px-4 py-3.5">
                                                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-10">
                                                    <span className={cn(
                                                        "size-2 rounded-full",
                                                        item.status === "Completed" ? "bg-emerald-500" : item.status === "Pending" ? "bg-amber-500" : "bg-red-500"
                                                    )} />
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 text-right relative">
                                                <button 
                                                    type="button" 
                                                    onClick={() => setActiveDropdown(activeDropdown === item.uid ? null : item.uid)}
                                                    className="p-1 hover:bg-surface rounded text-gray-5 hover:text-gray-10 cursor-pointer"
                                                >
                                                    <MoreHorizontal className="size-4" />
                                                </button>

                                                {activeDropdown === item.uid && (
                                                    <div ref={dropdownRef} className="absolute right-4 top-full z-20 mt-1 min-w-[140px] rounded-md border border-border bg-white p-1.5 shadow-menu text-body-3 text-left">
                                                        <button 
                                                            type="button" 
                                                            onClick={() => handleEdit("recent", item)}
                                                            className="flex w-full items-center gap-2 px-2.5 py-1.5 text-gray-7 hover:bg-neutral-grey rounded-sm cursor-pointer"
                                                        >
                                                            <Pencil className="size-3.5" />
                                                            Edit
                                                        </button>
                                                        <button 
                                                            type="button" 
                                                            onClick={() => handleDelete("recent", item.uid)}
                                                            className="flex w-full items-center gap-2 px-2.5 py-1.5 text-red-600 hover:bg-red-50/50 rounded-sm cursor-pointer"
                                                        >
                                                            <Trash2 className="size-3.5" />
                                                            Delete
                                                        </button>
                                                        <div className="border-t border-border/80 my-1 pt-1">
                                                            <button 
                                                                 type="button" 
                                                                 onClick={() => handleSetStatus("recent", item.uid, "Pending")}
                                                                 className="flex w-full items-center gap-2 px-2.5 py-1.5 text-amber-600 hover:bg-amber-50/30 rounded-sm cursor-pointer text-[12px]"
                                                             >
                                                                 Set Pending
                                                             </button>
                                                             <button 
                                                                 type="button" 
                                                                 onClick={() => handleSetStatus("recent", item.uid, "Completed")}
                                                                 className="flex w-full items-center gap-2 px-2.5 py-1.5 text-emerald-600 hover:bg-emerald-50/30 rounded-sm cursor-pointer text-[12px]"
                                                             >
                                                                 Set Completed
                                                             </button>
                                                             <button 
                                                                 type="button" 
                                                                 onClick={() => handleSetStatus("recent", item.uid, "Rejected")}
                                                                 className="flex w-full items-center gap-2 px-2.5 py-1.5 text-red-600 hover:bg-red-50/30 rounded-sm cursor-pointer text-[12px]"
                                                             >
                                                                 Set Rejected
                                                             </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
}
