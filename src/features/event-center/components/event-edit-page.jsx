"use client";

import { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getEventEditForm } from "@/features/event-center/api";
import { EventEditFormPanel } from "@/features/event-center/components/event-edit-form-panel";

export function EventEditPage({ id }) {
    const [form, setForm] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("custom_events");
            if (stored) {
                try {
                    const parsed = JSON.parse(stored);
                    const found = parsed.find((e) => e.id === id);
                    if (found) {
                        setForm({
                            id: found.id,
                            pageTitle: found.title,
                            pageSummary: found.summary,
                            eventTitle: found.title,
                            eventStatus: found.statusLabel,
                            eventCategory: found.category,
                            organiser: found.organiser,
                            eventMode: found.eventMode,
                            contactName: "Tareq Bin Ali",
                            date: found.date,
                            startAt: found.startAt,
                            startTime: "2:00 PM (GMT+6)",
                            endTime: "6:00 PM (GMT+6)",
                            previewTime: found.time,
                            venueName: found.locationName,
                            address: found.locationAddress,
                            audienceType: found.audiencePrimary,
                            audienceNote: found.audienceSecondary,
                            description: found.about,
                            visibility: "Public Event",
                            createdBy: found.createdBy,
                            previewImageSrc: found.heroImageSrc,
                            registrationTotal: found.registrationTotal,
                            registrantAvatars: found.registrantAvatars,
                            shareUrl: found.shareUrl,
                        });
                        setLoading(false);
                        return;
                    }
                } catch (e) {
                    // ignore
                }
            }
        }

        getEventEditForm(id).then((data) => {
            setForm(data);
            setLoading(false);
        }).catch(() => {
            setLoading(false);
        });
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center text-gray-5">
                <span className="animate-pulse font-medium text-body-1">Loading edit form...</span>
            </div>
        );
    }

    if (!form) {
        notFound();
    }

    return (<div className="flex flex-col gap-5 pb-6">
      <div className="px-6 pt-8">
        <Breadcrumbs items={[
            { label: "Event Center", href: "/event-center" },
            { label: "Events", href: "/event-center" },
            { label: form.id, href: `/event-center/${form.id}` },
            { label: "Edit" },
        ]}/>
      </div>

      <div className=" p-3 md:px-6">
        <EventEditFormPanel initialForm={form}/>
      </div>
    </div>);
}
