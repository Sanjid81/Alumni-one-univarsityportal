export type DepartmentStatus = "pending" | "active";

export type AcademicsTab = "departments" | "sessions" | "batches";

export interface AcademicsTabOption {
  id: string;
  value: AcademicsTab;
  label: string;
}

export interface AcademicsStat {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  iconKey: "departments" | "sessions" | "batches" | "integrity";
  trendColorClass: string;
  sparklineSrc: string;
}

export interface DepartmentRecord {
  id: string;
  name: string;
  headOfDepartment: string;
  code: string;
  alumni: string;
  activeStudents: string;
  status: DepartmentStatus;
}

export interface DepartmentsPagination {
  total: number;
  pageSize: number;
}

export const departmentStatusLabels: Record<DepartmentStatus, string> = {
  pending: "Pending",
  active: "Active",
};
