export type JobLevel = "entry-level" | "intermediate" | "expert";

export type EmploymentType = "full-time" | "part-time";

export type JobTab = "all" | JobLevel | EmploymentType;

export interface JobTabOption {
  id: string;
  value: JobTab;
  label: string;
}

export type JobSalary =
  | { type: "fixed"; amount: string }
  | { type: "negotiable"; label: string };

export interface JobRecord {
  id: string;
  logoSrc: string;
  companyName: string;
  title: string;
  level: JobLevel;
  employmentType: EmploymentType;
  description: string;
  salary: JobSalary;
}

export type CareersStatIconKey =
  | "active"
  | "members"
  | "governance"
  | "engagement";

export interface CareersStat {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  iconKey: CareersStatIconKey;
  trendColorClass: string;
  sparklineSrc: string;
}

export interface JobCreateForm {
  id: string;
  pageTitle: string;
  pageSummary: string;
  companyName: string;
  designation: string;
  jobTitle: string;
  jobLevel: string;
  jobMode: string;
  deadline: string;
  deadlineAt: string;
  jobType: string;
  salaryFixed: string;
  officeName: string;
  address: string;
  companyLogoOfficeName: string;
  description: string;
  logoSrc: string;
  previewDescription: string;
}
