/**
 * @typedef {object} EventsGridProps
 * @property {EventTabOption[]} tabs
 * @property {EventRecord[]} events
 */

"use client";
import { useMemo, useState, useEffect } from "react";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { EventCard } from "@/components/ui/event-card";
import { useUrlParam } from "@/hooks/use-url-param";
import { ChevronDown, Calendar } from "lucide-react";
import { EventCenterHeader } from "@/features/event-center/components/event-center-header";
import { EventStatCardsRow } from "@/features/event-center/components/event-stat-cards-row";

export function EventsGrid({ events, stats }) {
    const [eventsList, setEventsList] = useState(events);
    const [search, setSearch] = useUrlParam("q", "");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedAudience, setSelectedAudience] = useState("all");
    const [selectedLocation, setSelectedLocation] = useState("all");
    const [selectedDate, setSelectedDate] = useState(() => new Date());

    useEffect(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("custom_events");
            if (stored) {
                try {
                    const parsed = JSON.parse(stored);
                    setEventsList((prev) => {
                        const existingIds = new Set(prev.map(e => e.id));
                        const filtered = parsed.filter(e => !existingIds.has(e.id));
                        return [...filtered, ...prev];
                    });
                } catch (e) {
                    // ignore
                }
            }

            window.addEvent = (newEvent) => {
                setEventsList((prev) => {
                    const updated = [newEvent, ...prev];
                    const storedEvents = JSON.parse(localStorage.getItem("custom_events") || "[]");
                    localStorage.setItem("custom_events", JSON.stringify([newEvent, ...storedEvents]));
                    return updated;
                });
            };
        }
        return () => {
            if (typeof window !== "undefined") {
                delete window.addEvent;
            }
        };
    }, []);

    const categories = useMemo(() => {
        const uniqueCategories = new Set();
        eventsList.forEach((event) => {
            if (event.category) {
                const cat = event.category.trim();
                if (cat) uniqueCategories.add(cat);
            }
        });
        return Array.from(uniqueCategories);
    }, [eventsList]);

    const locations = useMemo(() => {
        const uniqueLocations = new Set();
        eventsList.forEach((event) => {
            if (event.location) {
                const shortLoc = event.location.split(",")[0].trim();
                if (shortLoc) uniqueLocations.add(shortLoc);
            }
        });
        return Array.from(uniqueLocations);
    }, [eventsList]);

    const audiences = useMemo(() => {
        const uniqueAudiences = new Set();
        eventsList.forEach((event) => {
            if (event.audience) {
                const aud = event.audience.trim();
                if (aud) uniqueAudiences.add(aud);
            } else if (event.audienceType) {
                const aud = event.audienceType.trim();
                if (aud) uniqueAudiences.add(aud);
            }
        });
        const list = Array.from(uniqueAudiences);
        if (list.length === 0) {
            return ["Alumni", "Students", "Faculty"];
        }
        return list;
    }, [eventsList]);

    const filteredEvents = useMemo(() => {
        const query = search.trim().toLowerCase();
        return eventsList.filter((event) => {
            const matchesSearch = query.length === 0 ||
                event.title.toLowerCase().includes(query) ||
                event.location.toLowerCase().includes(query);
            
            const matchesCategory = selectedCategory === "all" || 
                event.category?.toLowerCase() === selectedCategory.toLowerCase();
            
            const matchesLocation = selectedLocation === "all" || 
                event.location?.toLowerCase().includes(selectedLocation.toLowerCase());
            
            const matchesAudience = selectedAudience === "all" || 
                event.audience?.toLowerCase() === selectedAudience.toLowerCase() ||
                event.audienceType?.toLowerCase() === selectedAudience.toLowerCase();

            return matchesSearch && matchesCategory && matchesLocation && matchesAudience;
        });
    }, [eventsList, search, selectedCategory, selectedLocation, selectedAudience]);

    const extraFilters = (
        <div className="grid max-[400px]:grid-cols-1 grid-cols-3 gap-2.5 w-full sm:flex sm:flex-wrap sm:items-center sm:w-auto">
            {/* Event Category Dropdown */}
            <div className="relative shrink-0 w-full sm:w-[145px]">
                <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="h-9 w-full rounded-md border border-border bg-white pl-3 pr-8 text-[13px] font-medium text-gray-7 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 cursor-pointer appearance-none"
                >
                    <option value="all">Event Category</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 pointer-events-none text-gray-5" strokeWidth={1.5} />
            </div>

            {/* Audience Dropdown */}
            <div className="relative shrink-0 w-full sm:w-[115px]">
                <select 
                    value={selectedAudience} 
                    onChange={(e) => setSelectedAudience(e.target.value)}
                    className="h-9 w-full rounded-md border border-border bg-white pl-3 pr-8 text-[13px] font-medium text-gray-7 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 cursor-pointer appearance-none"
                >
                    <option value="all">Audience</option>
                    {audiences.map((aud) => (
                        <option key={aud} value={aud}>{aud}</option>
                    ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 pointer-events-none text-gray-5" strokeWidth={1.5} />
            </div>

            {/* Location/Venue Dropdown */}
            <div className="relative shrink-0 w-full sm:w-[155px]">
                <select 
                    value={selectedLocation} 
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="h-9 w-full rounded-md border border-border bg-white pl-3 pr-8 text-[13px] font-medium text-gray-7 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 cursor-pointer appearance-none"
                >
                    <option value="all">Location/Venue</option>
                    {locations.map((loc) => (
                        <option key={loc} value={loc}>{loc}</option>
                    ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 pointer-events-none text-gray-5" strokeWidth={1.5} />
            </div>
        </div>
    );

    return (<div className="flex flex-col gap-6 pb-6">
      <EventCenterHeader selectedDate={selectedDate} onDateChange={setSelectedDate} />
      <div className="flex flex-col gap-5 px-2 lg:px-6">
        <EventStatCardsRow stats={stats}/>
        <FilterableGridShell title="All Events" extraFilters={extraFilters} search={search} onSearchChange={setSearch} searchPlaceholder="Search events by title or locations...">
          {filteredEvents.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center gap-2.5 py-16 text-gray-5">
              <Calendar className="size-10 opacity-30 text-gray-5" strokeWidth={1.2} />
              <p className="text-body-1 font-semibold">No events found.</p>
            </div>
          ) : (
            filteredEvents.map((event) => (<EventCard key={event.id} imageSrc={event.imageSrc} category={event.category} urgencyLabel={event.urgencyLabel} title={event.title} date={event.date} time={event.time} location={event.location} rsvpCount={event.rsvpCount} href={`/event-center/${event.id}`}/>))
          )}
        </FilterableGridShell>
      </div>
    </div>);
}
