"use client";

import { useMemo } from "react";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { EventCard } from "@/components/ui/event-card";
import { isParamValue, useUrlParam } from "@/hooks/use-url-param";
import type {
  EventRecord,
  EventTab,
  EventTabOption,
} from "@/features/event-center/types";

interface EventsGridProps {
  tabs: EventTabOption[];
  events: EventRecord[];
}

export function EventsGrid({ tabs, events }: EventsGridProps) {
  const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "active");
  const [search, setSearch] = useUrlParam("q", "");

  const tabValues = tabs.map((tab) => tab.value);
  const activeTab: EventTab = isParamValue(activeTabRaw, tabValues)
    ? activeTabRaw
    : "active";

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return events.filter((event) => {
      const matchesTab = event.tab === activeTab;
      const matchesSearch =
        query.length === 0 ||
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query);
      return matchesTab && matchesSearch;
    });
  }, [activeTab, events, search]);

  return (
    <FilterableGridShell
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTabRaw}
      search={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search events by title or locations..."
    >
      {filteredEvents.map((event) => (
        <EventCard
          key={event.id}
          imageSrc={event.imageSrc}
          category={event.category}
          urgencyLabel={event.urgencyLabel}
          title={event.title}
          date={event.date}
          time={event.time}
          location={event.location}
          rsvpCount={event.rsvpCount}
          href={`/event-center/${event.id}`}
        />
      ))}
    </FilterableGridShell>
  );
}
