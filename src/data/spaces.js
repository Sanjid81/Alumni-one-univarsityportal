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
export const spaces = [
    { id: "space-1", emblemSrc: "/images/space-emblem-1.png", school: "business", title: "Nattokola", shortName: "NAT", members: 208, executive: "Nusrat Jahan", status: "active", mandate: "Cultural and theatre group", hasNotification: false },
    { id: "space-2", emblemSrc: "/images/space-emblem-2.png", school: "engineering", title: "BornoMela", shortName: "BOR", members: 154, executive: "Rakibul Hasan", status: "active", mandate: "Language and literature club", hasNotification: false },
    { id: "space-3", emblemSrc: "/images/space-emblem-3.png", school: "law", title: "Gazipur Travel", shortName: "GZT", members: 92, executive: "Sanjida Akter", status: "active", mandate: "Travel and tourism network", hasNotification: false },
    { id: "space-4", emblemSrc: "/images/space-emblem-1.png", school: "business", title: "300 Words", shortName: "300W", members: 310, executive: "Nasim Rahman", status: "active", mandate: "Literary and debating society", hasNotification: false },
    { id: "space-5", emblemSrc: "/images/space-emblem-2.png", school: "law", title: "Law & Political Science", shortName: "LPS", members: 5, executive: "Nasim Motu", status: "inactive", mandate: "Legal and political debate group", hasNotification: false },
    { id: "space-6", emblemSrc: "/images/space-emblem-3.png", school: "law", title: "Mathematics & Statistics", shortName: "MTS", members: 7, executive: "Sanjida Ema", status: "inactive", mandate: "Mathematics and analytics forum", hasNotification: false }
];
