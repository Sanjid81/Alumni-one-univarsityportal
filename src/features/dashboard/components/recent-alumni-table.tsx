import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { SplitButton } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { SearchInput } from "@/components/ui/input";
import type { AlumniRecord } from "@/features/dashboard/types";
import { alumniStatusLabels } from "@/features/dashboard/types";

function StatusCell({ status }: { status: AlumniRecord["status"] }) {
  if (status === "pending" || status === "active") {
    return (
      <Badge variant={status}>
        {alumniStatusLabels[status]}
      </Badge>
    );
  }

  return <Badge variant="pending">Rejected</Badge>;
}

const alumniColumns: DataTableColumn<AlumniRecord>[] = [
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
  { key: "batch", label: "Batch", cell: (row) => row.batch },
  {
    key: "status",
    label: "Status",
    cell: (row) => <StatusCell status={row.status} />,
  },
  {
    key: "action",
    label: "Action",
    cell: (row) => (
      <button
        type="button"
        className="text-gray-5 hover:text-gray-10"
        aria-label={`Actions for ${row.name}`}
      >
        <MoreHorizontal className="size-icon-md" />
      </button>
    ),
  },
];

interface RecentAlumniTableProps {
  alumni: AlumniRecord[];
}

export function RecentAlumniTable({ alumni }: RecentAlumniTableProps) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="flex flex-col gap-4 p-6 lg:flex-row lg:items-center lg:justify-between">
        <CardHeader
          title="Recent Alumni"
          titleHref="/alumni-directory"
          description="Latest alumni activity across departments"
          className="flex-1"
        />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <SearchInput
            placeholder="Search alumni"
            className="w-full sm:w-[400px]"
            aria-label="Search alumni"
          />
          <SplitButton label="Add Alumni" />
        </div>
      </div>

      <div className="overflow-x-auto px-6 pb-6">
        <DataTable
          columns={alumniColumns}
          rows={alumni}
          rowKey={(row) => row.id}
          minWidth="md"
          theadRowClassName="border-b border-border"
        />
      </div>
    </Card>
  );
}
