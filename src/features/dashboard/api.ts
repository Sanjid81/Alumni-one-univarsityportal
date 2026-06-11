import {
  activityChartData,
  activityPeriodOptions,
  dashboardStats,
  departmentDistribution,
  recentAlumni,
  statusBannerItems,
} from "@/features/dashboard/data";
import type {
  ActivityChartPoint,
  ActivityPeriodOption,
  DashboardStat,
  DepartmentDistribution,
  StatusBannerItem,
} from "@/features/dashboard/types";
import type { AlumniRecord } from "@/features/dashboard/types";

export async function getDashboardStats(): Promise<DashboardStat[]> {
  return dashboardStats;
}

export async function getStatusBannerItems(): Promise<StatusBannerItem[]> {
  return statusBannerItems;
}

export async function getActivityChartData(): Promise<ActivityChartPoint[]> {
  return activityChartData;
}

export async function getActivityPeriodOptions(): Promise<ActivityPeriodOption[]> {
  return activityPeriodOptions;
}

export async function getDepartmentDistribution(): Promise<DepartmentDistribution[]> {
  return departmentDistribution;
}

export async function getRecentAlumni(): Promise<AlumniRecord[]> {
  return recentAlumni;
}
