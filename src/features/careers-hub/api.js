import { careersStats, defaultJobCreateForm, jobTabs, jobs, } from "@/data/careers";
export async function getCareersStats() {
    return careersStats;
}
export async function getJobTabs() {
    return jobTabs;
}
export async function getJobs() {
    return jobs;
}
export async function getDefaultJobCreateForm() {
    return defaultJobCreateForm;
}
