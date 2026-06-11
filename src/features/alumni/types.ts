import type { AlumniPerson, AlumniStatus } from "@/types/alumni";

export type AlumniApplicant = AlumniPerson;
export type ApplicantStatus = AlumniStatus;

export type ApplicantTab = "all" | "pending" | "active" | "rejected";

export interface ApplicantTabOption {
  id: string;
  value: ApplicantTab;
  label: string;
}

export interface AlumniStat {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  iconKey: "alumni" | "active" | "pending" | "events";
  trendColor: "green" | "red";
}

export interface ApplicantsPagination {
  total: number;
  pageSize: number;
}

export const applicantStatusLabels: Record<AlumniStatus, string> = {
  pending: "Pending",
  active: "Active",
  rejected: "Rejected",
};
