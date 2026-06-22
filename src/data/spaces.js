/**
 * @typedef {object} SpaceTab
 * @property {string} id
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} SpaceStat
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
 * @typedef {object} SpaceRecord
 * @property {string} id
 * @property {string} emblemSrc
 * @property {string} school
 * @property {string} title
 * @property {number} members
 * @property {string} executive
 * @property {boolean} hasNotification
 */

/** @type {SpaceTab[]} */
export const spaceTabs = [
    { id: "tab-all", value: "all", label: "All Spaces" },
    { id: "tab-engineering", value: "engineering", label: "School of Engineering" },
    { id: "tab-business", value: "business", label: "School of Business" },
    { id: "tab-law", value: "law", label: "School of Law" },
];
export const spaceStats = [
    {
        id: "stat-active",
        label: "Active Spaces",
        value: "602",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "active",
        trendColorClass: "text-accent-green",
        sparklineSrc: "/images/sparkline-space-green.png",
        href: "/space-management",
    },
    {
        id: "stat-members",
        label: "Total Members",
        value: "102",
        trend: "-15.7 %",
        trendDirection: "down",
        iconKey: "members",
        trendColorClass: "text-accent-purple",
        sparklineSrc: "/images/sparkline-space-purple.png",
        href: "/space-management",
    },
    {
        id: "stat-governance",
        label: "Governance Load",
        value: "36",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "governance",
        trendColorClass: "text-primary-blue",
        sparklineSrc: "/images/sparkline-space-blue.png",
        href: "/space-management",
    },
    {
        id: "stat-engagement",
        label: "Avg. Engagement",
        value: "98.2%",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "engagement",
        trendColorClass: "text-accent-orange",
        sparklineSrc: "/images/sparkline-space-orange.png",
        href: "/space-management",
    },
];
const spaceCardBase = {
    title: "Tips to Keep Your Money Safe from Online Scams",
    members: 208,
    executive: "Asfak Khan",
    hasNotification: true,
};
export const spaces = [
    { id: "space-1", emblemSrc: "/images/space-emblem-1.png", school: "engineering", ...spaceCardBase, status: "active" },
    { id: "space-2", emblemSrc: "/images/space-emblem-2.png", school: "business", ...spaceCardBase, status: "active" },
    { id: "space-3", emblemSrc: "/images/space-emblem-3.png", school: "law", ...spaceCardBase, status: "inactive" },
    { id: "space-4", emblemSrc: "/images/space-emblem-1.png", school: "engineering", ...spaceCardBase, status: "active" },
    { id: "space-5", emblemSrc: "/images/space-emblem-2.png", school: "business", ...spaceCardBase, status: "active" },
    { id: "space-6", emblemSrc: "/images/space-emblem-3.png", school: "law", ...spaceCardBase, status: "inactive" },
];
