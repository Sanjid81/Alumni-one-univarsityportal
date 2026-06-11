/**
 * @typedef {object} DashboardStat
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {"up"|"down"} trendDirection
 * @property {string} iconKey
 * @property {string} trendColor
 * @property {string} [href]
 */

/**
 * @typedef {object} StatusBannerItem
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} iconKey
 * @property {string} [href]
 */

/**
 * @typedef {object} ActivityPeriodOption
 * @property {string} id
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} ActivityChartPoint
 * @property {string} id
 * @property {string} date ISO-8601 date string
 * @property {string} label
 * @property {number} exiting
 * @property {number} newUsers
 */

/**
 * @typedef {object} DepartmentDistribution
 * @property {string} id
 * @property {string} department
 * @property {number} count
 */

/**
 * @typedef {object} RecentAlumniRecord
 * @property {string} id
 * @property {string} name
 * @property {string} phone
 * @property {string} email
 * @property {string} department
 * @property {string} graduationYear
 * @property {string} batch
 * @property {"pending"|"active"} status
 */

/** @type {DashboardStat[]} */
export const dashboardStats = [
    {
        id: "stat-total-alumni",
        label: "Total Alumni",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "alumni",
        trendColor: "green",
        href: "/alumni-directory",
    },
    {
        id: "stat-active-alumni",
        label: "Active Alumni",
        value: "602",
        trend: "-15.7 %",
        trendDirection: "down",
        iconKey: "active",
        trendColor: "red",
        href: "/alumni-directory?tab=active",
    },
    {
        id: "stat-pending-applications",
        label: "Pending Applications",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "pending",
        trendColor: "green",
        href: "/alumni-directory?tab=pending",
    },
    {
        id: "stat-upcoming-events",
        label: "Upcoming Events",
        value: "3602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "events",
        trendColor: "green",
        href: "/event-center",
    },
];
export const statusBannerItems = [
    {
        id: "banner-approval",
        title: "24 Alumni Awaiting Approval",
        description: "New alumni registrations",
        iconKey: "approval",
        href: "/alumni-directory?tab=pending",
    },
    {
        id: "banner-import",
        title: "2 Imports Issues Detected",
        description: "Click to review logs",
        iconKey: "import",
    },
    {
        id: "banner-health",
        title: "System Status: Healthy",
        description: "Check today's events",
        iconKey: "health",
        href: "/event-center",
    },
    {
        id: "banner-events",
        title: "Today's Events",
        description: "2 scheduled events",
        iconKey: "events",
        href: "/event-center",
    },
];
export const activityPeriodOptions = [
    { id: "period-weekly", value: "weekly", label: "Weekly" },
    { id: "period-monthly", value: "monthly", label: "Monthly" },
    { id: "period-yearly", value: "yearly", label: "Yearly" },
];
export const activityChartData = [
    { id: "act-1", date: "2025-04-16T00:00:00.000Z", label: "Apr 16", exiting: 320, newUsers: 480 },
    { id: "act-2", date: "2025-04-21T00:00:00.000Z", label: "Apr 21", exiting: 280, newUsers: 520 },
    { id: "act-3", date: "2025-04-26T00:00:00.000Z", label: "Apr 26", exiting: 350, newUsers: 410 },
    { id: "act-4", date: "2025-05-01T00:00:00.000Z", label: "May 1", exiting: 300, newUsers: 550 },
    { id: "act-5", date: "2025-05-06T00:00:00.000Z", label: "May 6", exiting: 260, newUsers: 490 },
    { id: "act-6", date: "2025-05-11T00:00:00.000Z", label: "May 11", exiting: 340, newUsers: 430 },
    { id: "act-7", date: "2025-05-16T00:00:00.000Z", label: "May 16", exiting: 290, newUsers: 510 },
    { id: "act-8", date: "2025-05-21T00:00:00.000Z", label: "May 21", exiting: 310, newUsers: 470 },
    { id: "act-9", date: "2025-05-31T00:00:00.000Z", label: "May 31", exiting: 270, newUsers: 530 },
    { id: "act-10", date: "2025-06-05T00:00:00.000Z", label: "Jun 5", exiting: 330, newUsers: 450 },
    { id: "act-11", date: "2025-06-10T00:00:00.000Z", label: "Jun 10", exiting: 250, newUsers: 560 },
    { id: "act-12", date: "2025-06-15T00:00:00.000Z", label: "Jun 15", exiting: 360, newUsers: 420 },
    { id: "act-13", date: "2025-06-20T00:00:00.000Z", label: "Jun 20", exiting: 300, newUsers: 500 },
    { id: "act-14", date: "2025-06-25T00:00:00.000Z", label: "Jun 25", exiting: 280, newUsers: 480 },
    { id: "act-15", date: "2025-06-30T00:00:00.000Z", label: "Jun 30", exiting: 320, newUsers: 440 },
];
export const departmentDistribution = [
    { id: "dept-dist-1", department: "Engineering & Technology", count: 1800 },
    { id: "dept-dist-2", department: "Arts, Humanities & Social Sciences", count: 1400 },
    { id: "dept-dist-3", department: "Business & Economics", count: 1200 },
    { id: "dept-dist-4", department: "Science", count: 1500 },
    { id: "dept-dist-5", department: "Health & Life Sciences", count: 1100 },
    { id: "dept-dist-6", department: "Law & Education", count: 900 },
];
export const recentAlumni = [
    {
        id: "45454",
        name: "Sabbir Hosen",
        phone: "+880 1712-345678",
        email: "sabbir.hosen@email.com",
        department: "Engineering",
        graduationYear: "2020",
        batch: "Batch 45",
        status: "pending",
    },
    {
        id: "45455",
        name: "Fatima Rahman",
        phone: "+880 1812-987654",
        email: "fatima.rahman@email.com",
        department: "Business",
        graduationYear: "2019",
        batch: "Batch 44",
        status: "active",
    },
    {
        id: "45456",
        name: "Karim Ahmed",
        phone: "+880 1912-456789",
        email: "karim.ahmed@email.com",
        department: "Science",
        graduationYear: "2021",
        batch: "Batch 46",
        status: "active",
    },
    {
        id: "45457",
        name: "Nadia Islam",
        phone: "+880 1612-234567",
        email: "nadia.islam@email.com",
        department: "Arts",
        graduationYear: "2018",
        batch: "Batch 43",
        status: "pending",
    },
    {
        id: "45458",
        name: "Rafiq Hassan",
        phone: "+880 1512-876543",
        email: "rafiq.hassan@email.com",
        department: "Law",
        graduationYear: "2022",
        batch: "Batch 47",
        status: "active",
    },
];
