import { eventDetails, eventEditForms, eventStats, eventTabs, events, defaultEventCreateForm, } from "@/data/events";
export async function getDefaultEventCreateForm() {
    return defaultEventCreateForm;
}
export async function getEventTabs() {
    return eventTabs;
}
export async function getEventStats() {
    return eventStats;
}
export async function getEvents() {
    return events;
}
export async function getEventDetail(id) {
    if (eventDetails[id]) {
        return eventDetails[id];
    }
    
    // Find in the main events list
    const foundEvent = events.find(e => e.id === id);
    if (foundEvent) {
        return {
            id: foundEvent.id,
            statusLabel: foundEvent.urgencyLabel || "Upcoming",
            title: foundEvent.title,
            summary: `${foundEvent.date} - ${foundEvent.time} - ${foundEvent.location}`,
            heroImageSrc: foundEvent.imageSrc || "/images/event-detail-hero.jpg",
            date: foundEvent.date,
            startAt: foundEvent.startAt || new Date().toISOString(),
            endAt: foundEvent.startAt || new Date().toISOString(),
            time: foundEvent.time,
            locationName: foundEvent.location.split(",")[0].trim(),
            locationAddress: foundEvent.location,
            mapUrl: "https://maps.google.com",
            audiencePrimary: "Open to All Alumni",
            audienceSecondary: "Graduated before 2025",
            organiser: "Office of Alumni Relations",
            eventMode: "Physical",
            category: foundEvent.category || "Physical",
            createdBy: "Salung Prastyo",
            about: "Join us for an exciting event that highlights innovation and creativity across various fields. Participate in inspiring talks, engaging interactive sessions, and valuable networking opportunities with industry leaders.",
            countdown: {
                days: "02",
                hours: "08",
                minutes: "30",
                seconds: "00",
            },
            registrationTotal: foundEvent.rsvpCount || 0,
            registrantAvatars: [
                { id: "reg-1", src: "/images/registrant-1.jpg", alt: "Registered attendee 1" },
                { id: "reg-2", src: "/images/registrant-2.jpg", alt: "Registered attendee 2" },
                { id: "reg-3", src: "/images/registrant-3.jpg", alt: "Registered attendee 3" },
            ],
            shareUrl: `https://alumni.bracu.ac.bd/events/${foundEvent.id}`,
        };
    }
    
    return null;
}
export async function getEventEditForm(id) {
    if (eventEditForms[id]) {
        return eventEditForms[id];
    }
    const event = await getEventDetail(id);
    if (event) {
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
            startTime: "2:00 PM (GMT+6)",
            endTime: "6:00 PM (GMT+6)",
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
    return null;
}
