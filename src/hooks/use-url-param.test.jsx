import { renderHook, act } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { useUrlParam, useUrlPageParam } from "./use-url-param";

const mockPush = vi.fn();
let mockSearchParams = new URLSearchParams();
let searchParamsObj = {
    get: (key) => mockSearchParams.get(key),
    toString: () => mockSearchParams.toString(),
};

// Simulate Next.js navigation: when router.push is called,
// the search params change and a new searchParams object is created.
mockPush.mockImplementation((url) => {
    const queryIndex = url.indexOf("?");
    const query = queryIndex !== -1 ? url.slice(queryIndex + 1) : "";
    mockSearchParams = new URLSearchParams(query);
    searchParamsObj = {
        get: (key) => mockSearchParams.get(key),
        toString: () => mockSearchParams.toString(),
    };
});

vi.mock("next/navigation", () => {
    return {
        useRouter: () => ({
            push: mockPush,
        }),
        usePathname: () => "/test-path",
        useSearchParams: () => searchParamsObj,
    };
});

describe("use-url-param hooks", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        mockPush.mockClear();
        mockSearchParams = new URLSearchParams();
        searchParamsObj = {
            get: (key) => mockSearchParams.get(key),
            toString: () => mockSearchParams.toString(),
        };
    });

    it("should initialize with default value when no param is present", () => {
        const { result } = renderHook(() => useUrlParam("tab", "all"));
        expect(result.current[0]).toBe("all");
    });

    it("should batch synchronous parameter updates into a single push", () => {
        const { result: tabHook } = renderHook(() => useUrlParam("tab", "all"));
        const { result: pageHook } = renderHook(() => useUrlPageParam("page", 1));

        act(() => {
            tabHook.current[1]("pending");
            pageHook.current[1](1); // Reset page parameter (deletes since it is default 1)
        });

        // Values should update in React state immediately
        expect(tabHook.current[0]).toBe("pending");
        expect(pageHook.current[0]).toBe(1);

        // Router push shouldn't have been called yet because it is queued
        expect(mockPush).not.toHaveBeenCalled();

        // Fast-forward timers
        act(() => {
            vi.runAllTimers();
        });

        // Should have merged the updates and pushed once
        expect(mockPush).toHaveBeenCalledTimes(1);
        expect(mockPush).toHaveBeenCalledWith("/test-path?tab=pending");
    });

    it("should debounce search updates by 300ms", () => {
        const { result } = renderHook(() => useUrlParam("q", ""));

        act(() => {
            result.current[1]("a");
        });
        expect(result.current[0]).toBe("a");

        act(() => {
            vi.advanceTimersByTime(100);
            result.current[1]("ab");
        });
        expect(result.current[0]).toBe("ab");

        act(() => {
            vi.advanceTimersByTime(100);
            result.current[1]("abc");
        });
        expect(result.current[0]).toBe("abc");

        // No pushes during typing
        expect(mockPush).not.toHaveBeenCalled();

        act(() => {
            vi.advanceTimersByTime(300);
        });

        // Triggered exactly once with the final debounced search string
        expect(mockPush).toHaveBeenCalledTimes(1);
        expect(mockPush).toHaveBeenCalledWith("/test-path?q=abc");
    });
});
