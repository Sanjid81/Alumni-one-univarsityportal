import type { JobCreateForm, JobRecord } from "@/features/careers-hub/types";

const levelMap: Record<string, JobRecord["level"]> = {
  "Entry Level": "entry-level",
  Intermediate: "intermediate",
  Expert: "expert",
};

export function formatSalaryPreview(amount: string): string {
  const numeric = Number.parseFloat(amount.replace(/,/g, ""));
  if (Number.isNaN(numeric)) {
    return amount;
  }
  if (numeric >= 1000) {
    return `${Math.round(numeric / 1000)}K`;
  }
  return amount;
}

export function jobCreateFormToPreview(form: JobCreateForm): JobRecord {
  return {
    id: "preview",
    logoSrc: form.logoSrc,
    companyName: form.companyName || "Company",
    title: form.jobTitle,
    level: levelMap[form.jobLevel] ?? "entry-level",
    employmentType: form.jobType.toLowerCase().includes("part")
      ? "part-time"
      : "full-time",
    description: form.description.trim() || form.previewDescription,
    salary: {
      type: "fixed",
      amount: formatSalaryPreview(form.salaryFixed),
    },
  };
}
