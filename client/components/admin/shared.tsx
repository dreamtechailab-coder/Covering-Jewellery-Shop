"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/api";

export const inr = (n: number) => `₹${Number(n).toLocaleString("en-IN")}`;
export const STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];
export const NEXT: Record<string, string[]> = {
    PENDING: ["CONFIRMED", "CANCELLED"], CONFIRMED: ["PROCESSING", "CANCELLED"], PROCESSING: ["SHIPPED", "CANCELLED"],
    SHIPPED: ["DELIVERED"], DELIVERED: [], CANCELLED: [],
};
export const input = "h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-[14px] text-[#0D182E] placeholder:text-slate-400 outline-none focus:border-[#E0BA63] focus:ring-4 focus:ring-[#E0BA63]/20 transition";
export const btn = "h-11 px-5 rounded-xl bg-[#0D182E] text-white text-[14px] font-semibold border border-[#E0BA63]/40 hover:bg-[#1E365C] hover:border-[#E0BA63] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors";
export const btnGold = "h-11 px-5 rounded-xl text-[14px] font-bold text-[#0D182E] shadow-[0_6px_18px_rgba(224,186,99,0.3)] hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer transition-transform";
export const goldBg = { background: "linear-gradient(90deg, #C9A24D 0%, #E8C872 50%, #D4AF37 100%)" };
export const panel = "bg-white rounded-[20px] border border-slate-200/70 shadow-[0_6px_24px_rgba(13,24,46,0.06)]";
export const th = "px-5 py-3.5 text-left text-[12px] font-semibold uppercase tracking-[0.08em] text-[#64748B] bg-[#FAF8F3] whitespace-nowrap";
export const STATUS_DOT: Record<string, string> = {
    PENDING: "#F59E0B", CONFIRMED: "#3B82F6", PROCESSING: "#8B5CF6", SHIPPED: "#06B6D4", DELIVERED: "#10B981", CANCELLED: "#EF4444",
};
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

export function PageHeader({ title, subtitle, children }: { title: string; subtitle: string; children?: React.ReactNode }) {
    return (
        <div className="relative overflow-hidden rounded-3xl px-6 py-7 md:px-9 text-white shadow-[0_14px_34px_rgba(13,24,46,0.22)]" style={{ background: "linear-gradient(120deg, #0B1630 0%, #16294A 60%, #22406E 100%)" }}>
            <div aria-hidden className="absolute -top-20 -right-10 w-64 h-64 rounded-full bg-[#E0BA63]/20 blur-3xl" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E0BA63]/70 to-transparent" />
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-[28px] md:text-[30px] leading-tight font-bold tracking-[-0.02em]">{title}</h1>
                    <p className="text-[15px] text-slate-300 mt-1.5">{subtitle}</p>
                </div>
                {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
            </div>
        </div>
    );
}

export function Alert({ children }: { children: React.ReactNode }) {
    return <p role="alert" className="text-[14px] text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{children}</p>;
}

export function Pill({ children, color = "#94A3B8" }: { children: React.ReactNode; color?: string }) {
    return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F3] border border-[#EFE9DA] text-[13px] font-medium text-[#0D182E] whitespace-nowrap">
            <span className="w-2 h-2 rounded-full" style={{ background: color }} />{children}
        </span>
    );
}

export function Empty({ title, text }: { title: string; text: string }) {
    return (
        <div className="flex flex-col items-center text-center py-14 px-4">
            <span className="w-14 h-14 rounded-full bg-[#FAF8F3] border border-[#EFE9DA] text-[#A67C22] flex items-center justify-center mb-4 text-2xl">✦</span>
            <p className="text-base font-semibold text-[#0D182E]">{title}</p>
            <p className="text-sm text-[#64748B] mt-1">{text}</p>
        </div>
    );
}

export function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
    return (
        <label className={`block ${className}`}>
            <span className="block text-[13px] font-semibold text-[#0D182E] mb-1.5">{label}</span>
            {children}
        </label>
    );
}
