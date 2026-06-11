/**
 * @typedef {object} JobsGridProps
 * @property {JobTabOption[]} tabs
 * @property {JobRecord[]} jobs
 */

"use client";
import { useMemo } from "react";
import { FilterableGridShell } from "@/components/ui/filterable-grid-shell";
import { JobCard } from "@/components/ui/job-card";
import { isParamValue, useUrlParam } from "@/hooks/use-url-param";
function matchesTab(tab, level, employmentType) {
    if (tab === "all")
        return true;
    if (tab === "entry-level" || tab === "intermediate" || tab === "expert") {
        return level === tab;
    }
    return employmentType === tab;
}
export function JobsGrid({ tabs, jobs }) {
    const [activeTabRaw, setActiveTabRaw] = useUrlParam("tab", "all");
    const [search, setSearch] = useUrlParam("q", "");
    const tabValues = tabs.map((tab) => tab.value);
    const activeTab = isParamValue(activeTabRaw, tabValues)
        ? activeTabRaw
        : "all";
    const filteredJobs = useMemo(() => {
        const query = search.trim().toLowerCase();
        return jobs.filter((job) => {
            const matchesTabFilter = matchesTab(activeTab, job.level, job.employmentType);
            const matchesSearch = query.length === 0 ||
                job.title.toLowerCase().includes(query) ||
                job.companyName.toLowerCase().includes(query) ||
                job.description.toLowerCase().includes(query);
            return matchesTabFilter && matchesSearch;
        });
    }, [activeTab, jobs, search]);
    return (<FilterableGridShell tabs={tabs} activeTab={activeTab} onTabChange={setActiveTabRaw} search={search} onSearchChange={setSearch} searchPlaceholder="Search jobs by title or company...">
      {filteredJobs.map((job) => (<JobCard key={job.id} job={job}/>))}
    </FilterableGridShell>);
}
