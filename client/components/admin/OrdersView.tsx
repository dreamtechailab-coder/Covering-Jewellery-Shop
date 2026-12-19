"use client";

import { useCallback, useState } from "react";
import { adminApi, type Order } from "@/lib/api";
import { useAdmin } from "./AdminContext";
import { btn, input, inr, msg, NEXT, STATUSES, useLoader } from "./shared";

export default function OrdersView() {
    const { onAuthLost } = useAdmin();
    const [filter, setFilter] = useState("");
    const [open, setOpen] = useState<Order | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fn = useCallback(() => adminApi.orders(filter || undefined), [filter]);
    const { data, error: loadErr, reload } = useLoader<Order[]>(fn, onAuthLost);

    const view = async (id: number) => { try { setOpen(await adminApi.order(id)); } catch (e) { setError(msg(e)); } };
    const change = async (id: number, status: string) => {
        setError(null);
        try { setOpen(await adminApi.setStatus(id, status)); reload(); } catch (e) { setError(msg(e)); }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-3">
                <h1 className="text-2xl">Orders</h1>
                <select className={input} value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="">All statuses</option>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
            </div>
            {(error || loadErr) && <p className="text-sm text-red-700 bg-red-50 rounded-lg px-3 py-2">{error || loadErr}</p>}
            <div className="bg-white rounded-xl border border-[#EFE9DA] overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="text-left text-xs uppercase text-[#0D182E]/60"><tr><th className="p-3">Order</th><th>Customer</th><th>Mobile</th><th>City</th><th>Total</th><th>Status</th><th>Date</th><th /></tr></thead>
                    <tbody>
                        {data?.map((o) => (
                            <tr key={o.id} className="border-t border-[#EFE9DA]">
                                <td className="p-3 font-mono text-xs">{o.orderNumber}</td><td>{o.shipName}</td><td>{o.shipMobile}</td><td>{o.shipCity}</td>
                                <td>{inr(o.total)}</td><td>{o.status}</td><td>{new Date(o.createdAt).toLocaleDateString()}</td>
                                <td><button className="text-[#1E365C] underline cursor-pointer" onClick={() => view(o.id)}>View</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {data?.length === 0 && <p className="p-4 text-sm text-[#0D182E]/60">No orders found.</p>}
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(null)} />
                    <aside className="relative w-full max-w-lg bg-white h-full overflow-y-auto p-6 space-y-4">
                        <div className="flex justify-between"><h2 className="text-xl">{open.orderNumber}</h2><button onClick={() => setOpen(null)} className="text-2xl cursor-pointer">×</button></div>
                        <p className="text-sm"><b>{open.shipName}</b> · {open.shipMobile}{open.shipEmail ? ` · ${open.shipEmail}` : ""}</p>
                        <p className="text-sm">{open.shipDoorNo}, {open.shipStreet}, {open.shipArea}, {open.shipCity}, {open.shipState} – {open.shipPincode}</p>
                        {open.shipLatitude != null && (
                            <a className="text-sm underline text-[#1E365C]" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps?q=${open.shipLatitude},${open.shipLongitude}`}>Open delivery location in Maps</a>
                        )}
                        <table className="w-full text-sm">
                            <tbody>
                                {open.items.map((i) => <tr key={i.id} className="border-t"><td className="py-1">{i.productName} × {i.quantity}</td><td className="text-right">{inr(i.lineTotal)}</td></tr>)}
                                <tr className="border-t"><td>Delivery</td><td className="text-right">{inr(open.deliveryCharge)}</td></tr>
                                <tr className="border-t font-bold"><td>Total</td><td className="text-right">{inr(open.total)}</td></tr>
                            </tbody>
                        </table>
                        <p className="text-sm">Payment: {open.payments.map((p) => `${p.method} – ${p.status}`).join(", ")}</p>
                        <div>
                            <p className="text-sm font-semibold mb-2">Status: {open.status}</p>
                            <div className="flex flex-wrap gap-2">
                                {NEXT[open.status].map((s) => (
                                    <button key={s} className={btn} onClick={() => change(open.id, s)}>{s === "CANCELLED" ? "Cancel order" : `Mark ${s.toLowerCase()}`}</button>
                                ))}
                                {NEXT[open.status].length === 0 && <span className="text-sm text-[#0D182E]/60">Final status</span>}
                            </div>
                        </div>
                        <div>
                            <p className="text-sm font-semibold mb-1">History</p>
                            <ul className="text-xs space-y-1">{open.history?.map((h) => <li key={h.id}>{new Date(h.createdAt).toLocaleString()} — {h.fromStatus ?? "–"} → <b>{h.toStatus}</b>{h.note ? ` (${h.note})` : ""}</li>)}</ul>
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}

