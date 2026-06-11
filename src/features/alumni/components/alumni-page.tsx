import { ClientBoundary } from "@/components/ui/client-boundary";
import {
  getAlumniStats,
  getApplicantTabs,
  getApplicants,
  getApplicantsPagination,
} from "@/features/alumni/api";
import { AlumniHeader } from "@/features/alumni/components/alumni-header";
import { AlumniStatCardsRow } from "@/features/alumni/components/alumni-stat-cards-row";
import { ApplicantsTable } from "@/features/alumni/components/applicants-table";

export async function AlumniPage() {
  const [stats, applicants, tabs, pagination] = await Promise.all([
    getAlumniStats(),
    getApplicants(),
    getApplicantTabs(),
    getApplicantsPagination(),
  ]);

  return (
    <div className="flex flex-col gap-6 pb-6">
      <AlumniHeader />
      <div className="flex flex-col gap-5 px-6">
        <AlumniStatCardsRow stats={stats} />
        <ClientBoundary>
          <ApplicantsTable
            applicants={applicants}
            tabs={tabs}
            pagination={pagination}
          />
        </ClientBoundary>
      </div>
    </div>
  );
}
