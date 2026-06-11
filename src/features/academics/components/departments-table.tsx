"use client";

import { useMemo } from "react";
import { Filter, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { SearchInput } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { Tabs } from "@/components/ui/tabs";
import {
  isParamValue,
  useUrlPageParam,
  useUrlParam,
} from "@/hooks/use-url-param";
import {
  departmentStatusLabels,
  type AcademicsTab,
  type AcademicsTabOption,
  type DepartmentRecord,
  type DepartmentsPagination,
} from "@/features/academics/types";

interface DepartmentsTableProps {
  departments: DepartmentRecord[];
  tabs: AcademicsTabOption[];
  pagination: DepartmentsPagination;
}

const departmentColumns: DataTableColumn<DepartmentRecord>[] = [
  { key: "name", label: "Department Name", cell: (row) => row.name },
  {
    key: "headOfDepartment",
    label: "Head Of Department",
    cell: (row) => row.headOfDepartment,
  },
  { key: "code", label: "Department Code", cell: (row) => row.code },
  { key: "alumni", label: "Alumni", cell: (row) => row.alumni },
  {
    key: "activeStudents",
    label: "Active Students",
    cell: (row) => row.activeStudents,
  },
  {
    key: "status",
    label: "Status",
    cell: (row) => (
      <Badge variant={row.status} appearance="pill">
        {departmentStatusLabels[row.status]}
      </Badge>
    ),
  },
  {
    key: "action",
    label: "Action",
    cell: (row) => (
      <button
        type="button"
        className="flex size-7 items-center justify-center rounded-md border border-border bg-white text-gray-5 hover:text-gray-10"
        aria-label={`Actions for ${row.name}`}
      >
        <MoreHorizontal className="size-icon-md" />
      </button>
    ),
  },
];

export function DepartmentsTable({
  departments,
  tabs,
  pagination,
}: DepartmentsTableProps) {
  const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "departments");
  const [search, setSearch] = useUrlParam("q", "");
  const [currentPage, setCurrentPage] = useUrlPageParam("page", 1);

  const tabValues = tabs.map((tab) => tab.value);
  const activeTab: AcademicsTab = isParamValue(activeTabRaw, tabValues)
    ? activeTabRaw
    : "departments";

  const filteredDepartments = useMemo(() => {
    const query = search.trim().toLowerCase();
    return departments.filter((department) => {
      if (activeTab !== "departments") {
        return false;
      }
      if (query.length === 0) {
        return true;
      }
      return (
        department.name.toLowerCase().includes(query) ||
        department.code.toLowerCase().includes(query) ||
        department.headOfDepartment.toLowerCase().includes(query)
      );
    });
  }, [activeTab, departments, search]);

  const totalPages = Math.ceil(pagination.total / pagination.pageSize);

  return (
    <Card className="overflow-hidden p-0 pb-4">
      <div className="flex flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          variant="primary"
          options={tabs}
          value={activeTab}
          onChange={setActiveTabRaw}
        />
        <div className="flex items-center gap-4">
          <SearchInput
            placeholder="Search departments..."
            className="w-full sm:w-[400px]"
            aria-label="Search departments"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Button variant="secondary" className="shrink-0">
            <Filter className="size-icon-md" strokeWidth={1.5} />
            Filter
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto px-6 pb-6">
        <DataTable
          columns={departmentColumns}
          rows={filteredDepartments}
          rowKey={(row) => row.id}
          minWidth="lg"
          headerVariant="surface"
          bordered
        />
      </div>

      <div className="px-6">
        <Pagination
          showing={pagination.pageSize}
          total={pagination.total}
          entityLabel="Departments"
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </Card>
  );
}
