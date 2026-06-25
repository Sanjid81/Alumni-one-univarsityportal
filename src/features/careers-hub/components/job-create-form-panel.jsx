/**
 * @typedef {object} JobCreateFormPanelProps
 * @property {JobCreateForm} initialForm
 */

"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldLabel, FormSection, PickerField, SelectField, TextField, } from "@/components/ui/form-field";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { JobCreatePreviewSidebar } from "@/features/careers-hub/components/job-create-preview-sidebar";
import Swal from "sweetalert2";

export function JobCreateFormPanel({ initialForm }) {
    const router = useRouter();
    const [form, setForm] = useState(initialForm);
    function updateField(key, value) {
        setForm((current) => ({ ...current, [key]: value }));
    }
    function handlePublish() {
        const newJob = {
            id: `job-${Date.now()}`,
            logoSrc: "",
            companyName: form.companyName || "",
            title: form.jobTitle || "Job Title",
            level: "entry-level",
            employmentType: form.jobType.toLowerCase().includes("part") ? "part-time" : "full-time",
            jobType: form.jobType || "Full Time",
            jobMode: form.jobMode || "On-Site",
            description: form.description || "",
            salary: {
                type: "fixed",
                amount: form.salaryFixed ? (
                    Number.parseFloat(form.salaryFixed) >= 1000 
                        ? `${Math.round(Number.parseFloat(form.salaryFixed) / 1000)}K` 
                        : form.salaryFixed
                ) : "Negotiable"
            },
            applyText: form.applyText || "View More",
            applyLink: form.applyLink || ""
        };

        if (typeof window !== "undefined") {
            const storedJobs = localStorage.getItem("jobs_data");
            const currentJobs = storedJobs ? JSON.parse(storedJobs) : [];
            localStorage.setItem("jobs_data", JSON.stringify([newJob, ...currentJobs]));
        }

        Swal.fire({
            title: "Published!",
            text: "Job published successfully!",
            icon: "success",
            timer: 1500,
            showConfirmButton: false
        }).then(() => {
            router.push("/careers-hub");
        });
    }
    return (<div className="flex flex-col gap-5 xl:flex-row xl:items-start">
      <div className="min-w-0 flex-1 rounded-md bg-white p-3 md:p-8">
        <div className="flex flex-col gap-8">
          <Link href="/careers-hub" className="inline-flex w-fit items-center gap-2 text-button-1 text-gray-10 transition-colors hover:text-gray-10/80">
            <ArrowLeft className="size-icon-md" strokeWidth={1.5} aria-hidden/>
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
                    <TextField label="Company Name" required placeholder="Enter company name" value={form.companyName} onChange={(event) => updateField("companyName", event.target.value)}/>
                    <TextField label="Designation" required placeholder="Enter job designation" value={form.designation} onChange={(event) => updateField("designation", event.target.value)}/>
                  </div>
                  <TextField label="Job Title" required placeholder="Enter job title" value={form.jobTitle} onChange={(event) => updateField("jobTitle", event.target.value)}/>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <SelectField label="Job Mode" required value={form.jobMode} onChange={(value) => updateField("jobMode", value)}>
                      <option value="" disabled>Select one</option>
                      <option value="On-Site">On-Site</option>
                      <option value="Remote">Remote</option>
                      <option value="Hybrid">Hybrid</option>
                    </SelectField>
                    <PickerField type="date" label="Deadline" required placeholder="Enter deadline" value={form.deadline} icon={<Calendar className="size-icon-md" strokeWidth={1.5}/>} onChange={(event) => updateField("deadline", event.target.value)} onClick={(event) => event.target.showPicker?.()}/>
                  </div>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <SelectField label="Job Type" required value={form.jobType} onChange={(value) => updateField("jobType", value)}>
                      <option value="" disabled>Select one</option>
                      <option value="Entry Level">Entry Level</option>
                      <option value="Full Time">Full Time</option>
                      <option value="Part Time">Part Time</option>
                    </SelectField>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Salary">
                <div className="max-w-[461px]">
                  <div className="flex flex-col gap-2">
                    <FieldLabel required>Fixed</FieldLabel>
                    <div className="flex items-center rounded-md border border-border bg-white px-4 py-3">
                      <span className="text-card-title-2 text-gray-10">৳</span>
                      <input value={form.salaryFixed} placeholder="Enter salary amount" onChange={(event) => updateField("salaryFixed", event.target.value)} className="ml-2 w-full bg-transparent text-card-title-2 text-gray-10 focus:outline-none" aria-label="Fixed salary"/>
                    </div>
                  </div>
                </div>
              </FormSection>

              <FormSection title="Apply Button Settings">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <TextField label="Button Text" placeholder="View More" value={form.applyText} onChange={(event) => updateField("applyText", event.target.value)}/>
                  <TextField label="Button URL" required placeholder="Enter URL" value={form.applyLink} onChange={(event) => updateField("applyLink", event.target.value)}/>
                </div>
              </FormSection>

              <FormSection title="Event Description">
                <RichTextEditor required value={form.description} onChange={(value) => updateField("description", value)}/>
              </FormSection>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <Link href="/careers-hub" className="inline-flex items-center justify-center rounded-md border border-border bg-white px-4 py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey">
              Cancel
            </Link>
            <Button type="button" onClick={handlePublish}>
              <Send className="size-icon-md" strokeWidth={1.5}/>
              Publish Job
            </Button>
          </div>
        </div>
      </div>

      <JobCreatePreviewSidebar />
    </div>);
}
