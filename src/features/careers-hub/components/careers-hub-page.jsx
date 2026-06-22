import { ClientBoundary } from "@/components/ui/client-boundary";
import { getCareersStats, getJobTabs, getJobs, } from "@/features/careers-hub/api";
import { CareersHubHeader } from "@/features/careers-hub/components/careers-hub-header";
import { CareersStatCardsRow } from "@/features/careers-hub/components/careers-stat-cards-row";
import { JobsGrid } from "@/features/careers-hub/components/jobs-grid";
export async function CareersHubPage() {
    const [stats, tabs, jobs] = await Promise.all([
        getCareersStats(),
        getJobTabs(),
        getJobs(),
    ]);
    return (<div className="flex flex-col gap-6 pb-6">
      <CareersHubHeader />
      <div className="flex flex-col gap-5 px-6">
        {/* <CareersStatCardsRow stats={stats}/> */}
        <ClientBoundary>
          <JobsGrid tabs={tabs} jobs={jobs}/>
        </ClientBoundary>
      </div>
    </div>);
}
