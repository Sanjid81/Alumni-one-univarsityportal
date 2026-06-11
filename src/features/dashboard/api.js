import { activityChartData, activityPeriodOptions, dashboardStats, departmentDistribution, recentAlumni, statusBannerItems, } from "@/data/dashboard";
export async function getDashboardStats() {
    return dashboardStats;
}
export async function getStatusBannerItems() {
    return statusBannerItems;
}
export async function getActivityChartData() {
    return activityChartData;
}
export async function getActivityPeriodOptions() {
    return activityPeriodOptions;
}
export async function getDepartmentDistribution() {
    return departmentDistribution;
}
export async function getRecentAlumni() {
    return recentAlumni;
}
