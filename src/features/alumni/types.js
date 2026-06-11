/**
 * @typedef {AlumniPerson} AlumniApplicant
 */

/**
 * @typedef {AlumniStatus} ApplicantStatus
 */

/**
 * @typedef {"all" | "pending" | "active" | "rejected"} ApplicantTab
 */

/**
 * @typedef {object} ApplicantTabOption
 * @property {string} id
 * @property {ApplicantTab} value
 * @property {string} label
 */

/**
 * @typedef {object} AlumniStat
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {"up" | "down"} trendDirection
 * @property {"alumni" | "active" | "pending" | "events"} iconKey
 * @property {"green" | "red"} trendColor
 */

/**
 * @typedef {object} ApplicantsPagination
 * @property {number} total
 * @property {number} pageSize
 */

export const applicantStatusLabels = {
    pending: "Pending",
    active: "Active",
    rejected: "Rejected",
};
