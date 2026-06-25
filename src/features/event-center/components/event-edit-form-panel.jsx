"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormSection, PickerField, SelectField, TextField } from "@/components/ui/form-field";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { EventEditPreviewSidebar } from "@/features/event-center/components/event-edit-preview-sidebar";
import Swal from "sweetalert2";
import { events as defaultEvents } from "@/data/events";

export function EventEditFormPanel({ initialForm }) {
  const router = useRouter();
  const [form, setForm] = useState({
    ...initialForm,
    eventStatus: initialForm.eventStatus || "Active",
    contactPhone: initialForm.contactPhone || "",
    contactEmail: initialForm.contactEmail || ""
  });
  const [customCategory, setCustomCategory] = useState(
    ["Career & Placement", "Homecoming", "Seminar & Panel", "Workshop"].includes(initialForm.eventCategory)
      ? ""
      : initialForm.eventCategory || ""
  );
  const [isOther, setIsOther] = useState(
    initialForm.eventCategory && !["Career & Placement", "Homecoming", "Seminar & Panel", "Workshop"].includes(initialForm.eventCategory)
  );

  // Collect dynamic categories
  const dynamicCategories = useMemo(() => {
    let list = ["Career & Placement", "Homecoming", "Seminar & Panel", "Workshop"];
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("custom_events");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          parsed.forEach(e => {
            if (e.category && !list.includes(e.category)) {
              list.push(e.category);
            }
          });
        } catch (err) {}
      }
    }
    return list;
  }, []);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSave() {
    const isOtherCategory = form.eventCategory === "Other" || isOther;
    const selectedCategory = isOtherCategory ? customCategory : form.eventCategory;

    if (
      !form.eventTitle?.trim() ||
      !selectedCategory?.trim() ||
      !form.organiser?.trim() ||
      !form.eventMode?.trim() ||
      !form.contactName?.trim() ||
      !form.date?.trim() ||
      !form.startTime?.trim() ||
      !form.endTime?.trim() ||
      !form.audienceType?.trim() ||
      !form.description?.trim()
    ) {
      Swal.fire({
        title: "Validation Error",
        text: "Please fill in all required fields marked with * (Event Title, Event Category, Organiser, Event Mode, Contact Name, Date, Time, Audience Type, and Description)",
        icon: "error",
        confirmButtonColor: "#4B5AF5",
      });
      return;
    }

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
        category: selectedCategory.trim(),
        urgencyLabel: form.eventStatus,
        title: form.eventTitle,
        date: form.date,
        time: form.previewTime || `${form.startTime} ~ ${form.endTime}`,
        location: "N/A", // Location removed
        rsvpCount: form.registrationTotal || 0,
        
        statusLabel: form.eventStatus,
        summary: `${form.date} - ${form.previewTime || `${form.startTime} ~ ${form.endTime}`}`,
        startAt: form.startAt || new Date().toISOString(),
        endAt: form.startAt || new Date().toISOString(),
        locationName: "N/A",
        locationAddress: "N/A",
        mapUrl: "https://maps.google.com",
        audiencePrimary: form.audienceType,
        audienceSecondary: form.audienceNote || "",
        organiser: form.organiser,
        eventMode: form.eventMode,
        createdBy: form.contactName,
        contactPhone: form.contactPhone || "",
        contactEmail: form.contactEmail || "",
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
      showConfirmButton: false,
    }).then(() => {
      router.push(`/event-center/${form.id}`);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("storage"));
      }
    });
  }

  return (
    <div className="flex flex-col gap-5 xl:flex-row xl:items-start">
      <div className="min-w-0 flex-1 rounded-md bg-white p-3 md:p-8">
        <div className="flex flex-col gap-8">
          <Link
            href={`/event-center/${form.id}`}
            className="inline-flex w-fit items-center gap-2 text-button-1 text-gray-10 transition-colors hover:text-gray-10/80"
          >
            <ArrowLeft className="size-icon-md" strokeWidth={1.5} aria-hidden />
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
                    <TextField
                      label="Event Title"
                      required
                      placeholder="Enter event title"
                      value={form.eventTitle}
                      onChange={(event) => updateField("eventTitle", event.target.value)}
                    />
                    <SelectField
                      label="Event Status"
                      required
                      value={form.eventStatus}
                      onChange={(value) => updateField("eventStatus", value)}
                    >
                      <option value="Active">Active</option>
                      <option value="Draft">Draft</option>
                      <option value="Cancelled">Cancelled</option>
                    </SelectField>
                  </div>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <SelectField
                        label="Event Category"
                        required
                        value={isOther ? "Other" : form.eventCategory}
                        onChange={(value) => {
                          if (value === "Other") {
                            setIsOther(true);
                            updateField("eventCategory", "Other");
                          } else {
                            setIsOther(false);
                            updateField("eventCategory", value);
                          }
                        }}
                      >
                        <option value="">Select one</option>
                        {dynamicCategories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                        <option value="Other">Other</option>
                      </SelectField>
                      {(form.eventCategory === "Other" || isOther) && (
                        <div className="mt-2 animate-in slide-in-from-top-2 duration-200">
                          <TextField
                            label="Custom Category"
                            required
                            placeholder="Enter custom category name"
                            value={customCategory}
                            onChange={(e) => setCustomCategory(e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                    <SelectField
                      label="Organiser"
                      required
                      value={form.organiser}
                      onChange={(value) => updateField("organiser", value)}
                    >
                      <option value="">Select one</option>
                      <option value="Office of Alumni Relations">Office of Alumni Relations</option>
                      <option value="Alumni Association">Alumni Association</option>
                      <option value="Student Union">Student Union</option>
                    </SelectField>
                  </div>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <SelectField
                      label="Event Mode"
                      required
                      value={form.eventMode}
                      onChange={(value) => updateField("eventMode", value)}
                    >
                      <option value="">Select one</option>
                      <option value="Physical">Physical</option>
                      <option value="Online">Online</option>
                      <option value="Hybrid">Hybrid</option>
                    </SelectField>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Date & Time">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end">
                  <PickerField
                    label="Date"
                    required
                    placeholder="Enter event date"
                    value={form.date}
                    icon={<Calendar className="size-icon-md" strokeWidth={1.5} />}
                    onChange={(event) => updateField("date", event.target.value)}
                    className="lg:flex-1"
                  />
                  <div className="flex flex-1 items-end gap-3">
                    <PickerField
                      label="Time (Start Time)"
                      required
                      placeholder="Enter start time"
                      value={form.startTime}
                      icon={<Clock className="size-icon-md" strokeWidth={1.5} />}
                      onChange={(event) => updateField("startTime", event.target.value)}
                      className="flex-1"
                    />
                    <span className="pb-3 text-button-1 text-gray-10">~</span>
                    <PickerField
                      label="Time (End Time)"
                      required
                      placeholder="Enter end time"
                      value={form.endTime}
                      icon={<Clock className="size-icon-md" strokeWidth={1.5} />}
                      onChange={(event) => updateField("endTime", event.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
              </FormSection>

              {/* Location section is removed */}

              <FormSection title="Audience">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <SelectField
                    label="Audience Type"
                    required
                    value={form.audienceType}
                    onChange={(value) => updateField("audienceType", value)}
                  >
                    <option value="">Select Audience</option>
                    <option value="Open to All Alumni">Open to All Alumni</option>
                    <option value="Undergraduates Only">Undergraduates Only</option>
                    <option value="Graduates Only">Graduates Only</option>
                    <option value="Faculty & Staff">Faculty & Staff</option>
                    <option value="By Invitation Only">By Invitation Only</option>
                  </SelectField>
                  <TextField
                    label="Additional Note (Optional)"
                    placeholder="Ex: Graduated before 2025"
                    value={form.audienceNote}
                    onChange={(event) => updateField("audienceNote", event.target.value)}
                  />
                </div>
              </FormSection>

              <FormSection title="Contact Information">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                  <TextField
                    label="Contact Name"
                    required
                    placeholder="Enter contact name"
                    value={form.contactName}
                    onChange={(event) => updateField("contactName", event.target.value)}
                  />
                  <TextField
                    label="Phone Number"
                    placeholder="Enter number"
                    value={form.contactPhone}
                    onChange={(event) => updateField("contactPhone", event.target.value)}
                  />
                  <TextField
                    label="Email"
                    type="email"
                    placeholder="Enter email"
                    value={form.contactEmail}
                    onChange={(event) => updateField("contactEmail", event.target.value)}
                  />
                </div>
              </FormSection>

              <FormSection title="Event Description">
                <RichTextEditor
                  required
                  value={form.description}
                  onChange={(value) => updateField("description", value)}
                />
              </FormSection>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <Link
              href={`/event-center/${form.id}`}
              className="inline-flex items-center justify-center rounded-md border border-border bg-white px-4 py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey"
            >
              Cancel
            </Link>
            <Button type="button" onClick={handleSave}>
              <Save className="size-icon-md" strokeWidth={1.5} />
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <EventEditPreviewSidebar
        form={{
          ...form,
          venueName: "",
          address: "Location Not Required",
          eventCategory: isOther ? customCategory : form.eventCategory
        }}
        onImageSelect={(file) => {
          const objectUrl = URL.createObjectURL(file);
          updateField("previewImageSrc", objectUrl);
        }}
      />
    </div>
  );
}
