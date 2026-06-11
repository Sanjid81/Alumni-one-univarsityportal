import { alumniPersonListSchema } from "@/types/schemas/alumni";
import { alumniApplicants, alumniStats, applicantTabs, applicantsPagination, } from "@/data/alumni";
export async function getAlumniStats() {
    return alumniStats;
}
export async function getApplicants() {
    return alumniPersonListSchema.parse(alumniApplicants);
}
export async function getApplicantTabs() {
    return applicantTabs;
}
export async function getApplicantsPagination() {
    return applicantsPagination;
}
