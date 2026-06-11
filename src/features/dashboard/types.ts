import type { AlumniPerson, AlumniStatus } from "@/types/alumni";

export type { AlumniPerson, AlumniStatus };

export type AlumniRecord = AlumniPerson;

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  iconKey: "alumni" | "active" | "pending" | "events";
  trendColor: "green" | "red";
  href: string;
}

export interface StatusBannerItem {
  id: string;
  title: string;
  description: string;
  iconKey: "approval" | "import" | "health" | "events";
  href?: string;
}

export interface DepartmentDistribution {
  id: string;
  department: string;
  count: number;
}

export interface ActivityChartPoint {
  id: string;
  date: string;
  label: string;
  exiting: number;
  newUsers: number;
}

export interface ActivityPeriodOption {
  id: string;
  value: "weekly" | "monthly" | "yearly";
  label: string;
}

export const alumniStatusLabels: Record<
  Extract<AlumniStatus, "pending" | "active">,
  string
> = {
  pending: "Pending",
  active: "Active",
};
