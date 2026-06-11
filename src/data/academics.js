/**
 * @typedef {object} AcademicsTab
 * @property {string} id
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} AcademicsStat
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {"up"|"down"} trendDirection
 * @property {string} iconKey
 * @property {string} trendColorClass
 * @property {string} sparklineSrc
 */

/**
 * @typedef {object} DepartmentRecord
 * @property {string} id
 * @property {string} name
 * @property {string} headOfDepartment
 * @property {string} code
 * @property {string} alumni
 * @property {string} activeStudents
 * @property {"pending"|"active"} status
 */

/**
 * @typedef {object} DepartmentsPagination
 * @property {number} total
 * @property {number} pageSize
 */

/** @type {AcademicsTab[]} */
export const academicsTabs = [
    { id: "tab-departments", value: "departments", label: "Departments" },
    { id: "tab-sessions", value: "sessions", label: "Academic Sessions" },
    { id: "tab-batches", value: "batches", label: "Graduation Batches" },
];
export const academicsStats = [
    {
        id: "stat-departments",
        label: "Departments",
        value: "602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "departments",
        trendColorClass: "text-accent-green",
        sparklineSrc: "/images/sparkline-green.png",
    },
    {
        id: "stat-sessions",
        label: "Sessions",
        value: "102",
        trend: "-15.7 %",
        trendDirection: "down",
        iconKey: "sessions",
        trendColorClass: "text-accent-purple",
        sparklineSrc: "/images/sparkline-purple.png",
    },
    {
        id: "stat-batches",
        label: "Total Batches",
        value: "36",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "batches",
        trendColorClass: "text-primary-blue",
        sparklineSrc: "/images/sparkline-blue.png",
    },
    {
        id: "stat-integrity",
        label: "Data Integrity",
        value: "98.2%",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "integrity",
        trendColorClass: "text-accent-orange",
        sparklineSrc: "/images/sparkline-orange.png",
    },
];
export const departments = [
    {
        id: "dept-1",
        name: "Business Administration",
        headOfDepartment: "Dr. Sarah Ahmed",
        code: "BBA",
        alumni: "2,350",
        activeStudents: "2,040",
        status: "pending",
    },
    {
        id: "dept-2",
        name: "Computer Science & Engineering",
        headOfDepartment: "Dr. Mahmud Rahman",
        code: "CSE",
        alumni: "5,120",
        activeStudents: "1,120",
        status: "pending",
    },
    {
        id: "dept-3",
        name: "Business Administration",
        headOfDepartment: "Dr. Sarah Ahmed",
        code: "BBA",
        alumni: "2,350",
        activeStudents: "2,040",
        status: "pending",
    },
    {
        id: "dept-4",
        name: "Business Administration",
        headOfDepartment: "Dr. Mahmud Rahman",
        code: "BBA",
        alumni: "2,350",
        activeStudents: "2,040",
        status: "pending",
    },
    {
        id: "dept-5",
        name: "Computer Science & Engineering",
        headOfDepartment: "Dr. Sarah Ahmed",
        code: "Science",
        alumni: "5,120",
        activeStudents: "1,120",
        status: "active",
    },
    {
        id: "dept-6",
        name: "Business Administration",
        headOfDepartment: "Dr. Mahmud Rahman",
        code: "BBA",
        alumni: "2,350",
        activeStudents: "2,040",
        status: "active",
    },
    {
        id: "dept-7",
        name: "Computer Science & Engineering",
        headOfDepartment: "Dr. Sarah Ahmed",
        code: "Science",
        alumni: "5,120",
        activeStudents: "1,120",
        status: "active",
    },
    {
        id: "dept-8",
        name: "Computer Science & Engineering",
        headOfDepartment: "Dr. Mahmud Rahman",
        code: "Science",
        alumni: "5,120",
        activeStudents: "1,120",
        status: "active",
    },
    {
        id: "dept-9",
        name: "Computer Science & Engineering",
        headOfDepartment: "Dr. Sarah Ahmed",
        code: "Science",
        alumni: "5,120",
        activeStudents: "1,120",
        status: "active",
    },
    {
        id: "dept-10",
        name: "Business Administration",
        headOfDepartment: "Dr. Mahmud Rahman",
        code: "BBA",
        alumni: "2,350",
        activeStudents: "2,040",
        status: "active",
    },
];
export const departmentsPagination = {
    total: 100,
    pageSize: 12,
};
