"use client";

import { useMemo } from "react";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { SpaceCard } from "@/components/ui/space-card";
import { isParamValue, useUrlParam } from "@/hooks/use-url-param";
import type {
  SpaceRecord,
  SpaceTab,
  SpaceTabOption,
} from "@/features/space-management/types";

interface SpacesGridProps {
  tabs: SpaceTabOption[];
  spaces: SpaceRecord[];
}

export function SpacesGrid({ tabs, spaces }: SpacesGridProps) {
  const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "all");
  const [search, setSearch] = useUrlParam("q", "");

  const tabValues = tabs.map((tab) => tab.value);
  const activeTab: SpaceTab = isParamValue(activeTabRaw, tabValues)
    ? activeTabRaw
    : "all";

  const filteredSpaces = useMemo(() => {
    const query = search.trim().toLowerCase();
    return spaces.filter((space) => {
      const matchesTab = activeTab === "all" || space.school === activeTab;
      const matchesSearch =
        query.length === 0 ||
        space.title.toLowerCase().includes(query) ||
        space.executive.toLowerCase().includes(query);
      return matchesTab && matchesSearch;
    });
  }, [activeTab, search, spaces]);

  return (
    <FilterableGridShell
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTabRaw}
      search={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search spaces by title or executive..."
    >
      {filteredSpaces.map((space) => (
        <SpaceCard
          key={space.id}
          emblemSrc={space.emblemSrc}
          title={space.title}
          members={space.members}
          executive={space.executive}
          hasNotification={space.hasNotification}
        />
      ))}
    </FilterableGridShell>
  );
}
