import {
  careersStats,
  defaultJobCreateForm,
  jobTabs,
  jobs,
} from "@/features/careers-hub/data";
import type {
  CareersStat,
  JobCreateForm,
  JobRecord,
  JobTabOption,
} from "@/features/careers-hub/types";

export async function getCareersStats(): Promise<CareersStat[]> {
  return careersStats;
}

export async function getJobTabs(): Promise<JobTabOption[]> {
  return jobTabs;
}

export async function getJobs(): Promise<JobRecord[]> {
  return jobs;
}

export async function getDefaultJobCreateForm(): Promise<JobCreateForm> {
  return defaultJobCreateForm;
}
