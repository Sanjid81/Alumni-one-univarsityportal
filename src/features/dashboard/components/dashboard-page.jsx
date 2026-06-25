import {
  getActivityChartData,
  getActivityPeriodOptions,
  getDashboardStats,
  getDepartmentDistribution,
  getRecentAlumni,
  getStatusBannerItems,
} from "@/features/dashboard/api";
import { getDefaultSettingsForm } from "@/features/settings/api";
import { ActivityChart } from "@/features/dashboard/components/activity-chart";
import { DepartmentChart } from "@/features/dashboard/components/department-chart";
import { RecentAlumniTable } from "@/features/dashboard/components/recent-alumni-table";
import { RecentSpacesTable } from "@/features/dashboard/components/recent-spaces-table";
import { StatCardsRow } from "@/features/dashboard/components/stat-cards-row";
import { StatusBanner } from "@/features/dashboard/components/status-banner";
import { SidebarToggle } from "@/components/layout/sidebar-toggle";

export async function DashboardPage() {
  const [
    stats,
    statusBannerItems,
    activityChartData,
    activityPeriodOptions,
    departmentDistribution,
    recentAlumni,
    settings,
  ] = await Promise.all([
    getDashboardStats(),
    getStatusBannerItems(),
    getActivityChartData(),
    getActivityPeriodOptions(),
    getDepartmentDistribution(),
    getRecentAlumni(),
    getDefaultSettingsForm(),
  ]);
  const adminName = settings?.officialSenderName || "Sabbir Hosen";
  const universityName =
    settings?.institutionalName || "North South University";

  return (
    <div className="flex flex-col gap-2 px-2 py-6 sm:p-6">
      <header className="flex flex-col gap-2.5 pb-6">
        <div className="flex items-start">
          <SidebarToggle />

          <div className="flex flex-col gap-[8px]">
            <h1 className="text-title-1 text-gray-10">
              Welcome Back, {adminName}
            </h1>
            <p className="text-body-1 text-gray-5">
              Here&apos;s what happening across {universityName} today.
            </p>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-5">
        <StatCardsRow stats={stats} />
        <StatusBanner items={statusBannerItems} />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[minmax(0,_911fr)_minmax(0,_645fr)]">
        <ActivityChart
          chartData={activityChartData}
          periodOptions={activityPeriodOptions}
        />
        <DepartmentChart departments={departmentDistribution} />
      </div>

      <div className="flex flex-col gap-5">
        <RecentAlumniTable alumni={recentAlumni} />
        <RecentSpacesTable />
      </div>
    </div>
  );
}
