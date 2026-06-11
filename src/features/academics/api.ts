import {
  academicsStats,
  academicsTabs,
  departments,
  departmentsPagination,
} from "@/features/academics/data";
import type {
  AcademicsStat,
  AcademicsTabOption,
  DepartmentRecord,
  DepartmentsPagination,
} from "@/features/academics/types";

export async function getAcademicsStats(): Promise<AcademicsStat[]> {
  return academicsStats;
}

export async function getAcademicsTabs(): Promise<AcademicsTabOption[]> {
  return academicsTabs;
}

export async function getDepartments(): Promise<DepartmentRecord[]> {
  return departments;
}

export async function getDepartmentsPagination(): Promise<DepartmentsPagination> {
  return departmentsPagination;
}
