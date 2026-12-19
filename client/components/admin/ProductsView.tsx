"use client";

import { useCallback, useState } from "react";
import { adminApi, type AdminProduct, type Category } from "@/lib/api";
import { useAdmin } from "./AdminContext";
import { btn, input, msg, useLoader } from "./shared";

export default function ProductsView() {
    const { onAuthLost } = useAdmin();
    const fn = useCallback(() => adminApi.products(), []);
    const { data, error: loadErr, reload } = useLoader<AdminProduct[]>(fn, onAuthLost);
    const catFn = useCallback(() => adminApi.categories(), []);
    const { data: cats } = useLoader<Category[]>(catFn, onAuthLost);
    const [error, setError] = useState<string | null>(null);
    const [f, setF] = useState({ name: "", categoryId: "", price: "", mrp: "", stock: "0", subcategory: "", description: "", imageUrl: "" });

    const act = async (fnc: () => Promise<unknown>) => { setError(null); try { await fnc(); await reload(); } catch (e) { setError(msg(e)); } };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl">Products</h1>
            {(error || loadErr) && <p className="text-sm text-red-700 bg-red-50 rounded-lg px-3 py-2">{error || loadErr}</p>}
            <form
                className="bg-white rounded-xl border border-[#EFE9DA] p-4 grid md:grid-cols-4 gap-3"
                onSubmit={(e) => {
                    e.preventDefault();
                    act(async () => {
                        await adminApi.createProduct({
                            name: f.name, categoryId: Number(f.categoryId), price: Number(f.price), mrp: f.mrp ? Number(f.mrp) : undefined,
                            stock: Number(f.stock), subcategory: f.subcategory || undefined, description: f.description || undefined,
                            images: f.imageUrl ? [{ url: f.imageUrl }] : undefined,
                        });
                        setF({ name: "", categoryId: "", price: "", mrp: "", stock: "0", subcategory: "", description: "", imageUrl: "" });
                    });
                }}
            >
                <input className={input} placeholder="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
                <select className={input} value={f.categoryId} onChange={(e) => setF({ ...f, categoryId: e.target.value })} required>
                    <option value="">Category…</option>{cats?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input className={input} placeholder="Subcategory" value={f.subcategory} onChange={(e) => setF({ ...f, subcategory: e.target.value })} />
                <input className={input} placeholder="Price ₹" type="number" min="1" step="0.01" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} required />
                <input className={input} placeholder="MRP ₹ (optional)" type="number" min="1" step="0.01" value={f.mrp} onChange={(e) => setF({ ...f, mrp: e.target.value })} />
                <input className={input} placeholder="Stock" type="number" min="0" value={f.stock} onChange={(e) => setF({ ...f, stock: e.target.value })} />
                <input className={`${input} md:col-span-2`} placeholder="Image URL (https://… or /assets/…)" value={f.imageUrl} onChange={(e) => setF({ ...f, imageUrl: e.target.value })} />
                <input className={`${input} md:col-span-3`} placeholder="Description" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
                <button className={btn}>Add product</button>
            </form>

            <div className="bg-white rounded-xl border border-[#EFE9DA] overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="text-left text-xs uppercase text-[#0D182E]/60"><tr><th className="p-3">Product</th><th>Category</th><th>Price ₹</th><th>Stock</th><th>Images</th><th>Active</th><th /></tr></thead>
                    <tbody>
                        {data?.map((p) => <ProductRow key={p.id} p={p} act={act} />)}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function ProductRow({ p, act }: { p: AdminProduct; act: (f: () => Promise<unknown>) => void }) {
    const [price, setPrice] = useState(String(p.price));
    const [stock, setStock] = useState(String(p.stock));
    const [img, setImg] = useState("");
    return (
        <tr className={`border-t border-[#EFE9DA] align-top ${p.isActive ? "" : "opacity-50"}`}>
            <td className="p-3 font-medium">{p.name}</td>
            <td>{p.category}</td>
            <td><div className="flex gap-1"><input className={`${input} w-24`} type="number" value={price} onChange={(e) => setPrice(e.target.value)} /><button className={btn} onClick={() => act(() => adminApi.setPrice(p.id, Number(price)))}>Save</button></div></td>
            <td><div className="flex gap-1"><input className={`${input} w-20`} type="number" value={stock} onChange={(e) => setStock(e.target.value)} /><button className={btn} onClick={() => act(() => adminApi.setStock(p.id, Number(stock)))}>Save</button></div></td>
            <td>
                <div className="space-y-1 max-w-[260px]">
                    {p.imageRecords.map((im) => (
                        <div key={im.id} className="flex items-center gap-1 text-xs"><span className="truncate flex-1">{im.isPrimary ? "★ " : ""}{im.url}</span><button className="text-red-600 cursor-pointer" onClick={() => act(() => adminApi.removeImage(p.id, im.id))}>✕</button></div>
                    ))}
                    <div className="flex gap-1"><input className={`${input} h-8 flex-1 min-w-0`} placeholder="Image URL" value={img} onChange={(e) => setImg(e.target.value)} /><button className={`${btn} h-8`} disabled={!img} onClick={() => act(async () => { await adminApi.addImage(p.id, img); setImg(""); })}>Add</button></div>
                </div>
            </td>
            <td>{p.isActive ? "Yes" : "No"}</td>
            <td>
                {p.isActive
                    ? <button className="text-red-600 underline cursor-pointer" onClick={() => confirm(`Deactivate "${p.name}"? It will be hidden from the shop.`) && act(() => adminApi.deactivate(p.id))}>Deactivate</button>
                    : <button className="text-[#1E365C] underline cursor-pointer" onClick={() => act(() => adminApi.updateProduct(p.id, { isActive: true }))}>Activate</button>}
            </td>
        </tr>
    );
}
