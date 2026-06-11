/**
 * @typedef {z.infer<typeof alumniPersonSchema>} AlumniPersonDto
 */

import { z } from "zod";
export const alumniStatusSchema = z.enum(["pending", "active", "rejected"]);
export const alumniPersonSchema = z.object({
    id: z.string(),
    name: z.string(),
    phone: z.string(),
    email: z.string(),
    department: z.string(),
    graduationYear: z.string(),
    batch: z.string(),
    status: alumniStatusSchema,
});
export const alumniPersonListSchema = z.array(alumniPersonSchema);
