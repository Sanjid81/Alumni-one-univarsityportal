/**
 * @typedef {object} ShareEventCardProps
 * @property {string} url
 * @property {string} className [optional]
 */

"use client";
import { Card } from "@/components/ui/card";
import { ShareEventField } from "@/components/ui/share-event-field";
export function ShareEventCard({ url, className }) {
    return (<Card className={className ?? "border border-border p-5"}>
      <div className="mb-5 flex flex-col gap-2">
        <h2 className="text-card-title-1 text-gray-10">Share Event</h2>
        <p className="text-body-1 text-gray-5">
          Organize and manage institutional events and RSVP tracking.
        </p>
      </div>
      <ShareEventField url={url}/>
    </Card>);
}
