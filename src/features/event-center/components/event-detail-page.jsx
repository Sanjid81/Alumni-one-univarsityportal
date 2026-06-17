"use client";

import { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getEventDetail } from "@/features/event-center/api";
import { EventDetailHero } from "@/features/event-center/components/event-detail-hero";
import { EventDetailsPanel } from "@/features/event-center/components/event-details-panel";
import { EventDetailSidebar } from "@/features/event-center/components/event-detail-sidebar";

export function EventDetailPage({ id }) {
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("custom_events");
            if (stored) {
                try {
                    const parsed = JSON.parse(stored);
                    const found = parsed.find((e) => e.id === id);
                    if (found) {
                        setEvent(found);
                        setLoading(false);
                        return;
                    }
                } catch (err) {
                    // ignore
                }
            }
        }

        getEventDetail(id).then((data) => {
            setEvent(data);
            setLoading(false);
        }).catch(() => {
            setLoading(false);
        });
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center text-gray-5">
                <span className="animate-pulse font-medium text-body-1">Loading event details...</span>
            </div>
        );
    }

    if (!event) {
        notFound();
    }

    return (<div className="flex flex-col gap-5 pb-6">
      <div className="px-6 pt-8">
        <Breadcrumbs items={[
            { label: "Event Center", href: "/event-center" },
            { label: "Events", href: "/event-center" },
            { label: event.id },
        ]}/>
      </div>

      <div className="flex flex-col gap-5 px-6">
        <EventDetailHero event={event}/>

        <div className="flex flex-col gap-5 xl:flex-row xl:items-start">
          <div className="min-w-0 flex-1">
            <EventDetailsPanel event={event}/>
          </div>
          <EventDetailSidebar event={event}/>
        </div>
      </div>
    </div>);
}
