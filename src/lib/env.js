import { z } from "zod";
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]),
    NEXT_PUBLIC_APP_URL: z.string().url().optional(),
});
function parseEnv() {
    const result = envSchema.safeParse({
        NODE_ENV: process.env.NODE_ENV,
        NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    });
    if (!result.success) {
        const formatted = result.error.flatten().fieldErrors;
        throw new Error(`Invalid environment variables:\n${JSON.stringify(formatted, null, 2)}`);
    }
    return result.data;
}
export const env = parseEnv();
