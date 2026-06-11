import { describe, expect, it } from "vitest";
import { cn } from "@/lib/cn";
describe("cn", () => {
    it("merges conditional class names", () => {
        expect(cn("px-2", false && "hidden", "py-1")).toBe("px-2 py-1");
    });
    it("resolves conflicting tailwind utilities", () => {
        expect(cn("px-2", "px-4")).toBe("px-4");
    });
});
