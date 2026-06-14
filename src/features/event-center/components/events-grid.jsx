/**
 * @typedef {object} EventsGridProps
 * @property {EventTabOption[]} tabs
 * @property {EventRecord[]} events
 */

"use client";
import { useMemo, useState, useEffect } from "react";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { EventCard } from "@/components/ui/event-card";
import { isParamValue, useUrlParam } from "@/hooks/use-url-param";

export function EventsGrid({ tabs, events }) {
    const [eventsList, setEventsList] = useState(events);
    const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "active");
    const [search, setSearch] = useUrlParam("q", "");

    useEffect(() => {
        if (typeof window !== "undefined") {
            window.addEvent = (newEvent) => {
                setEventsList((prev) => [newEvent, ...prev]);
            };
        }
        return () => {
            if (typeof window !== "undefined") {
                delete window.addEvent;
            }
        };
    }, []);

    const tabValues = tabs.map((tab) => tab.value);
    const activeTab = isParamValue(activeTabRaw, tabValues)
        ? activeTabRaw
        : "active";

    const filteredEvents = useMemo(() => {
        const query = search.trim().toLowerCase();
        return eventsList.filter((event) => {
            const matchesTab = event.tab === activeTab;
            const matchesSearch = query.length === 0 ||
                event.title.toLowerCase().includes(query) ||
                event.location.toLowerCase().includes(query);
            return matchesTab && matchesSearch;
        });
    }, [activeTab, eventsList, search]);

    return (<FilterableGridShell tabs={tabs} activeTab={activeTab} onTabChange={setActiveTabRaw} search={search} onSearchChange={setSearch} searchPlaceholder="Search events by title or locations...">
      {filteredEvents.map((event) => (<EventCard key={event.id} imageSrc={event.imageSrc} category={event.category} urgencyLabel={event.urgencyLabel} title={event.title} date={event.date} time={event.time} location={event.location} rsvpCount={event.rsvpCount} href={`/event-center/${event.id}`}/>))}
    </FilterableGridShell>);
}
