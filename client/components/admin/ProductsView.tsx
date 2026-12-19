"use client";

import { useCallback, useMemo, useState } from "react";
import { adminApi, type AdminProduct, type Category } from "@/lib/api";
import { useAdmin } from "./AdminContext";
import { Alert, btn, btnGold, Empty, Field, goldBg, input, inr, msg, PageHeader, panel, th, useLoader } from "./shared";

const EMPTY = { name: "", categoryId: "", price: "", mrp: "", stock: "0", subcategory: "", description: "", imageUrl: "" };

export default function ProductsView() {
    const { onAuthLost } = useAdmin();
    const fn = useCallback(() => adminApi.products(), []);
    const { data, error: loadErr, reload } = useLoader<AdminProduct[]>(fn, onAuthLost);
    const catFn = useCallback(() => adminApi.categories(), []);
    const { data: cats } = useLoader<Category[]>(catFn, onAuthLost);
    const [error, setError] = useState<string | null>(null);
    const [f, setF] = useState(EMPTY);
    const [showForm, setShowForm] = useState(false);
    const [q, setQ] = useState("");

    const act = async (fnc: () => Promise<unknown>) => { setError(null); try { await fnc(); await reload(); } catch (e) { setError(msg(e)); } };
    const rows = useMemo(() => (data ?? []).filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(q.trim().toLowerCase())), [data, q]);
    const lowStock = (data ?? []).filter((p) => p.stock <= 5).length;
    const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

    return (
        <div className="space-y-6 text-[14px]">
            <PageHeader title="Products" subtitle="Manage your catalogue, pricing, stock and images.">
                <div className="rounded-2xl bg-white/10 border border-white/15 px-5 py-3 text-center">
                    <p className="text-2xl font-bold text-[#E8C872] tabular-nums">{data?.length ?? 0}</p>
                    <p className="text-[12px] uppercase tracking-[0.08em] text-slate-300">Products</p>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 px-5 py-3 text-center">
                    <p className="text-2xl font-bold text-white tabular-nums">{lowStock}</p>
                    <p className="text-[12px] uppercase tracking-[0.08em] text-slate-300">Low stock</p>
                </div>
                <button onClick={() => setShowForm((v) => !v)} className={btnGold} style={goldBg}>{showForm ? "Close" : "+ Add Product"}</button>
            </PageHeader>

            {(error || loadErr) && <Alert>{error || loadErr}</Alert>}

            {showForm && (
                <form
                    className={`${panel} p-6 grid md:grid-cols-2 xl:grid-cols-4 gap-4`}
                    onSubmit={(e) => {
                        e.preventDefault();
                        act(async () => {
                            await adminApi.createProduct({
                                name: f.name, categoryId: Number(f.categoryId), price: Number(f.price), mrp: f.mrp ? Number(f.mrp) : undefined,
                                stock: Number(f.stock), subcategory: f.subcategory || undefined, description: f.description || undefined,
                                images: f.imageUrl ? [{ url: f.imageUrl }] : undefined,
                            });
                            setF(EMPTY);
                        });
                    }}
                >
                    <h2 className="md:col-span-2 xl:col-span-4 text-[18px] font-bold text-[#0D182E]">New product</h2>
                    <Field label="Name"><input className={`${input} w-full`} placeholder="e.g. Bridal Choker Set" value={f.name} onChange={set("name")} required /></Field>
                    <Field label="Category">
                        <select className={`${input} w-full`} value={f.categoryId} onChange={set("categoryId")} required>
                            <option value="">Select category…</option>{cats?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </Field>
                    <Field label="Subcategory"><input className={`${input} w-full`} placeholder="Optional" value={f.subcategory} onChange={set("subcategory")} /></Field>
                    <Field label="Stock"><input className={`${input} w-full`} type="number" min="0" value={f.stock} onChange={set("stock")} /></Field>
                    <Field label="Price ₹"><input className={`${input} w-full`} type="number" min="1" step="0.01" value={f.price} onChange={set("price")} required /></Field>
                    <Field label="MRP ₹ (optional)"><input className={`${input} w-full`} type="number" min="1" step="0.01" value={f.mrp} onChange={set("mrp")} /></Field>
                    <Field label="Image URL" className="md:col-span-2"><input className={`${input} w-full`} placeholder="https://… or /assets/…" value={f.imageUrl} onChange={set("imageUrl")} /></Field>
                    <Field label="Description" className="md:col-span-2 xl:col-span-3"><input className={`${input} w-full`} placeholder="Short description" value={f.description} onChange={set("description")} /></Field>
                    <div className="flex items-end"><button className={`${btnGold} w-full`} style={goldBg}>Add product</button></div>
                </form>
            )}

            <section className={`${panel} overflow-hidden`}>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="text-[20px] font-bold text-[#0D182E]">All Products</h2>
                    <input className={`${input} w-full sm:w-72`} placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
                </div>
                {rows.length === 0 ? <Empty title="No products found" text={q ? "Try a different search." : "Add your first product to get started."} /> : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-[14px]">
                            <thead><tr><th className={th}>Product</th><th className={th}>Price ₹</th><th className={th}>Stock</th><th className={th}>Images</th><th className={th}>Status</th><th className={th} /></tr></thead>
                            <tbody>{rows.map((p) => <ProductRow key={p.id} p={p} act={act} />)}</tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

function ProductRow({ p, act }: { p: AdminProduct; act: (f: () => Promise<unknown>) => void }) {
    const [price, setPrice] = useState(String(p.price));
    const [stock, setStock] = useState(String(p.stock));
    const [img, setImg] = useState("");
    const thumb = p.imageRecords.find((i) => i.isPrimary)?.url ?? p.imageRecords[0]?.url ?? p.image;
    const small = `${input} !h-9 !rounded-lg`;
    const save = `${btn} !h-9 !px-3 !rounded-lg`;
    return (
        <tr className={`border-t border-[#EFE9DA] align-top hover:bg-[#FAF8F3]/60 transition-colors ${p.isActive ? "" : "opacity-60"}`}>
            <td className="px-5 py-4">
                <div className="flex items-center gap-3 min-w-[220px]">
                    {thumb ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={thumb} alt="" className="w-14 h-14 rounded-xl object-cover bg-[#F3EEE0] border border-[#EFE9DA] shrink-0" />
                    ) : <span className="w-14 h-14 rounded-xl bg-[#F3EEE0] shrink-0" />}
                    <div className="min-w-0">
                        <p className="font-semibold text-[#0D182E] truncate">{p.name}</p>
                        <p className="text-[13px] text-[#A67C22]">{p.category}</p>
                    </div>
                </div>
            </td>
            <td className="px-5 py-4"><div className="flex gap-2 items-center"><input className={`${small} w-24`} type="number" value={price} onChange={(e) => setPrice(e.target.value)} aria-label="Price" /><button className={save} onClick={() => act(() => adminApi.setPrice(p.id, Number(price)))}>Save</button></div><p className="text-[12px] text-[#64748B] mt-1">Now {inr(p.price)}</p></td>
            <td className="px-5 py-4"><div className="flex gap-2 items-center"><input className={`${small} w-20`} type="number" value={stock} onChange={(e) => setStock(e.target.value)} aria-label="Stock" /><button className={save} onClick={() => act(() => adminApi.setStock(p.id, Number(stock)))}>Save</button></div>
                {p.stock <= 5 && <p className="text-[12px] font-semibold text-orange-600 mt-1">Low stock</p>}</td>
            <td className="px-5 py-4">
                <div className="space-y-1.5 max-w-[280px]">
                    {p.imageRecords.map((im) => (
                        <div key={im.id} className="flex items-center gap-2 text-[13px]"><span className="truncate flex-1 text-[#64748B]">{im.isPrimary ? "★ " : ""}{im.url}</span><button aria-label="Remove image" className="text-red-600 hover:text-red-700 cursor-pointer" onClick={() => act(() => adminApi.removeImage(p.id, im.id))}>✕</button></div>
                    ))}
                    <div className="flex gap-2"><input className={`${small} flex-1 min-w-0`} placeholder="Image URL" value={img} onChange={(e) => setImg(e.target.value)} /><button className={save} disabled={!img} onClick={() => act(async () => { await adminApi.addImage(p.id, img); setImg(""); })}>Add</button></div>
                </div>
            </td>
            <td className="px-5 py-4">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] font-medium ${p.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                    <span className={`w-2 h-2 rounded-full ${p.isActive ? "bg-emerald-500" : "bg-slate-400"}`} />{p.isActive ? "Active" : "Inactive"}
                </span>
            </td>
            <td className="px-5 py-4 text-right whitespace-nowrap">
                {p.isActive
                    ? <button className="px-3.5 py-2 rounded-lg border border-red-200 text-red-600 text-[13px] font-semibold hover:bg-red-50 cursor-pointer" onClick={() => confirm(`Deactivate "${p.name}"? It will be hidden from the shop.`) && act(() => adminApi.deactivate(p.id))}>Deactivate</button>
                    : <button className="px-3.5 py-2 rounded-lg border border-[#E0BA63]/60 text-[#A67C22] text-[13px] font-semibold hover:bg-[#E0BA63] hover:text-[#0D182E] cursor-pointer" onClick={() => act(() => adminApi.updateProduct(p.id, { isActive: true }))}>Activate</button>}
            </td>
        </tr>
    );
}
