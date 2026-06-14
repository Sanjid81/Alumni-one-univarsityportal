/**
 * @typedef {object} DepartmentsTableProps
 * @property {DepartmentRecord[]} departments
 * @property {AcademicsTabOption[]} tabs
 * @property {DepartmentsPagination} pagination
 */

"use client";
import { useState, useMemo } from "react";
import { Users, BookOpen, GraduationCap, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Pagination } from "@/components/ui/pagination";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { isParamValue, useUrlPageParam, useUrlParam } from "@/hooks/use-url-param";
import { departmentStatusLabels } from "@/features/academics/types";
import { cn } from "@/lib/cn";

function DepartmentCard({ dept }) {
    const isActive = dept.status === "active";
    return (
        <article className="flex h-full w-full flex-col gap-4 rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md duration-200">
            {/* Logo Row */}
            <div className="h-8 flex items-center shrink-0">
                <img
                    src={dept.emblemSrc || "/images/space-emblem-1.png"}
                    alt={`${dept.name} emblem`}
                    className="h-full w-auto object-contain"
                />
            </div>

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
                <div className="grid grid-cols-3 gap-2">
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
                            <span className="text-[10px] font-semibold text-gray-5">Faculty</span>
                            <span className="text-[13px] font-bold text-gray-10 truncate">{dept.faculty}</span>
                        </div>
                    </div>
                </div>

                {/* Manage button */}
                <button
                    type="button"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-white px-4 py-2.5 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey cursor-pointer shadow-sm"
                >
                    <span className="text-[13px] font-semibold">Manage Department</span>
                    <ChevronRight className="size-4 shrink-0 text-gray-10" strokeWidth={1.5} />
                </button>
            </div>
        </article>
    );
}

export function DepartmentsTable({ departments, tabs, pagination }) {
    const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "departments");
    const [search, setSearch] = useUrlParam("q", "");
    const [currentPage, setCurrentPage] = useUrlPageParam("page", 1);

    const tabValues = tabs.map((tab) => tab.value);
    const activeTab = isParamValue(activeTabRaw, tabValues) ? activeTabRaw : "departments";

    const filteredDepartments = useMemo(() => {
        const query = search.trim().toLowerCase();
        return departments.filter((dept) => {
            if (activeTab !== "departments") return false;
            if (!query) return true;
            return (
                dept.name.toLowerCase().includes(query) ||
                dept.code.toLowerCase().includes(query) ||
                dept.headOfDepartment.toLowerCase().includes(query)
            );
        });
    }, [activeTab, departments, search]);

    const pageSize = pagination.pageSize;
    const totalPages = Math.ceil(filteredDepartments.length / pageSize);
    const activePage = Math.min(currentPage, totalPages || 1);

    const paginatedDepts = useMemo(() => {
        const start = (activePage - 1) * pageSize;
        return filteredDepartments.slice(start, start + pageSize);
    }, [filteredDepartments, activePage, pageSize]);

    return (
        <div className="flex flex-col gap-4">
            <FilterableGridShell
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={(tab) => { setActiveTabRaw(tab); }}
                search={search}
                onSearchChange={setSearch}
                searchPlaceholder="Search departments..."
                contentClassName="grid grid-cols-1 gap-4 p-4 sm:p-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
            >
                {activeTab === "departments" && paginatedDepts.map((dept) => (
                    <DepartmentCard key={dept.id} dept={dept} />
                ))}
                {activeTab !== "departments" && (
                    <div className="col-span-full flex flex-col items-center justify-center gap-2 py-16 text-gray-5">
                        <GraduationCap className="size-10 opacity-30" strokeWidth={1} />
                        <p className="text-body-1">No content available for this tab yet.</p>
                    </div>
                )}
            </FilterableGridShell>

            {activeTab === "departments" && (
                <Pagination
                    showing={paginatedDepts.length}
                    total={filteredDepartments.length}
                    entityLabel="Departments"
                    currentPage={activePage}
                    totalPages={totalPages || 1}
                    onPageChange={setCurrentPage}
                />
            )}
        </div>
    );
}
