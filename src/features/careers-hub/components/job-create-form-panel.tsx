"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Calendar, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FieldLabel,
  FormSection,
  PickerField,
  SelectField,
  TextField,
} from "@/components/ui/form-field";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { JobCreatePreviewSidebar } from "@/features/careers-hub/components/job-create-preview-sidebar";
import type { JobCreateForm } from "@/features/careers-hub/types";

interface JobCreateFormPanelProps {
  initialForm: JobCreateForm;
}

export function JobCreateFormPanel({ initialForm }: JobCreateFormPanelProps) {
  const [form, setForm] = useState(initialForm);

  function updateField<K extends keyof JobCreateForm>(
    key: K,
    value: JobCreateForm[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="flex flex-col gap-5 xl:flex-row xl:items-start">
      <div className="min-w-0 flex-1 rounded-md bg-white p-8">
        <div className="flex flex-col gap-8">
          <Link
            href="/careers-hub"
            className="inline-flex w-fit items-center gap-2 text-button-1 text-gray-10 transition-colors hover:text-gray-10/80"
          >
            <ArrowLeft className="size-icon-md" strokeWidth={1.5} aria-hidden />
            Back to Careers Hub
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
                      label="Company Name"
                      required
                      placeholder="Ex: GrameenPhone"
                      value={form.companyName}
                      onChange={(event) =>
                        updateField("companyName", event.target.value)
                      }
                    />
                    <TextField
                      label="Designation"
                      required
                      placeholder="Upcoming"
                      value={form.designation}
                      onChange={(event) =>
                        updateField("designation", event.target.value)
                      }
                    />
                  </div>
                  <TextField
                    label="Job Title"
                    required
                    value={form.jobTitle}
                    onChange={(event) =>
                      updateField("jobTitle", event.target.value)
                    }
                  />
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <SelectField
                      label="Job's Level"
                      required
                      value={form.jobLevel}
                      onChange={(value) => updateField("jobLevel", value)}
                    />
                    <SelectField
                      label="Job Mode"
                      required
                      value={form.jobMode}
                      onChange={(value) => updateField("jobMode", value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <PickerField
                      label="Deadline"
                      required
                      value={form.deadline}
                      icon={<Calendar className="size-icon-md" strokeWidth={1.5} />}
                      onChange={(event) =>
                        updateField("deadline", event.target.value)
                      }
                    />
                    <SelectField
                      label="Job Type"
                      required
                      value={form.jobType}
                      onChange={(value) => updateField("jobType", value)}
                    />
                  </div>
                </div>
              </FormSection>

              <FormSection title="Salary">
                <div className="max-w-[461px]">
                  <div className="flex flex-col gap-2">
                    <FieldLabel required>Fixed</FieldLabel>
                    <div className="flex items-center rounded-md border border-border bg-white px-4 py-3">
                      <span className="text-card-title-2 text-gray-10">৳</span>
                      <input
                        value={form.salaryFixed}
                        onChange={(event) =>
                          updateField("salaryFixed", event.target.value)
                        }
                        className="ml-2 w-full bg-transparent text-card-title-2 text-gray-10 focus:outline-none"
                        aria-label="Fixed salary"
                      />
                    </div>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Location">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <TextField
                    label="Office Name"
                    value={form.officeName}
                    onChange={(event) =>
                      updateField("officeName", event.target.value)
                    }
                  />
                  <TextField
                    label="Address"
                    value={form.address}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                  />
                </div>
              </FormSection>

              <FormSection title="Company Logo">
                <div className="max-w-[461px]">
                  <TextField
                    label="Office Name"
                    value={form.companyLogoOfficeName}
                    onChange={(event) =>
                      updateField("companyLogoOfficeName", event.target.value)
                    }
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
              href="/careers-hub"
              className="inline-flex items-center justify-center rounded-md border border-border bg-white px-4 py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey"
            >
              Cancel
            </Link>
            <Button type="button">
              <Send className="size-icon-md" strokeWidth={1.5} />
              Publish Job
            </Button>
          </div>
        </div>
      </div>

      <JobCreatePreviewSidebar
        form={form}
        onLogoSelect={(file) => {
          const objectUrl = URL.createObjectURL(file);
          updateField("logoSrc", objectUrl);
        }}
      />
    </div>
  );
}
