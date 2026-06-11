import { alumniPersonListSchema } from "@/types/schemas/alumni";
import type {
  AlumniStat,
  ApplicantTabOption,
  ApplicantsPagination,
} from "@/features/alumni/types";

export const applicantTabs: ApplicantTabOption[] = [
  { id: "tab-all", value: "all", label: "All Applications" },
  { id: "tab-pending", value: "pending", label: "Pending Application" },
  { id: "tab-active", value: "active", label: "Active" },
  { id: "tab-rejected", value: "rejected", label: "Rejected" },
];

export const alumniStats: AlumniStat[] = [
  {
    id: "stat-total-alumni",
    label: "Total Alumni",
    value: "3602",
    trend: "+30.4 %",
    trendDirection: "up",
    iconKey: "alumni",
    trendColor: "green",
  },
  {
    id: "stat-active-alumni",
    label: "Active Alumni",
    value: "602",
    trend: "-15.7 %",
    trendDirection: "down",
    iconKey: "active",
    trendColor: "red",
  },
  {
    id: "stat-pending-applications",
    label: "Pending Applications",
    value: "3602",
    trend: "+30.4 %",
    trendDirection: "up",
    iconKey: "pending",
    trendColor: "green",
  },
  {
    id: "stat-upcoming-events",
    label: "Upcoming Events",
    value: "3602",
    trend: "+30.4 %",
    trendDirection: "up",
    iconKey: "events",
    trendColor: "green",
  },
];

const pendingApplicantBase = {
  phone: "012 34567890",
  email: "BRACU Alumni Directory",
  department: "EEE",
  graduationYear: "2020",
  batch: "Batch 45",
  status: "pending" as const,
};

export const alumniApplicants = alumniPersonListSchema.parse([
  { id: "45454", name: "Sabbir Hosen", ...pendingApplicantBase },
  { id: "45455", name: "Moinul Hasan", ...pendingApplicantBase },
  { id: "45456", name: "Fatima Rahman", ...pendingApplicantBase },
  { id: "45457", name: "Karim Ahmed", ...pendingApplicantBase },
  { id: "45458", name: "Nadia Islam", ...pendingApplicantBase },
  { id: "45459", name: "Rafiq Hassan", ...pendingApplicantBase },
  { id: "45460", name: "Ayesha Khan", ...pendingApplicantBase },
  { id: "45461", name: "Imran Chowdhury", ...pendingApplicantBase },
  { id: "45462", name: "Sadia Akter", ...pendingApplicantBase },
  { id: "45463", name: "Tanvir Islam", ...pendingApplicantBase },
  { id: "45464", name: "Maliha Rahman", ...pendingApplicantBase },
  { id: "45465", name: "Hasan Mahmud", ...pendingApplicantBase },
]);

export const applicantsPagination: ApplicantsPagination = {
  total: 100,
  pageSize: 12,
};
