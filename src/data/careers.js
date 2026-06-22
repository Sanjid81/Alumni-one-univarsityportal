/**
 * @typedef {object} JobTab
 * @property {string} id
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} CareersStat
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
 * @typedef {object} JobSalaryFixed
 * @property {"fixed"} type
 * @property {string} amount
 */

/**
 * @typedef {object} JobSalaryNegotiable
 * @property {"negotiable"} type
 * @property {string} label
 */

/**
 * @typedef {object} JobRecord
 * @property {string} id
 * @property {string} logoSrc
 * @property {string} companyName
 * @property {string} title
 * @property {string} level
 * @property {string} employmentType
 * @property {string} description
 * @property {JobSalaryFixed|JobSalaryNegotiable} salary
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
 * @property {string} deadlineAt ISO-8601 date string
 * @property {string} jobType
 * @property {string} salaryFixed
 * @property {string} officeName
 * @property {string} address
 * @property {string} companyLogoOfficeName
 * @property {string} description
 * @property {string} logoSrc
 * @property {string} previewDescription
 */

/** @type {JobTab[]} */
export const jobTabs = [
    { id: "tab-all", value: "all", label: "All Jobs" },
    { id: "tab-entry", value: "entry-level", label: "Entry Level" },
    { id: "tab-intermediate", value: "intermediate", label: "Intermediate" },
    { id: "tab-expert", value: "expert", label: "Expert" },
    { id: "tab-full-time", value: "full-time", label: "Full-Time" },
    { id: "tab-part-time", value: "part-time", label: "Part-time" },
];
export const careersStats = [
    {
        id: "stat-active-spaces",
        label: "Active Spaces",
        value: "602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "active",
        trendColorClass: "text-accent-green",
        sparklineSrc: "/images/sparkline-careers-green.png",
        href: "/careers-hub",
    },
    {
        id: "stat-total-members",
        label: "Total Members",
        value: "102",
        trend: "-15.7 %",
        trendDirection: "down",
        iconKey: "members",
        trendColorClass: "text-accent-purple",
        sparklineSrc: "/images/sparkline-careers-purple.png",
        href: "/careers-hub",
    },
    {
        id: "stat-governance",
        label: "Governance Load",
        value: "36",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "governance",
        trendColorClass: "text-primary-blue",
        sparklineSrc: "/images/sparkline-careers-blue.png",
        href: "/careers-hub",
    },
    {
        id: "stat-engagement",
        label: "Avg. Engagement",
        value: "98.2%",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "engagement",
        trendColorClass: "text-accent-orange",
        sparklineSrc: "/images/sparkline-careers-orange.png",
        href: "/careers-hub",
    },
];
const jobDescription = "MetLife offers a variety of career opportunities across departments like insurance, finance, and customer service, focusing on innovation and employee growth.";
const jobTitle = "Tips to Keep Your Money Safe from Online Scams";
export const jobs = [
    {
        id: "job-1",
        logoSrc: "/images/job-logo-robi.png",
        companyName: "Robi",
        title: jobTitle,
        level: "entry-level",
        employmentType: "full-time",
        description: jobDescription,
        salary: { type: "fixed", amount: "25K" },
    },
    {
        id: "job-2",
        logoSrc: "/images/job-logo-metlife.png",
        companyName: "MetLife",
        title: jobTitle,
        level: "entry-level",
        employmentType: "part-time",
        description: jobDescription,
        salary: { type: "negotiable", label: "Negotiationable" },
    },
    {
        id: "job-3",
        logoSrc: "/images/job-logo-robi.png",
        companyName: "Robi",
        title: jobTitle,
        level: "intermediate",
        employmentType: "full-time",
        description: jobDescription,
        salary: { type: "fixed", amount: "25K" },
    },
    {
        id: "job-4",
        logoSrc: "/images/job-logo-british-council.png",
        companyName: "British Council",
        title: jobTitle,
        level: "intermediate",
        employmentType: "part-time",
        description: jobDescription,
        salary: { type: "fixed", amount: "25K" },
    },
    {
        id: "job-5",
        logoSrc: "/images/job-logo-shikho.png",
        companyName: "Shikho",
        title: jobTitle,
        level: "expert",
        employmentType: "full-time",
        description: jobDescription,
        salary: { type: "fixed", amount: "25K" },
    },
    {
        id: "job-6",
        logoSrc: "/images/job-logo-metlife.png",
        companyName: "MetLife",
        title: jobTitle,
        level: "expert",
        employmentType: "part-time",
        description: jobDescription,
        salary: { type: "fixed", amount: "25K" },
    },
    {
        id: "job-7",
        logoSrc: "/images/job-logo-robi.png",
        companyName: "Robi",
        title: jobTitle,
        level: "entry-level",
        employmentType: "full-time",
        description: jobDescription,
        salary: { type: "fixed", amount: "25K" },
    },
];
export const defaultJobCreateForm = {
    id: "job-create-default",
    pageTitle: "Create a Job Details",
    pageSummary: "Saturday, 24 May 2025 -  5:00 PM - 9:00 PM (GMT+6) - BRAC University Auditorium",
    companyName: "",
    designation: "",
    jobTitle: "Tips to Keep Your Money Safe from Online Scams",
    jobLevel: "Entry Level",
    jobMode: "On-Site",
    deadline: "Saturday, 24 May 2025",
    deadlineAt: "2025-05-24T17:00:00.000Z",
    jobType: "Full Time",
    salaryFixed: "25000.00",
    officeName: "BRAC University Auditirium",
    address: "66 Mohakhali, Dhaka 1212, Bangladesh",
    companyLogoOfficeName: "BRAC University Auditirium",
    description: "",
    logoSrc: "/images/job-logo-british-council.png",
    previewDescription: jobDescription,
};
