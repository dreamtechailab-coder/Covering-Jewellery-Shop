"use client";

import { useState } from "react";
import Image from "next/image";
import { useStore } from "../providers/StoreContext";
import { api, ApiError, type Order } from "@/lib/api";
import { useOnline } from "@/lib/useOnline";

type View = "cart" | "checkout" | "done";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const emptyForm = { name: "", mobile: "", email: "", doorNo: "", street: "", area: "", city: "", state: "Tamil Nadu", pincode: "", latitude: "", longitude: "", notes: "" };

const inputCls = "w-full h-11 px-3 rounded-lg border border-[#E5DDC8] bg-white text-sm text-[#0D182E] outline-none focus:border-[#CCAC55] focus:ring-2 focus:ring-[#CCAC55]/30";

export default function CartDrawer() {
    const { cart, cartOpen, closeCart, setCartQty, removeFromCart, resetCart, cartError, clearCartError } = useStore();
    const online = useOnline();
    const [view, setView] = useState<View>("cart");
    const [form, setForm] = useState(emptyForm);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [order, setOrder] = useState<Order | null>(null);
    // One key per checkout attempt: protects against double-clicks / retries creating two orders
    const [idemKey, setIdemKey] = useState(() => crypto.randomUUID());

    if (!cartOpen) return null;

    const set = (k: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((f) => ({ ...f, [k]: e.target.value }));
        setFieldErrors((fe) => ({ ...fe, [k]: "" }));
    };

    const close = () => {
        closeCart();
        clearCartError();
        if (view === "done") { setView("cart"); setOrder(null); }
    };

    const useMyLocation = () => {
        if (!navigator.geolocation) return setError("Location is not supported on this device.");
        navigator.geolocation.getCurrentPosition(
            (pos) => setForm((f) => ({ ...f, latitude: pos.coords.latitude.toFixed(6), longitude: pos.coords.longitude.toFixed(6) })),
            () => setError("Could not get your location. You can skip this step."),
            { timeout: 10000 }
        );
    };

    const validate = () => {
        const e: Record<string, string> = {};
        if (form.name.trim().length < 2) e.name = "Enter your full name";
        if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) e.mobile = "Enter a valid 10-digit mobile number";
        if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
        if (!form.doorNo.trim()) e.doorNo = "Required";
        if (form.street.trim().length < 2) e.street = "Required";
        if (form.area.trim().length < 2) e.area = "Required";
        if (form.city.trim().length < 2) e.city = "Required";
        if (form.state.trim().length < 2) e.state = "Required";
        if (!/^[1-9]\d{5}$/.test(form.pincode.trim())) e.pincode = "Enter a valid 6-digit pincode";
        setFieldErrors(e);
        return Object.keys(e).length === 0;
    };

    const placeOrder = async (ev: React.FormEvent) => {
        ev.preventDefault();
        if (!cart || submitting) return;
        setError(null);
        if (!navigator.onLine) { setError("You're offline. Please reconnect to the internet to place your order."); return; }
        if (!validate()) return;
        setSubmitting(true);
        try {
            const placed = await api.placeOrder(cart.token, {
                customer: { name: form.name.trim(), mobile: form.mobile.trim(), email: form.email.trim() || undefined },
                address: {
                    doorNo: form.doorNo.trim(), street: form.street.trim(), area: form.area.trim(), city: form.city.trim(),
                    state: form.state.trim(), pincode: form.pincode.trim(),
                    latitude: form.latitude ? Number(form.latitude) : undefined,
                    longitude: form.longitude ? Number(form.longitude) : undefined,
                },
                paymentMethod: "COD",
                notes: form.notes.trim() || undefined,
                idempotencyKey: idemKey,
            });
            setOrder(placed);
            setView("done");
            resetCart();
            setForm(emptyForm);
            setIdemKey(crypto.randomUUID());
        } catch (e) {
            if (e instanceof ApiError && e.details?.length) {
                const fe: Record<string, string> = {};
                for (const d of e.details) fe[d.field.split(".").pop() || d.field] = d.message;
                setFieldErrors(fe);
            }
            setError(e instanceof Error ? e.message : "Could not place the order");
        } finally {
            setSubmitting(false);
        }
    };

    const items = cart?.items ?? [];
    const unavailable = items.some((i) => !i.available);

    return (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
            <div className="absolute inset-0 bg-[#0D182E]/60 backdrop-blur-[2px]" onClick={close} />
            <aside className="relative w-full max-w-md h-full bg-[#FAF8F3] shadow-2xl flex flex-col">
                <header className="h-[72px] px-5 flex items-center justify-between text-white shrink-0" style={{ background: "linear-gradient(90deg, #0E1C36 0%, #1E365C 100%)" }}>
                    <h2 className="text-lg">
                        {view === "cart" ? "Your Cart" : view === "checkout" ? "Checkout" : "Order Confirmed"}
                    </h2>
                    <button onClick={close} aria-label="Close" className="text-2xl leading-none hover:text-[#E0BA63] cursor-pointer">×</button>
                </header>

                {cartError && <p className="mx-5 mt-4 text-sm rounded-lg bg-red-50 text-red-700 px-3 py-2">{cartError}</p>}

                {view === "cart" && (
                    <>
                        <div className="flex-1 overflow-y-auto p-5 space-y-4">
                            {items.length === 0 && (
                                <div className="py-16 text-center">
                                    <p className="text-xl mb-2">Your cart is empty</p>
                                    <p className="text-sm text-[#0D182E]/60">Add some jewellery to get started.</p>
                                </div>
                            )}
                            {items.map((line) => (
                                <div key={line.productId} className="flex gap-3 bg-white rounded-xl p-3 border border-[#EFE9DA]">
                                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-[#F3EEDF] shrink-0">
                                        {line.product.image && <Image src={line.product.image} alt={line.product.name} fill sizes="80px" className="object-cover" unoptimized />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-sm truncate">{line.product.name}</p>
                                        <p className="text-sm text-[#0D182E]/70">{inr(line.unitPrice)}</p>
                                        {!line.available && <p className="text-xs text-red-600">Not enough stock — reduce quantity</p>}
                                        <div className="mt-2 flex items-center gap-3">
                                            <div className="flex items-center border border-[#E5DDC8] rounded-lg">
                                                <button className="w-10 h-10 cursor-pointer" aria-label="Decrease" onClick={() => setCartQty(line.productId, line.quantity - 1)}>−</button>
                                                <span className="w-8 text-center text-sm">{line.quantity}</span>
                                                <button className="w-10 h-10 cursor-pointer" aria-label="Increase" onClick={() => setCartQty(line.productId, line.quantity + 1)}>+</button>
                                            </div>
                                            <button onClick={() => removeFromCart(line.productId)} className="text-xs text-red-600 hover:underline cursor-pointer">Remove</button>
                                        </div>
                                    </div>
                                    <p className="font-semibold text-sm">{inr(line.lineTotal)}</p>
                                </div>
                            ))}
                        </div>
                        {items.length > 0 && cart && (
                            <footer className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#EFE9DA] bg-white space-y-2 shrink-0">
                                <Row label="Subtotal" value={inr(cart.subtotal)} />
                                <Row label="Delivery" value={cart.deliveryCharge === 0 ? "Free" : inr(cart.deliveryCharge)} />
                                {cart.deliveryCharge > 0 && <p className="text-xs text-[#0D182E]/50">Free delivery on orders above {inr(cart.freeDeliveryAbove)}</p>}
                                <Row label="Total" value={inr(cart.total)} bold />
                                <button
                                    disabled={unavailable}
                                    onClick={() => setView("checkout")}
                                    className="w-full h-12 mt-2 rounded-xl bg-[#CCAC55] hover:bg-[#b89840] disabled:opacity-50 text-[#0B1120] font-black uppercase tracking-[0.15em] text-[13px] cursor-pointer"
                                >
                                    Proceed to Checkout
                                </button>
                            </footer>
                        )}
                    </>
                )}

                {view === "checkout" && cart && (
                    <form onSubmit={placeOrder} noValidate className="flex-1 flex flex-col min-h-0">
                        <div className="flex-1 overflow-y-auto p-5 space-y-3">
                            <button type="button" onClick={() => setView("cart")} className="text-sm text-[#0D182E]/70 hover:underline cursor-pointer">← Back to cart</button>
                            <Field label="Full name" error={fieldErrors.name}><input className={inputCls} value={form.name} onChange={set("name")} autoComplete="name" /></Field>
                            <Field label="Mobile number" error={fieldErrors.mobile}><input className={inputCls} value={form.mobile} onChange={set("mobile")} inputMode="numeric" maxLength={10} autoComplete="tel-national" /></Field>
                            <Field label="Email (optional)" error={fieldErrors.email}><input className={inputCls} type="email" value={form.email} onChange={set("email")} autoComplete="email" /></Field>
                            <div className="grid grid-cols-2 gap-3">
                                <Field label="Door no." error={fieldErrors.doorNo}><input className={inputCls} value={form.doorNo} onChange={set("doorNo")} /></Field>
                                <Field label="Street" error={fieldErrors.street}><input className={inputCls} value={form.street} onChange={set("street")} /></Field>
                            </div>
                            <Field label="Area" error={fieldErrors.area}><input className={inputCls} value={form.area} onChange={set("area")} /></Field>
                            <div className="grid grid-cols-2 gap-3">
                                <Field label="City" error={fieldErrors.city}><input className={inputCls} value={form.city} onChange={set("city")} /></Field>
                                <Field label="State" error={fieldErrors.state}><input className={inputCls} value={form.state} onChange={set("state")} /></Field>
                            </div>
                            <Field label="Pincode" error={fieldErrors.pincode}><input className={inputCls} value={form.pincode} onChange={set("pincode")} inputMode="numeric" maxLength={6} /></Field>
                            <div className="rounded-lg border border-dashed border-[#CCAC55]/60 p-3 text-sm">
                                <button type="button" onClick={useMyLocation} className="font-medium text-[#0D182E] underline cursor-pointer">Share my delivery location (optional)</button>
                                {form.latitude && <p className="text-xs text-[#0D182E]/60 mt-1">Location saved: {form.latitude}, {form.longitude}</p>}
                            </div>
                            <Field label="Notes (optional)"><textarea className={`${inputCls} h-20 py-2`} value={form.notes} onChange={set("notes")} maxLength={500} /></Field>
                            <p className="text-xs text-[#0D182E]/60">Payment: Cash on Delivery</p>
                            {error && <p className="text-sm rounded-lg bg-red-50 text-red-700 px-3 py-2">{error}</p>}
                        </div>
                        <footer className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#EFE9DA] bg-white space-y-2 shrink-0">
                            <Row label="Total" value={inr(cart.total)} bold />
                            <button type="submit" disabled={submitting || !online} className="w-full h-12 rounded-xl bg-[#CCAC55] hover:bg-[#b89840] disabled:opacity-60 text-[#0B1120] font-black uppercase tracking-[0.15em] text-[13px] cursor-pointer">
                                {submitting ? "Placing order…" : !online ? "Offline — reconnect to order" : "Place Order"}
                            </button>
                        </footer>
                    </form>
                )}

                {view === "done" && order && (
                    <div className="flex-1 overflow-y-auto p-5 space-y-4">
                        <div className="text-center py-4">
                            <div className="w-14 h-14 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center text-2xl">✓</div>
                            <h3 className="text-xl mt-3">Thank you, {order.shipName}!</h3>
                            <p className="text-sm text-[#0D182E]/70 mt-1">Your order has been placed.</p>
                            <p className="mt-3 inline-block px-4 py-2 rounded-lg bg-white border border-[#EFE9DA] font-mono text-sm" data-testid="order-number">{order.orderNumber}</p>
                            <p className="text-xs text-[#0D182E]/50 mt-2">Keep this number with your mobile number to track or cancel your order.</p>
                        </div>
                        <div className="bg-white rounded-xl p-4 border border-[#EFE9DA] space-y-1 text-sm">
                            {order.items.map((i) => <Row key={i.id} label={`${i.productName} × ${i.quantity}`} value={inr(i.lineTotal)} />)}
                            <hr className="my-2 border-[#EFE9DA]" />
                            <Row label="Delivery" value={order.deliveryCharge === 0 ? "Free" : inr(order.deliveryCharge)} />
                            <Row label="Total (Cash on Delivery)" value={inr(order.total)} bold />
                        </div>
                        <div className="bg-white rounded-xl p-4 border border-[#EFE9DA] text-sm">
                            <p className="font-semibold mb-1">Delivering to</p>
                            <p>{order.shipDoorNo}, {order.shipStreet}, {order.shipArea}, {order.shipCity}, {order.shipState} – {order.shipPincode}</p>
                            <p className="text-[#0D182E]/60">Mobile: {order.shipMobile}</p>
                        </div>
                        <button onClick={close} className="w-full h-12 rounded-xl bg-[#0D182E] text-white font-medium cursor-pointer">Continue Shopping</button>
                    </div>
                )}
            </aside>
        </div>
    );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
    return (
        <div className={`flex justify-between gap-3 text-sm ${bold ? "font-bold text-base" : ""}`}>
            <span>{label}</span>
            <span>{value}</span>
        </div>
    );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
    return (
        <label className="block">
            <span className="block text-xs font-medium text-[#0D182E]/70 mb-1">{label}</span>
            {children}
            {error && <span className="block text-xs text-red-600 mt-1">{error}</span>}
        </label>
    );
}
