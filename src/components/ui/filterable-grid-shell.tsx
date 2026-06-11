"use client";

import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SearchInput } from "@/components/ui/input";
import { Tabs, type TabOption } from "@/components/ui/tabs";

interface FilterableGridShellProps<T extends string> {
  tabs: readonly TabOption<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  children: React.ReactNode;
  contentClassName?: string;
}

export function FilterableGridShell<T extends string>({
  tabs,
  activeTab,
  onTabChange,
  search,
  onSearchChange,
  searchPlaceholder = "Search...",
  children,
  contentClassName,
}: FilterableGridShellProps<T>) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="flex flex-col gap-4 border-b border-border px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Tabs options={tabs} value={activeTab} onChange={onTabChange} />
        <div className="flex items-center gap-4">
          <SearchInput
            placeholder={searchPlaceholder}
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="w-full min-w-[280px] lg:w-[400px]"
          />
          <Button variant="secondary" className="shrink-0 border bg-white">
            <Filter className="size-icon-md" strokeWidth={1.5} />
            Filter
          </Button>
        </div>
      </div>

      <div
        className={
          contentClassName ??
          "grid grid-cols-1 items-stretch gap-4 px-6 pb-4 pt-4 sm:grid-cols-2 xl:grid-cols-3"
        }
      >
        {children}
      </div>
    </Card>
  );
}
