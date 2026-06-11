/**
 * @typedef {AlumniPerson} AlumniRecord
 */

/**
 * @typedef {object} DashboardStat
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {"up" | "down"} trendDirection
 * @property {"alumni" | "active" | "pending" | "events"} iconKey
 * @property {"green" | "red"} trendColor
 * @property {string} href
 */

/**
 * @typedef {object} StatusBannerItem
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {"approval" | "import" | "health" | "events"} iconKey
 * @property {string} href [optional]
 */

/**
 * @typedef {object} DepartmentDistribution
 * @property {string} id
 * @property {string} department
 * @property {number} count
 */

/**
 * @typedef {object} ActivityChartPoint
 * @property {string} id
 * @property {string} date
 * @property {string} label
 * @property {number} exiting
 * @property {number} newUsers
 */

/**
 * @typedef {object} ActivityPeriodOption
 * @property {string} id
 * @property {"weekly" | "monthly" | "yearly"} value
 * @property {string} label
 */

export const alumniStatusLabels = {
    pending: "Pending",
    active: "Active",
};
