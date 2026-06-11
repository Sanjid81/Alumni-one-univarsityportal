"use client";

import { useMemo, useState } from "react";
import { Eye, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/input";
import { NotificationItem } from "@/components/ui/notification-item";
import { Tabs } from "@/components/ui/tabs";
import { isParamValue, useUrlParam } from "@/hooks/use-url-param";
import type {
  NotificationRecord,
  NotificationTab,
  NotificationTabOption,
} from "@/features/notifications/types";

interface NotificationsPanelProps {
  initialNotifications: NotificationRecord[];
  tabs: NotificationTabOption[];
}

export function NotificationsPanel({
  initialNotifications,
  tabs,
}: NotificationsPanelProps) {
  const [items, setItems] = useState(initialNotifications);
  const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "all");
  const [search, setSearch] = useUrlParam("q", "");

  const tabValues = tabs.map((tab) => tab.value);
  const activeTab: NotificationTab = isParamValue(activeTabRaw, tabValues)
    ? activeTabRaw
    : "all";

  const filteredNotifications = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((notification) => {
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "unread" && notification.isUnread) ||
        (activeTab === "mentioned" && notification.isMention);

      const matchesSearch =
        query.length === 0 ||
        notification.title.toLowerCase().includes(query) ||
        notification.description.toLowerCase().includes(query);

      return matchesTab && matchesSearch;
    });
  }, [activeTab, items, search]);

  function markAllAsRead() {
    setItems((current) =>
      current.map((notification) => ({ ...notification, isUnread: false })),
    );
  }

  return (
    <div className="rounded-md bg-white p-8">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-3">
            <h1 className="text-title-1 text-gray-10">Notifications</h1>
            <p className="text-body-1 text-gray-5">
              Stay updated with your latest activity.
            </p>
          </div>
          <Button
            variant="secondary"
            className="shrink-0 border bg-white"
            onClick={markAllAsRead}
          >
            <Eye className="size-icon-md" strokeWidth={1.5} />
            Mark All As Read
          </Button>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs
            options={tabs}
            value={activeTab}
            onChange={setActiveTabRaw}
          />
          <div className="flex items-center gap-4">
            <SearchInput
              placeholder="Search notifications..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full min-w-[280px] lg:w-[400px]"
            />
            <Button variant="secondary" className="shrink-0 border bg-white">
              <Filter className="size-icon-md" strokeWidth={1.5} />
              Filter
            </Button>
          </div>
        </div>

        <div className="rounded-md border border-border p-5">
          <div className="flex flex-col">
            {filteredNotifications.map((notification, index) => (
              <div key={notification.id}>
                <NotificationItem notification={notification} />
                {index < filteredNotifications.length - 1 && (
                  <hr className="border-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
