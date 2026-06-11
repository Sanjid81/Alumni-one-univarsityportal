import { describe, expect, it } from "vitest";
import { buildPageRange } from "@/components/ui/pagination";
describe("buildPageRange", () => {
    it("returns all pages when total is five or fewer", () => {
        expect(buildPageRange(1, 3)).toEqual([1, 2, 3]);
    });
    it("centers the current page in a five-page window", () => {
        expect(buildPageRange(5, 10)).toEqual([3, 4, 5, 6, 7]);
    });
    it("does not exceed total pages", () => {
        expect(buildPageRange(9, 10)).toEqual([6, 7, 8, 9, 10]);
    });
});
