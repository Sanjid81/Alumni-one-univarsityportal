import { eventDetails, eventEditForms, eventStats, eventTabs, events, } from "@/data/events";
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
    return eventDetails[id] ?? null;
}
export async function getEventEditForm(id) {
    return eventEditForms[id] ?? null;
}
