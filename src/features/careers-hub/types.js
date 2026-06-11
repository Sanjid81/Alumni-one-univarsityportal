/**
 * @typedef {"entry-level" | "intermediate" | "expert"} JobLevel
 */

/**
 * @typedef {"full-time" | "part-time"} EmploymentType
 */

/**
 * @typedef {"all" | JobLevel | EmploymentType} JobTab
 */

/**
 * @typedef {object} JobTabOption
 * @property {string} id
 * @property {JobTab} value
 * @property {string} label
 */

/**
 * @typedef {| { type: "fixed"; amount: string }
  | { type: "negotiable"; label: string }} JobSalary
 */

/**
 * @typedef {object} JobRecord
 * @property {string} id
 * @property {string} logoSrc
 * @property {string} companyName
 * @property {string} title
 * @property {JobLevel} level
 * @property {EmploymentType} employmentType
 * @property {string} description
 * @property {JobSalary} salary
 */

/**
 * @typedef {| "active"
  | "members"
  | "governance"
  | "engagement"} CareersStatIconKey
 */

/**
 * @typedef {object} CareersStat
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {"up" | "down"} trendDirection
 * @property {CareersStatIconKey} iconKey
 * @property {string} trendColorClass
 * @property {string} sparklineSrc
 */

/**
 * @typedef {object} JobCreateForm
 * @property {string} id
 * @property {string} pageTitle
 * @property {string} pageSummary
 * @property {string} companyName
 * @property {string} designation
 * @property {string} jobTitle
 * @property {string} jobLevel
 * @property {string} jobMode
 * @property {string} deadline
 * @property {string} deadlineAt
 * @property {string} jobType
 * @property {string} salaryFixed
 * @property {string} officeName
 * @property {string} address
 * @property {string} companyLogoOfficeName
 * @property {string} description
 * @property {string} logoSrc
 * @property {string} previewDescription
 */
