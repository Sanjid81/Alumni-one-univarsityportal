import {
  getActivityChartData,
  getActivityPeriodOptions,
  getDashboardStats,
  getDepartmentDistribution,
  getRecentAlumni,
  getStatusBannerItems,
} from "@/features/dashboard/api";
import { ActivityChart } from "@/features/dashboard/components/activity-chart";
import { DepartmentChart } from "@/features/dashboard/components/department-chart";
import { RecentAlumniTable } from "@/features/dashboard/components/recent-alumni-table";
import { StatCardsRow } from "@/features/dashboard/components/stat-cards-row";
import { StatusBanner } from "@/features/dashboard/components/status-banner";

export async function DashboardPage() {
  const [
    stats,
    statusBannerItems,
    activityChartData,
    activityPeriodOptions,
    departmentDistribution,
    recentAlumni,
  ] = await Promise.all([
    getDashboardStats(),
    getStatusBannerItems(),
    getActivityChartData(),
    getActivityPeriodOptions(),
    getDepartmentDistribution(),
    getRecentAlumni(),
  ]);

  return (
    <div className="flex flex-col gap-2 p-6">
      <header className="flex flex-col gap-2.5">
        <h1 className="text-title-1 text-gray-10">Welcome Back, Sabbir Hosen</h1>
        <p className="text-body-1 text-gray-5">
          Here&apos;s what happening across North South University today.
        </p>
      </header>

      <div className="flex flex-col gap-5">
        <StatCardsRow stats={stats} />
        <StatusBanner items={statusBannerItems} />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[911fr_645fr]">
        <ActivityChart
          chartData={activityChartData}
          periodOptions={activityPeriodOptions}
        />
        <DepartmentChart departments={departmentDistribution} />
      </div>

      <RecentAlumniTable alumni={recentAlumni} />
    </div>
  );
}
