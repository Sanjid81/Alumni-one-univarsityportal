"use client";
import { useCallback, useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

let pendingUpdates = {};
let batchTimeout = null;
let currentTimeoutDelay = 0;

function scheduleUpdate(router, pathname, searchParams, key, value, defaultValue) {
    pendingUpdates[key] = { value, defaultValue };
    
    const isSearch = key.toLowerCase() === "q" || key.toLowerCase().includes("search") || key.toLowerCase().includes("query");
    const targetDelay = isSearch ? 300 : 0;
    
    currentTimeoutDelay = Math.max(currentTimeoutDelay, targetDelay);
    
    if (batchTimeout) {
        clearTimeout(batchTimeout);
    }
    
    batchTimeout = setTimeout(() => {
        const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : searchParams.toString());
        for (const [k, { value: val, defaultValue: defVal }] of Object.entries(pendingUpdates)) {
            if (val === defVal || val === "" || val === undefined || val === null) {
                params.delete(k);
            } else {
                params.set(k, String(val));
            }
        }
        const query = params.toString();
        router.push(query ? `${pathname}?${query}` : pathname);
        
        pendingUpdates = {};
        batchTimeout = null;
        currentTimeoutDelay = 0;
    }, currentTimeoutDelay);
}

export function useUrlParam(key, defaultValue) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    
    const [value, setValueState] = useState(() => {
        return searchParams.get(key) ?? defaultValue;
    });

    useEffect(() => {
        setValueState(searchParams.get(key) ?? defaultValue);
    }, [searchParams, key, defaultValue]);

    const setValue = useCallback((nextValue) => {
        setValueState(nextValue);
        scheduleUpdate(router, pathname, searchParams, key, nextValue, defaultValue);
    }, [defaultValue, key, pathname, router, searchParams]);

    return [value, setValue];
}

export function useUrlPageParam(key = "page", defaultPage = 1) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const [currentPage, setCurrentPageState] = useState(() => {
        const raw = searchParams.get(key);
        const parsed = raw ? Number.parseInt(raw, 10) : defaultPage;
        return Number.isFinite(parsed) && parsed > 0 ? parsed : defaultPage;
    });

    useEffect(() => {
        const raw = searchParams.get(key);
        const parsed = raw ? Number.parseInt(raw, 10) : defaultPage;
        setCurrentPageState(Number.isFinite(parsed) && parsed > 0 ? parsed : defaultPage);
    }, [searchParams, key, defaultPage]);

    const setCurrentPage = useCallback((page) => {
        setCurrentPageState(page);
        scheduleUpdate(router, pathname, searchParams, key, page, defaultPage);
    }, [defaultPage, key, pathname, router, searchParams]);

    return [currentPage, setCurrentPage];
}

export function isParamValue(value, allowed) {
    return (allowed).includes(value);
}
