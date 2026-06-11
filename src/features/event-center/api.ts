import {
  eventDetails,
  eventEditForms,
  eventStats,
  eventTabs,
  events,
} from "@/features/event-center/data";
import type {
  EventDetail,
  EventEditForm,
  EventRecord,
  EventStat,
  EventTabOption,
} from "@/features/event-center/types";

export async function getEventTabs(): Promise<EventTabOption[]> {
  return eventTabs;
}

export async function getEventStats(): Promise<EventStat[]> {
  return eventStats;
}

export async function getEvents(): Promise<EventRecord[]> {
  return events;
}

export async function getEventDetail(id: string): Promise<EventDetail | null> {
  return eventDetails[id] ?? null;
}

export async function getEventEditForm(id: string): Promise<EventEditForm | null> {
  return eventEditForms[id] ?? null;
}
