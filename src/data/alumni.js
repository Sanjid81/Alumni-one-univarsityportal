/**
 * @typedef {object} ApplicantTab
 * @property {string} id
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} AlumniStat
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {"up"|"down"} trendDirection
 * @property {string} iconKey
 * @property {string} trendColor
 */

/**
 * @typedef {object} AlumniApplicant
 * @property {string} id
 * @property {string} name
 * @property {string} phone
 * @property {string} email
 * @property {string} department
 * @property {string} graduationYear
 * @property {string} batch
 * @property {"pending"|"active"|"rejected"} status
 */

/**
 * @typedef {object} ApplicantsPagination
 * @property {number} total
 * @property {number} pageSize
 */

/** @type {ApplicantTab[]} */
export const applicantTabs = [
    { id: "tab-all", value: "all", label: "All Applications" },
    { id: "tab-pending", value: "pending", label: "Pending Application" },
    { id: "tab-active", value: "active", label: "Active" },
    { id: "tab-rejected", value: "rejected", label: "Rejected" },
];
export const alumniStats = [
    {
        id: "stat-total-alumni",
        label: "Total Alumni",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "alumni",
        trendColor: "green",
    },
    {
        id: "stat-active-alumni",
        label: "Active Alumni",
        value: "602",
        trend: "-15.7 %",
        trendDirection: "down",
        iconKey: "active",
        trendColor: "red",
    },
    {
        id: "stat-pending-applications",
        label: "Pending Applications",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "pending",
        trendColor: "green",
    },
    {
        id: "stat-upcoming-events",
        label: "Upcoming Events",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "events",
        trendColor: "green",
    },
];
const pendingApplicantBase = {
    phone: "012 34567890",
    email: "BRACU Alumni Directory",
    department: "EEE",
    graduationYear: "2020",
    batch: "Batch 45",
    status: "pending",
};
/** @type {AlumniApplicant[]} */
export const alumniApplicants = [
    { id: "45454", name: "Sabbir Hosen", ...pendingApplicantBase },
    { id: "45455", name: "Moinul Hasan", ...pendingApplicantBase },
    { id: "45456", name: "Fatima Rahman", ...pendingApplicantBase },
    { id: "45457", name: "Karim Ahmed", ...pendingApplicantBase },
    { id: "45458", name: "Nadia Islam", ...pendingApplicantBase },
    { id: "45459", name: "Rafiq Hassan", ...pendingApplicantBase },
    { id: "45460", name: "Ayesha Khan", ...pendingApplicantBase },
    { id: "45461", name: "Imran Chowdhury", ...pendingApplicantBase },
    { id: "45462", name: "Sadia Akter", ...pendingApplicantBase },
    { id: "45463", name: "Tanvir Islam", ...pendingApplicantBase },
    { id: "45464", name: "Maliha Rahman", ...pendingApplicantBase },
    { id: "45465", name: "Hasan Mahmud", ...pendingApplicantBase },
];
export const applicantsPagination = {
    total: 100,
    pageSize: 12,
};
