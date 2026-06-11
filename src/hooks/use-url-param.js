"use client";
import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
export function useUrlParam(key, defaultValue) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const value = searchParams.get(key) ?? defaultValue;
    const setValue = useCallback((nextValue) => {
        const params = new URLSearchParams(searchParams.toString());
        if (nextValue === defaultValue) {
            params.delete(key);
        }
        else {
            params.set(key, nextValue);
        }
        const query = params.toString();
        router.push(query ? `${pathname}?${query}` : pathname);
    }, [defaultValue, key, pathname, router, searchParams]);
    return [value, setValue];
}
export function useUrlPageParam(key = "page", defaultPage = 1) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const raw = searchParams.get(key);
    const parsed = raw ? Number.parseInt(raw, 10) : defaultPage;
    const currentPage = Number.isFinite(parsed) && parsed > 0 ? parsed : defaultPage;
    const setCurrentPage = useCallback((page) => {
        const params = new URLSearchParams(searchParams.toString());
        if (page === defaultPage) {
            params.delete(key);
        }
        else {
            params.set(key, String(page));
        }
        const query = params.toString();
        router.push(query ? `${pathname}?${query}` : pathname);
    }, [defaultPage, key, pathname, router, searchParams]);
    return [currentPage, setCurrentPage];
}
export function isParamValue(value, allowed) {
    return (allowed).includes(value);
}
