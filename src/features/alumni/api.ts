import { alumniPersonListSchema } from "@/types/schemas/alumni";
import {
  alumniApplicants,
  alumniStats,
  applicantTabs,
  applicantsPagination,
} from "@/features/alumni/data";
import type {
  AlumniApplicant,
  AlumniStat,
  ApplicantTabOption,
  ApplicantsPagination,
} from "@/features/alumni/types";

export async function getAlumniStats(): Promise<AlumniStat[]> {
  return alumniStats;
}

export async function getApplicants(): Promise<AlumniApplicant[]> {
  return alumniPersonListSchema.parse(alumniApplicants);
}

export async function getApplicantTabs(): Promise<ApplicantTabOption[]> {
  return applicantTabs;
}

export async function getApplicantsPagination(): Promise<ApplicantsPagination> {
  return applicantsPagination;
}
