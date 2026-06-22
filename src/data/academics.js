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
 * @property {string} description
 * @property {string} headOfDepartment
 * @property {string} code
 * @property {string} courses
 * @property {string} faculty
 * @property {string} activeStudents
 * @property {string} emblemSrc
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
        href: "/academics",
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
        href: "/academics",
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
        href: "/academics",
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
        href: "/academics",
    },
];

export const departments = [
    {
        id: "dept-1",
        name: "Business Administration",
        description: "Drives strategic planning, operations, and organizational excellence across all institutional functions.",
        headOfDepartment: "Dr. Sarah Ahmed",
        code: "BBA",
        courses: "24",
        faculty: "38",
        activeStudents: "2,040",
        emblemSrc: "/images/space-emblem-1.png",
        status: "pending",
    },
    {
        id: "dept-2",
        name: "Computer Science & Engineering",
        description: "Pioneers research and innovation in computing, software engineering, and emerging digital technologies.",
        headOfDepartment: "Dr. Mahmud Rahman",
        code: "CSE",
        courses: "32",
        faculty: "45",
        activeStudents: "1,120",
        emblemSrc: "/images/space-emblem-2.png",
        status: "active",
    },
    {
        id: "dept-3",
        name: "Law & Political Science",
        description: "Cultivates legal reasoning, constitutional scholarship, and political theory for future practitioners.",
        headOfDepartment: "Dr. Asfak Khan",
        code: "LAW",
        courses: "18",
        faculty: "22",
        activeStudents: "860",
        emblemSrc: "/images/space-emblem-3.png",
        status: "active",
    },
    {
        id: "dept-4",
        name: "Economics & Finance",
        description: "Builds analytical and quantitative expertise in macroeconomics, financial markets, and policy analysis.",
        headOfDepartment: "Dr. Rashida Khanam",
        code: "ECO",
        courses: "20",
        faculty: "30",
        activeStudents: "1,540",
        emblemSrc: "/images/space-emblem-1.png",
        status: "pending",
    },
    {
        id: "dept-5",
        name: "Electrical Engineering",
        description: "Advances knowledge in circuit design, power systems, and embedded electronics for real-world applications.",
        headOfDepartment: "Dr. Imran Hossain",
        code: "EEE",
        courses: "28",
        faculty: "36",
        activeStudents: "980",
        emblemSrc: "/images/space-emblem-2.png",
        status: "active",
    },
    {
        id: "dept-6",
        name: "English & Linguistics",
        description: "Explores language, literature, and communication theory across diverse cultural and historical contexts.",
        headOfDepartment: "Dr. Tanvir Chowdhury",
        code: "ENG",
        courses: "16",
        faculty: "18",
        activeStudents: "640",
        emblemSrc: "/images/space-emblem-3.png",
        status: "active",
    },
    {
        id: "dept-7",
        name: "Public Health & Medicine",
        description: "Focuses on epidemiology, health policy, clinical research, and community wellness programs.",
        headOfDepartment: "Dr. Farzana Islam",
        code: "PHM",
        courses: "22",
        faculty: "40",
        activeStudents: "720",
        emblemSrc: "/images/space-emblem-1.png",
        status: "pending",
    },
    {
        id: "dept-8",
        name: "Architecture & Design",
        description: "Integrates creative and technical disciplines to shape the built environment and urban landscapes.",
        headOfDepartment: "Dr. Shamsul Huda",
        code: "ARC",
        courses: "14",
        faculty: "20",
        activeStudents: "480",
        emblemSrc: "/images/space-emblem-2.png",
        status: "active",
    },
    {
        id: "dept-9",
        name: "Psychology & Behavioural Sciences",
        description: "Studies human cognition, emotional development, and behavioural patterns from scientific perspectives.",
        headOfDepartment: "Dr. Nasrin Sultana",
        code: "PSY",
        courses: "15",
        faculty: "17",
        activeStudents: "560",
        emblemSrc: "/images/space-emblem-3.png",
        status: "active",
    },
    {
        id: "dept-10",
        name: "Environmental Science",
        description: "Addresses ecological challenges through interdisciplinary research in sustainability and climate systems.",
        headOfDepartment: "Dr. Kamal Uddin",
        code: "ENV",
        courses: "12",
        faculty: "14",
        activeStudents: "390",
        emblemSrc: "/images/space-emblem-1.png",
        status: "active",
    },
];

export const departmentsPagination = {
    total: 100,
    pageSize: 12,
};
