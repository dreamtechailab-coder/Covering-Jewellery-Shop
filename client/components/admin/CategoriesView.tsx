"use client";

import { useCallback, useState } from "react";
import { adminApi, type Category } from "@/lib/api";
import { useAdmin } from "./AdminContext";
import { Alert, btnGold, Empty, goldBg, input, msg, PageHeader, panel, useLoader } from "./shared";

export default function CategoriesView() {
    const { onAuthLost } = useAdmin();
    const fn = useCallback(() => adminApi.categories(), []);
    const { data, error: loadErr, reload } = useLoader<Category[]>(fn, onAuthLost);
    const [name, setName] = useState("");
    const [error, setError] = useState<string | null>(null);

    const act = async (f: () => Promise<unknown>) => { setError(null); try { await f(); await reload(); } catch (e) { setError(msg(e)); } };
    const active = data?.filter((c) => c.isActive).length ?? 0;

    return (
        <div className="space-y-6 text-[14px]">
            <PageHeader title="Categories" subtitle="Organise your jewellery collections.">
                <div className="rounded-2xl bg-white/10 border border-white/15 px-5 py-3 text-center">
                    <p className="text-2xl font-bold text-[#E8C872] tabular-nums">{active}<span className="text-slate-300 text-base font-medium"> / {data?.length ?? 0}</span></p>
                    <p className="text-[12px] uppercase tracking-[0.08em] text-slate-300">Active</p>
                </div>
            </PageHeader>

            {(error || loadErr) && <Alert>{error || loadErr}</Alert>}

            <form className={`${panel} p-5 flex flex-col sm:flex-row gap-3 sm:items-end`} onSubmit={(e) => { e.preventDefault(); act(async () => { await adminApi.createCategory(name); setName(""); }); }}>
                <label className="flex-1">
                    <span className="block text-[13px] font-semibold mb-1.5">New category</span>
                    <input className={`${input} w-full`} placeholder="e.g. Anklets" value={name} onChange={(e) => setName(e.target.value)} required />
                </label>
                <button className={btnGold} style={goldBg}>+ Add category</button>
            </form>

            {data?.length === 0 ? (
                <div className={panel}><Empty title="No categories yet" text="Add your first category above." /></div>
            ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {data?.map((c) => (
                        <div key={c.id} className={`${panel} p-5 flex items-center gap-4 hover:-translate-y-0.5 hover:border-[#E0BA63]/60 transition-all ${c.isActive ? "" : "opacity-70"}`}>
                            <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E8C872] to-[#B6892E] text-white flex items-center justify-center text-lg font-bold shrink-0">{c.name.charAt(0).toUpperCase()}</span>
                            <div className="flex-1 min-w-0">
                                <p className="text-base font-bold text-[#0D182E] truncate">{c.name}</p>
                                <span className={`inline-flex items-center gap-1.5 mt-1 text-[13px] font-medium ${c.isActive ? "text-emerald-700" : "text-slate-500"}`}>
                                    <span className={`w-2 h-2 rounded-full ${c.isActive ? "bg-emerald-500" : "bg-slate-400"}`} />{c.isActive ? "Active" : "Hidden"}
                                </span>
                            </div>
                            <button onClick={() => act(() => adminApi.updateCategory(c.id, { isActive: !c.isActive }))} className="px-4 py-2 rounded-xl border border-[#E0BA63]/60 text-[13px] font-semibold text-[#A67C22] hover:bg-[#E0BA63] hover:text-[#0D182E] transition-colors cursor-pointer">
                                {c.isActive ? "Hide" : "Show"}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
