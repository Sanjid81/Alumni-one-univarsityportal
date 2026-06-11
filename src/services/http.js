/**
 * @typedef {object} RequestOptions
 * @property {z.ZodType<T>} schema
 * @property {RequestInit} init [optional]
 */

import { z } from "zod";
import { ApiError } from "@/services/api-error";
export async function fetchJson(url, { schema, init }) {
    const response = await fetch(url, init);
    if (!response.ok) {
        throw new ApiError(`Request failed: ${response.statusText}`, response.status);
    }
    const json = await response.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
        throw new ApiError("Invalid response shape", response.status, "INVALID_JSON");
    }
    return parsed.data;
}
