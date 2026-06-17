import { ClientBoundary } from "@/components/ui/client-boundary";
import { getAcademicsStats, getAcademicsTabs, getDepartments, getDepartmentsPagination, } from "@/features/academics/api";
import { DepartmentsTable } from "@/features/academics/components/departments-table";
export async function AcademicsPage() {
    const [stats, tabs, departments, pagination] = await Promise.all([
        getAcademicsStats(),
        getAcademicsTabs(),
        getDepartments(),
        getDepartmentsPagination(),
    ]);
    return (<ClientBoundary>
        <DepartmentsTable departments={departments} tabs={tabs} pagination={pagination} stats={stats}/>
      </ClientBoundary>);
}
