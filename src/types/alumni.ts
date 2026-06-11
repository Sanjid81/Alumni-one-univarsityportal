export type AlumniStatus = "pending" | "active" | "rejected";

export interface AlumniPerson {
  id: string;
  name: string;
  phone: string;
  email: string;
  department: string;
  graduationYear: string;
  batch: string;
  status: AlumniStatus;
}
