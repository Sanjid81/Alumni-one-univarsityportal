import { ClientBoundary } from "@/components/ui/client-boundary";
import {
  getAcademicsStats,
  getAcademicsTabs,
  getDepartments,
  getDepartmentsPagination,
} from "@/features/academics/api";
import { AcademicsHeader } from "@/features/academics/components/academics-header";
import { AcademicsStatCardsRow } from "@/features/academics/components/academics-stat-cards-row";
import { DepartmentsTable } from "@/features/academics/components/departments-table";

export async function AcademicsPage() {
  const [stats, tabs, departments, pagination] = await Promise.all([
    getAcademicsStats(),
    getAcademicsTabs(),
    getDepartments(),
    getDepartmentsPagination(),
  ]);

  return (
    <div className="flex flex-col gap-5 pb-6">
      <AcademicsHeader />
      <div className="flex flex-col gap-5 px-6">
        <AcademicsStatCardsRow stats={stats} />
        <ClientBoundary>
          <DepartmentsTable
            departments={departments}
            tabs={tabs}
            pagination={pagination}
          />
        </ClientBoundary>
      </div>
    </div>
  );
}
