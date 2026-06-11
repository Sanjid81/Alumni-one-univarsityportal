import { z } from "zod";
import { ApiError } from "@/services/api-error";

interface RequestOptions<T> {
  schema: z.ZodType<T>;
  init?: RequestInit;
}

export async function fetchJson<T>(
  url: string,
  { schema, init }: RequestOptions<T>,
): Promise<T> {
  const response = await fetch(url, init);

  if (!response.ok) {
    throw new ApiError(
      `Request failed: ${response.statusText}`,
      response.status,
    );
  }

  const json: unknown = await response.json();
  const parsed = schema.safeParse(json);

  if (!parsed.success) {
    throw new ApiError("Invalid response shape", response.status, "INVALID_JSON");
  }

  return parsed.data;
}
