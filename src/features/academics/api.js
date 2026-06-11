import { academicsStats, academicsTabs, departments, departmentsPagination, } from "@/data/academics";
export async function getAcademicsStats() {
    return academicsStats;
}
export async function getAcademicsTabs() {
    return academicsTabs;
}
export async function getDepartments() {
    return departments;
}
export async function getDepartmentsPagination() {
    return departmentsPagination;
}
