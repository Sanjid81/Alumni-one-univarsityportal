/**
 * @typedef {object} EventTab
 * @property {string} id
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} EventStat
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
 * @typedef {object} EventCard
 * @property {string} id
 * @property {string} imageSrc
 * @property {string} tab
 * @property {string} category
 * @property {string} urgencyLabel
 * @property {string} title
 * @property {string} date
 * @property {string} startAt ISO-8601 date string
 * @property {string} time
 * @property {string} location
 * @property {number} rsvpCount
 */

/**
 * @typedef {object} EventRegistrantAvatar
 * @property {string} id
 * @property {string} src
 * @property {string} alt
 */

/**
 * @typedef {object} EventCountdown
 * @property {string} days
 * @property {string} hours
 * @property {string} minutes
 * @property {string} seconds
 */

/**
 * @typedef {object} EventDetail
 * @property {string} id
 * @property {string} statusLabel
 * @property {string} title
 * @property {string} summary
 * @property {string} heroImageSrc
 * @property {string} date
 * @property {string} startAt ISO-8601 date string
 * @property {string} endAt ISO-8601 date string
 * @property {string} time
 * @property {string} locationName
 * @property {string} locationAddress
 * @property {string} mapUrl
 * @property {string} audiencePrimary
 * @property {string} audienceSecondary
 * @property {string} organiser
 * @property {string} eventMode
 * @property {string} category
 * @property {string} createdBy
 * @property {string} about
 * @property {EventCountdown} countdown
 * @property {number} registrationTotal
 * @property {EventRegistrantAvatar[]} registrantAvatars
 * @property {string} shareUrl
 */

/**
 * @typedef {object} EventEditForm
 * @property {string} id
 * @property {string} pageTitle
 * @property {string} pageSummary
 * @property {string} eventTitle
 * @property {string} eventStatus
 * @property {string} eventCategory
 * @property {string} organiser
 * @property {string} eventMode
 * @property {string} contactName
 * @property {string} date
 * @property {string} startAt ISO-8601 date string
 * @property {string} startTime
 * @property {string} endTime
 * @property {string} previewTime
 * @property {string} venueName
 * @property {string} address
 * @property {string} audienceType
 * @property {string} audienceNote
 * @property {string} description
 * @property {string} visibility
 * @property {string} createdBy
 * @property {string} previewImageSrc
 * @property {number} registrationTotal
 * @property {EventRegistrantAvatar[]} registrantAvatars
 * @property {string} shareUrl
 */

/** @type {EventTab[]} */
export const eventTabs = [
    { id: "tab-active", value: "active", label: "Active Events" },
    { id: "tab-upcoming", value: "upcoming", label: "Upcoming Events" },
    { id: "tab-recent", value: "recent", label: "Recent Event" },
];
export const eventStats = [
    {
        id: "stat-total",
        label: "Total Event Created",
        value: "902",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "total",
        trendColorClass: "text-accent-green",
        sparklineSrc: "/images/sparkline-event-green.png",
        href: "/event-center",
    },
    {
        id: "stat-active",
        label: "Active Event",
        value: "602",
        trend: "-15.7 %",
        trendDirection: "down",
        iconKey: "active",
        trendColorClass: "text-accent-purple",
        sparklineSrc: "/images/sparkline-event-purple.png",
        href: "/event-center",
    },
    {
        id: "stat-cancelled",
        label: "Cancelled Event",
        value: "102",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "cancelled",
        trendColorClass: "text-primary-blue",
        sparklineSrc: "/images/sparkline-red.png",
        href: "/event-center",
    },
    {
        id: "stat-upcoming",
        label: "Upcoming Events",
        value: "302",
        trend: "+30.4 %",
        trendDirection: "up",
        iconKey: "upcoming",
        trendColorClass: "text-accent-orange",
        sparklineSrc: "/images/sparkline-event-orange.png",
        href: "/event-center",
    },
];
const eventCardBase = {
    category: "Career",
    urgencyLabel: "2 Days Left",
    title: "Tips to Keep Your Money Safe from Online Scams",
    date: "12th Feb, 2026",
    startAt: "2026-02-12T09:15:00.000Z",
    time: "9:15 AM",
    location: "IUB Auditorium, Dhaka, Bangladesh",
    rsvpCount: 2,
};
export const events = [
    { id: "evt-1", imageSrc: "/images/event-thumb-1.jpg", tab: "active", ...eventCardBase },
    { id: "evt-2", imageSrc: "/images/event-thumb-2.jpg", tab: "active", ...eventCardBase },
    { id: "evt-3", imageSrc: "/images/event-thumb-3.jpg", tab: "active", ...eventCardBase },
    { id: "evt-4", imageSrc: "/images/event-thumb-1.jpg", tab: "active", ...eventCardBase },
    { id: "evt-5", imageSrc: "/images/event-thumb-2.jpg", tab: "active", ...eventCardBase },
    { id: "evt-6", imageSrc: "/images/event-thumb-3.jpg", tab: "active", ...eventCardBase },
];
export const eventDetails = {
    "45454": {
        id: "45454",
        statusLabel: "Upcoming",
        title: "Tips to Keep Your Money Safe from Online Scams",
        summary: "Saturday, 24 May 2025 -  5:00 PM - 9:00 PM (GMT+6) - BRAC University Auditorium",
        heroImageSrc: "/images/event-detail-hero.jpg",
        date: "Saturday, 24 May 2025",
        startAt: "2025-05-24T11:00:00.000Z",
        endAt: "2025-05-24T15:00:00.000Z",
        time: "5:00 PM - 9:00 PM (GMT+6)",
        locationName: "BRAC University Auditorium",
        locationAddress: "66 Mohakhali, Dhaka 1212, Bangladesh",
        mapUrl: "https://maps.google.com",
        audiencePrimary: "Open to All Alumni",
        audienceSecondary: "Graduated before 2025",
        organiser: "Office of Alumni Relations",
        eventMode: "Physical",
        category: "Physical",
        createdBy: "Salung Prastyo",
        about: "BracU is thrilled to host an exciting event that highlights innovation and creativity across various fields. Join us for a day filled with inspiring talks, engaging interactive sessions, and valuable networking opportunities with industry leaders and passionate enthusiasts alike. Don't miss this chance to connect, learn, and be inspired by the latest trends and ideas shaping the future.",
        countdown: {
            days: "12",
            hours: "08",
            minutes: "32",
            seconds: "45",
        },
        registrationTotal: 208,
        registrantAvatars: [
            { id: "reg-1", src: "/images/registrant-1.jpg", alt: "Registered attendee 1" },
            { id: "reg-2", src: "/images/registrant-2.jpg", alt: "Registered attendee 2" },
            { id: "reg-3", src: "/images/registrant-3.jpg", alt: "Registered attendee 3" },
        ],
        shareUrl: "Https://alumni.bracu.ac.bd/events/meet2026",
    },
};
function buildEventEditForm(event) {
    return {
        id: event.id,
        pageTitle: event.title,
        pageSummary: event.summary,
        eventTitle: event.title,
        eventStatus: event.statusLabel,
        eventCategory: event.category,
        organiser: event.organiser,
        eventMode: event.eventMode,
        contactName: "Tareq Bin Ali",
        date: event.date,
        startAt: event.startAt,
        startTime: "2.00 PM (GMT+6)",
        endTime: "6.00 PM (GMT+6)",
        previewTime: event.time,
        venueName: event.locationName,
        address: event.locationAddress,
        audienceType: event.audiencePrimary,
        audienceNote: event.audienceSecondary,
        description: event.about,
        visibility: "Public Event",
        createdBy: event.createdBy,
        previewImageSrc: event.heroImageSrc,
        registrationTotal: event.registrationTotal,
        registrantAvatars: event.registrantAvatars,
        shareUrl: event.shareUrl,
    };
}
export const eventEditForms = Object.fromEntries(Object.values(eventDetails).map((event) => [event.id, buildEventEditForm(event)]));

export const defaultEventCreateForm = {
    id: "evt-create-default",
    pageTitle: "Create New Event",
    pageSummary: "Provide details for the new event. All fields marked with * are required.",
    eventTitle: "",
    eventStatus: "Upcoming",
    eventCategory: "Career & Placement",
    organiser: "Office of Alumni Relations",
    eventMode: "Physical",
    contactName: "Tareq Bin Ali",
    date: "",
    startAt: "",
    startTime: "",
    endTime: "",
    previewTime: "",
    venueName: "",
    address: "",
    audienceType: "Open to All Alumni",
    audienceNote: "",
    description: "",
    visibility: "Public Event",
    createdBy: "University Admin",
    previewImageSrc: "/images/event-thumb-1.jpg",
    registrationTotal: 0,
    registrantAvatars: [],
    shareUrl: "",
};

