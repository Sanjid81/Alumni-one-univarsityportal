const levelMap = {
    "Entry Level": "entry-level",
    Intermediate: "intermediate",
    Expert: "expert",
};
export function formatSalaryPreview(amount) {
    const numeric = Number.parseFloat(amount.replace(/,/g, ""));
    if (Number.isNaN(numeric)) {
        return amount;
    }
    if (numeric >= 1000) {
        return `${Math.round(numeric / 1000)}K`;
    }
    return amount;
}
export function jobCreateFormToPreview(form) {
    return {
        id: "preview",
        logoSrc: form.logoSrc,
        companyName: form.companyName || "Company",
        title: form.jobTitle,
        level: levelMap[form.jobLevel] ?? "entry-level",
        employmentType: form.jobType.toLowerCase().includes("part")
            ? "part-time"
            : "full-time",
        jobType: form.jobType,
        jobMode: form.jobMode,
        description: form.description.trim() || form.previewDescription,
        salary: {
            type: "fixed",
            amount: formatSalaryPreview(form.salaryFixed),
        },
        applyText: form.applyText,
        applyLink: form.applyLink,
    };
}
