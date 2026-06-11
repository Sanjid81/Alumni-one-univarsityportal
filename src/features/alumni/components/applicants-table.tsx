"use client";

import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ActionMenu } from "@/components/ui/action-menu";
import { Card } from "@/components/ui/card";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { Pagination } from "@/components/ui/pagination";
import { Tabs } from "@/components/ui/tabs";
import {
  isParamValue,
  useUrlPageParam,
  useUrlParam,
} from "@/hooks/use-url-param";
import {
  applicantStatusLabels,
  type AlumniApplicant,
  type ApplicantStatus,
  type ApplicantTab,
  type ApplicantTabOption,
  type ApplicantsPagination,
} from "@/features/alumni/types";

interface ApplicantsTableProps {
  applicants: AlumniApplicant[];
  tabs: ApplicantTabOption[];
  pagination: ApplicantsPagination;
}

function StatusCell({ status }: { status: ApplicantStatus }) {
  return (
    <Badge variant={status} appearance="pill">
      {applicantStatusLabels[status]}
    </Badge>
  );
}

const applicantColumns: DataTableColumn<AlumniApplicant>[] = [
  { key: "id", label: "ID", cell: (row) => row.id },
  { key: "name", label: "Name", cell: (row) => row.name },
  { key: "phone", label: "Phone Number", cell: (row) => row.phone },
  { key: "email", label: "Email", cell: (row) => row.email },
  { key: "department", label: "Department", cell: (row) => row.department },
  {
    key: "graduationYear",
    label: "Graduation Year",
    cell: (row) => row.graduationYear,
  },
  {
    key: "status",
    label: "Status",
    cell: (row) => <StatusCell status={row.status} />,
  },
  {
    key: "action",
    label: "Action",
    cell: (row) => <ActionMenu label={row.name} />,
  },
];

export function ApplicantsTable({
  applicants,
  tabs,
  pagination,
}: ApplicantsTableProps) {
  const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "pending");
  const [currentPage, setCurrentPage] = useUrlPageParam("page", 1);

  const tabValues = tabs.map((tab) => tab.value);
  const activeTab: ApplicantTab = isParamValue(activeTabRaw, tabValues)
    ? activeTabRaw
    : "pending";

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      if (activeTab === "all") {
        return true;
      }
      return applicant.status === activeTab;
    });
  }, [activeTab, applicants]);

  function handleTabChange(tab: ApplicantTab) {
    setActiveTabRaw(tab);
    setCurrentPage(1);
  }

  const totalPages = Math.ceil(pagination.total / pagination.pageSize);

  return (
    <Card className="p-0">
      <div className="flex flex-col gap-4 border-b border-border px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Tabs options={tabs} value={activeTab} onChange={handleTabChange} />
        <div className="flex items-center gap-4">
          <Button variant="secondary" className="shrink-0 border bg-surface">
            Reject All
          </Button>
          <Button className="shrink-0">Accept All</Button>
        </div>
      </div>

      <div className="overflow-x-auto px-6">
        <DataTable
          columns={applicantColumns}
          rows={filteredApplicants}
          rowKey={(row) => row.id}
          minWidth="md"
          theadRowClassName="border-b border-border"
        />
      </div>

      <div className="border-t border-border px-6 py-4">
        <Pagination
          showing={pagination.pageSize}
          total={pagination.total}
          entityLabel="Applicants"
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </Card>
  );
}
