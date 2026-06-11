/**
 * @typedef {"pending" | "active"} DepartmentStatus
 */

/**
 * @typedef {"departments" | "sessions" | "batches"} AcademicsTab
 */

/**
 * @typedef {object} AcademicsTabOption
 * @property {string} id
 * @property {AcademicsTab} value
 * @property {string} label
 */

/**
 * @typedef {object} AcademicsStat
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {"up" | "down"} trendDirection
 * @property {"departments" | "sessions" | "batches" | "integrity"} iconKey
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
 * @property {DepartmentStatus} status
 */

/**
 * @typedef {object} DepartmentsPagination
 * @property {number} total
 * @property {number} pageSize
 */

export const departmentStatusLabels = {
    pending: "Pending",
    active: "Active",
};
