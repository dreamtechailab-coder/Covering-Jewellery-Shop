"use client";

import { useCallback, useState } from "react";
import { adminApi, type Category } from "@/lib/api";
import { useAdmin } from "./AdminContext";
import { btn, input, msg, useLoader } from "./shared";

export default function CategoriesView() {
    const { onAuthLost } = useAdmin();
    const fn = useCallback(() => adminApi.categories(), []);
    const { data, error: loadErr, reload } = useLoader<Category[]>(fn, onAuthLost);
    const [name, setName] = useState("");
    const [error, setError] = useState<string | null>(null);

    const act = async (f: () => Promise<unknown>) => { setError(null); try { await f(); await reload(); } catch (e) { setError(msg(e)); } };

    return (
        <div className="space-y-5">
            <h1 className="text-2xl">Categories</h1>
            {(error || loadErr) && <p className="text-sm text-red-700 bg-red-50 rounded-lg px-3 py-2">{error || loadErr}</p>}
            <form className="flex gap-3" onSubmit={(e) => { e.preventDefault(); act(async () => { await adminApi.createCategory(name); setName(""); }); }}>
                <input className={`${input} w-64`} placeholder="New category name" value={name} onChange={(e) => setName(e.target.value)} required />
                <button className={btn}>Add category</button>
            </form>
            <div className="bg-white rounded-xl border border-[#EFE9DA] overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="text-left text-xs uppercase text-[#0D182E]/60"><tr><th className="p-3">Name</th><th>Status</th><th /></tr></thead>
                    <tbody>
                        {data?.map((c) => (
                            <tr key={c.id} className="border-t border-[#EFE9DA]">
                                <td className="p-3 font-medium">{c.name}</td>
                                <td>{c.isActive ? "Active" : "Hidden"}</td>
                                <td><button className="text-[#1E365C] underline cursor-pointer" onClick={() => act(() => adminApi.updateCategory(c.id, { isActive: !c.isActive }))}>{c.isActive ? "Hide" : "Show"}</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {data?.length === 0 && <p className="p-4 text-sm text-[#0D182E]/60">No categories yet.</p>}
            </div>
        </div>
    );
}
