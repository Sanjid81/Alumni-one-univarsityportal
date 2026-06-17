/**
 * @typedef {object} EventEditFormPanelProps
 * @property {EventEditForm} initialForm
 */

"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormSection, PickerField, SelectField, TextField, } from "@/components/ui/form-field";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { EventEditPreviewSidebar } from "@/features/event-center/components/event-edit-preview-sidebar";
import Swal from "sweetalert2";

export function EventEditFormPanel({ initialForm }) {
    const router = useRouter();
    const [form, setForm] = useState(initialForm);
    function updateField(key, value) {
        setForm((current) => ({ ...current, [key]: value }));
    }
    function handleSave() {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("custom_events");
            let parsed = [];
            if (stored) {
                try {
                    parsed = JSON.parse(stored);
                } catch (e) {
                    // ignore
                }
            }

            const index = parsed.findIndex((e) => e.id === form.id);
            const updatedEvent = {
                id: form.id,
                imageSrc: form.previewImageSrc,
                heroImageSrc: form.previewImageSrc,
                tab: "active",
                category: form.eventCategory,
                urgencyLabel: form.eventStatus,
                title: form.eventTitle,
                date: form.date,
                time: form.previewTime || `${form.startTime} ~ ${form.endTime}`,
                location: `${form.venueName}, ${form.address}`,
                rsvpCount: form.registrationTotal || 0,
                
                statusLabel: form.eventStatus,
                summary: `${form.date} - ${form.previewTime || `${form.startTime} ~ ${form.endTime}`} - ${form.venueName}`,
                startAt: form.startAt || new Date().toISOString(),
                endAt: form.startAt || new Date().toISOString(),
                locationName: form.venueName,
                locationAddress: form.address,
                mapUrl: "https://maps.google.com",
                audiencePrimary: form.audienceType,
                audienceSecondary: form.audienceNote || "",
                organiser: form.organiser,
                eventMode: form.eventMode,
                createdBy: form.createdBy || "University Admin",
                about: form.description,
                countdown: {
                    days: "02",
                    hours: "08",
                    minutes: "30",
                    seconds: "00",
                },
                registrationTotal: form.registrationTotal || 0,
                registrantAvatars: form.registrantAvatars || [],
                shareUrl: form.shareUrl || `https://alumni.bracu.ac.bd/events/${form.id}`,
            };

            if (index !== -1) {
                parsed[index] = updatedEvent;
            } else {
                parsed.push(updatedEvent);
            }

            localStorage.setItem("custom_events", JSON.stringify(parsed));
        }

        Swal.fire({
            title: "Saved!",
            text: "Changes saved successfully!",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        }).then(() => {
            router.push(`/event-center/${form.id}`);
            if (typeof window !== "undefined") {
                window.dispatchEvent(new Event("storage"));
            }
        });
    }
    return (<div className="flex flex-col gap-5 xl:flex-row xl:items-start">
      <div className="min-w-0 flex-1 rounded-md bg-white p-8">
        <div className="flex flex-col gap-8">
          <Link href={`/event-center/${form.id}`} className="inline-flex w-fit items-center gap-2 text-button-1 text-gray-10 transition-colors hover:text-gray-10/80">
            <ArrowLeft className="size-icon-md" strokeWidth={1.5} aria-hidden/>
            Back to Event Details
          </Link>

          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h1 className="text-title-1 text-gray-10">{form.pageTitle}</h1>
              <p className="text-body-1 text-gray-5">{form.pageSummary}</p>
            </div>

            <div className="flex flex-col gap-4">
              <FormSection title="Basic Information">
                <div className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <TextField label="Event Title" required value={form.eventTitle} onChange={(event) => updateField("eventTitle", event.target.value)}/>
                    <SelectField label="Event Status" required value={form.eventStatus} onChange={(value) => updateField("eventStatus", value)}/>
                  </div>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <SelectField label="Event Category" required value={form.eventCategory} onChange={(value) => updateField("eventCategory", value)}/>
                    <SelectField label="Organiser" required value={form.organiser} onChange={(value) => updateField("organiser", value)}/>
                  </div>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <SelectField label="Event Mode" required value={form.eventMode} onChange={(value) => updateField("eventMode", value)}/>
                    <TextField label="Contact Name" required value={form.contactName} onChange={(event) => updateField("contactName", event.target.value)}/>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Date & Time">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end">
                  <PickerField label="Date" required value={form.date} icon={<Calendar className="size-icon-md" strokeWidth={1.5}/>} onChange={(event) => updateField("date", event.target.value)} className="lg:flex-1"/>
                  <div className="flex flex-1 items-end gap-3">
                    <PickerField label="Time (Start Time)" required value={form.startTime} icon={<Clock className="size-icon-md" strokeWidth={1.5}/>} onChange={(event) => updateField("startTime", event.target.value)} className="flex-1"/>
                    <span className="pb-3 text-button-1 text-gray-10">~</span>
                    <PickerField label="Time (End Time)" required value={form.endTime} icon={<Clock className="size-icon-md" strokeWidth={1.5}/>} onChange={(event) => updateField("endTime", event.target.value)} className="flex-1"/>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Location">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <TextField label="Venue Name" required value={form.venueName} onChange={(event) => updateField("venueName", event.target.value)}/>
                  <TextField label="Address" required value={form.address} onChange={(event) => updateField("address", event.target.value)}/>
                </div>
              </FormSection>

              <FormSection title="Audience">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <TextField label="Audience Type" required value={form.audienceType} onChange={(event) => updateField("audienceType", event.target.value)}/>
                  <TextField label="Additional Note(Optional)" value={form.audienceNote} onChange={(event) => updateField("audienceNote", event.target.value)}/>
                </div>
              </FormSection>

              <FormSection title="Event Description">
                <RichTextEditor required value={form.description} onChange={(value) => updateField("description", value)}/>
              </FormSection>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <Link href={`/event-center/${form.id}`} className="inline-flex items-center justify-center rounded-md border border-border bg-white px-4 py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey">
              Cancel
            </Link>
            <Button type="button" onClick={handleSave}>
              <Save className="size-icon-md" strokeWidth={1.5}/>
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <EventEditPreviewSidebar form={form}/>
    </div>);
}
