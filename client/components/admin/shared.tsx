"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/api";

export const inr = (n: number) => `₹${Number(n).toLocaleString("en-IN")}`;
export const STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];
export const NEXT: Record<string, string[]> = {
    PENDING: ["CONFIRMED", "CANCELLED"], CONFIRMED: ["PROCESSING", "CANCELLED"], PROCESSING: ["SHIPPED", "CANCELLED"],
    SHIPPED: ["DELIVERED"], DELIVERED: [], CANCELLED: [],
};
export const input = "h-10 px-3 rounded-lg border border-[#E5DDC8] bg-white text-sm outline-none focus:border-[#CCAC55]";
export const btn = "h-10 px-4 rounded-lg bg-[#0D182E] text-white text-sm font-medium hover:bg-[#1E365C] disabled:opacity-50 cursor-pointer";
export const msg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");

export function useLoader<T>(fn: () => Promise<T>, onAuthLost: () => void) {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [tick, setTick] = useState(0);
    const authRef = useRef(onAuthLost);
    useEffect(() => { authRef.current = onAuthLost; });
    useEffect(() => {
        let cancelled = false;
        fn().then((d) => { if (!cancelled) { setData(d); setError(null); } })
            .catch((e) => { if (cancelled) return; if (e instanceof ApiError && e.status === 401) authRef.current(); else setError(msg(e)); });
        return () => { cancelled = true; };
    }, [fn, tick]);
    const reload = useCallback(async () => { setTick((t) => t + 1); }, []);
    return { data, error, reload };
}
