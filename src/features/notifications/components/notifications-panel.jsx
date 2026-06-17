"use client";
import { useMemo, useState, useEffect, useRef } from "react";
import { Eye, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/input";
import { NotificationItem } from "@/components/ui/notification-item";
import { Tabs } from "@/components/ui/tabs";
import { isParamValue, useUrlParam } from "@/hooks/use-url-param";
import { cn } from "@/lib/cn";

const categories = [
    { value: "all", label: "All Categories" },
    { value: "event", label: "Events" },
    { value: "career", label: "Careers" },
    { value: "directory", label: "Directory" },
    { value: "system", label: "System Updates" }
];

export function NotificationsPanel({ initialNotifications, tabs, }) {
    const [items, setItems] = useState(initialNotifications);
    const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "all");
    const [search, setSearch] = useUrlParam("q", "");
    const [selectedCategory, setSelectedCategory] = useUrlParam("category", "all");
    const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
    const filterDropdownRef = useRef(null);

    useEffect(() => {
        if (!isFilterDropdownOpen) return;
        const handleOutsideClick = (e) => {
            if (filterDropdownRef.current && !filterDropdownRef.current.contains(e.target)) {
                setIsFilterDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isFilterDropdownOpen]);

    const tabValues = tabs.map((tab) => tab.value);
    const activeTab = isParamValue(activeTabRaw, tabValues)
        ? activeTabRaw
        : "all";

    const filteredNotifications = useMemo(() => {
        const query = search.trim().toLowerCase();
        return items.filter((notification) => {
            const matchesTab = activeTab === "all" ||
                (activeTab === "unread" && notification.isUnread) ||
                (activeTab === "mentioned" && notification.isMention);
            
            const matchesCategory = selectedCategory === "all" ||
                (selectedCategory === "event" && (notification.iconType === "calendar" || notification.iconType === "users")) ||
                (selectedCategory === "career" && notification.iconType === "briefcase") ||
                (selectedCategory === "directory" && notification.iconType === "avatar") ||
                (selectedCategory === "system" && (notification.iconType === "settings" || notification.iconType === "upload"));

            const matchesSearch = query.length === 0 ||
                notification.title.toLowerCase().includes(query) ||
                notification.description.toLowerCase().includes(query);
            
            return matchesTab && matchesCategory && matchesSearch;
        });
    }, [activeTab, items, search, selectedCategory]);

    function markAllAsRead() {
        setItems((current) => current.map((notification) => ({ ...notification, isUnread: false })));
    }

    return (<div className="rounded-md bg-white p-8">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-3">
            <h1 className="text-title-1 text-gray-10">Notifications</h1>
            <p className="text-body-1 text-gray-5">
              Stay updated with your latest activity.
            </p>
          </div>
          <Button variant="secondary" className="shrink-0 border bg-white" onClick={markAllAsRead}>
            <Eye className="size-icon-md" strokeWidth={1.5}/>
            Mark All As Read
          </Button>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs options={tabs} value={activeTab} onChange={setActiveTabRaw}/>
          <div className="flex items-center gap-4">
            <SearchInput placeholder="Search notifications..." value={search} onChange={(event) => setSearch(event.target.value)} className="w-full min-w-[280px] lg:w-[400px]"/>
            
            <div ref={filterDropdownRef} className="relative shrink-0">
              <Button 
                variant="secondary" 
                onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                className="flex items-center gap-2 cursor-pointer border bg-white text-nowrap"
              >
                <Filter className="size-icon-md" strokeWidth={1.5}/>
                {selectedCategory === "all" ? "Filter" : `Filter: ${categories.find(c => c.value === selectedCategory)?.label}`}
              </Button>
              
              {isFilterDropdownOpen && (
                <div className="absolute right-0 top-full z-20 mt-1 min-w-[180px] rounded-md border border-border bg-white p-1.5 shadow-menu text-body-3 text-gray-7">
                  {categories.map((cat) => (
                    <button 
                      key={cat.value}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.value);
                        setIsFilterDropdownOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center px-3 py-2 text-left rounded-sm transition-colors cursor-pointer w-full text-nowrap",
                        selectedCategory === cat.value 
                          ? "bg-accent-blue/10 text-accent-blue font-medium" 
                          : "hover:bg-neutral-grey hover:text-gray-10"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-md border border-border p-5">
          <div className="flex flex-col">
            {filteredNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2.5 py-12 text-gray-5">
                <Filter className="size-10 opacity-30 text-gray-5" strokeWidth={1.2} />
                <p className="text-body-1 font-semibold text-center">No notifications found.</p>
              </div>
            ) : (
              filteredNotifications.map((notification, index) => (<div key={notification.id}>
                <NotificationItem notification={notification}/>
                {index < filteredNotifications.length - 1 && (<hr className="border-border"/>)}
              </div>))
            )}
          </div>
        </div>
      </div>
    </div>);
}
