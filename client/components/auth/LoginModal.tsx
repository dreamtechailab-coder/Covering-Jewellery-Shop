"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { adminApi, ApiError } from "@/lib/api";

const icon = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
};

const fieldBase =
    "zay-input w-full h-[46px] pl-11 rounded-[10px] bg-white/[0.08] border text-white text-sm placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E0BA63] focus:border-[#E0BA63] transition-shadow";

export default function LoginModal({ onClose }: { onClose: () => void }) {
    const router = useRouter();
    const uid = useId();
    const userRef = useRef<HTMLInputElement>(null);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
    const [formError, setFormError] = useState("");
    const [loading, setLoading] = useState(false);

    // Escape to close, lock background scroll, focus first field
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        userRef.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault();
        const next: typeof errors = {};
        if (!username.trim()) next.username = "Username is required";
        if (!password) next.password = "Password is required";
        setErrors(next);
        setFormError("");
        if (next.username || next.password) return;

        setLoading(true);
        try {
            // Admin login: sets an httpOnly session cookie, then open the protected dashboard.
            await adminApi.login(username.trim(), password);
            onClose();
            router.push("/admin/dashboard");
        } catch (err) {
            setFormError(
                err instanceof ApiError && err.status === 400
                    ? "Please enter your username and password."
                    : err instanceof Error ? err.message : "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return createPortal(
        <div
            className="zay-backdrop fixed inset-0 z-[1000] flex items-center justify-center p-4 overflow-y-auto"
            style={{ background: "rgba(10, 18, 36, 0.55)", backdropFilter: "blur(6px)" }}
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={`${uid}-title`}
                className="zay-dialog relative w-full max-w-[450px] rounded-[20px] px-6 py-7 sm:px-10 sm:py-9 border border-[#E0BA63]/40 my-auto"
                style={{
                    background: "linear-gradient(160deg, #0D1B34 0%, #162B50 100%)",
                    boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(224, 186, 99, 0.25)",
                }}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close login"
                    className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-[#F8F6F0]/70 hover:text-[#E0BA63] hover:bg-white/10 transition-colors text-2xl leading-none cursor-pointer"
                >
                    ×
                </button>

                <div className="text-center">
                    <Image
                        src="/zaynora-logo.png"
                        alt="ZAYNORA Covering Jewellery"
                        width={1500}
                        height={369}
                        unoptimized
                        className="mx-auto h-[54px] w-auto object-contain"
                    />
                    <div className="mx-auto mt-5 mb-4 h-px w-28" style={{ background: "linear-gradient(90deg, transparent, rgba(224, 186, 99, 0.5), transparent)" }} />
                    <h2 id={`${uid}-title`} className="text-[#F8F6F0] text-2xl font-medium tracking-wide">Welcome Back</h2>
                </div>

                <form onSubmit={handleLogin} noValidate className="mt-7 space-y-5">
                    <div>
                        <label htmlFor={`${uid}-user`} className="block text-[13px] font-medium text-[#E8C872] mb-1.5">Username</label>
                        <div className="relative">
                            <svg {...icon} className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#E0BA63]/80 pointer-events-none">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M4 20.5c.8-4 4-6 8-6s7.2 2 8 6" />
                            </svg>
                            <input
                                ref={userRef}
                                id={`${uid}-user`}
                                required
                                autoComplete="username"
                                value={username}
                                onChange={(e) => { setUsername(e.target.value); setErrors((p) => ({ ...p, username: undefined })); }}
                                placeholder="Enter your username"
                                aria-invalid={!!errors.username}
                                aria-describedby={errors.username ? `${uid}-user-err` : undefined}
                                className={`${fieldBase} pr-4 ${errors.username ? "border-red-400" : "border-[#E0BA63]/30"}`}
                            />
                        </div>
                        {errors.username && <p id={`${uid}-user-err`} className="text-red-300 text-xs mt-1.5">{errors.username}</p>}
                    </div>

                    <div>
                        <label htmlFor={`${uid}-pass`} className="block text-[13px] font-medium text-[#E8C872] mb-1.5">Password</label>
                        <div className="relative">
                            <svg {...icon} className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#E0BA63]/80 pointer-events-none">
                                <rect x="4" y="11" width="16" height="10" rx="2" />
                                <path d="M8 11V7a4 4 0 018 0v4" />
                            </svg>
                            <input
                                id={`${uid}-pass`}
                                required
                                type={show ? "text" : "password"}
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
                                placeholder="Enter your password"
                                aria-invalid={!!errors.password}
                                aria-describedby={errors.password ? `${uid}-pass-err` : undefined}
                                className={`${fieldBase} pr-11 ${errors.password ? "border-red-400" : "border-[#E0BA63]/30"}`}
                            />
                            <button
                                type="button"
                                onClick={() => setShow((s) => !s)}
                                aria-label={show ? "Hide password" : "Show password"}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#CBD5E1] hover:text-[#E0BA63] transition-colors cursor-pointer"
                            >
                                <svg {...icon} className="w-[18px] h-[18px]">
                                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                                    <circle cx="12" cy="12" r="3" />
                                    {show && <path d="M3 3l18 18" />}
                                </svg>
                            </button>
                        </div>
                        {errors.password && <p id={`${uid}-pass-err`} className="text-red-300 text-xs mt-1.5">{errors.password}</p>}
                    </div>

                    {formError && (
                        <div role="alert" className="rounded-[10px] border border-red-400/40 bg-red-500/10 text-red-200 text-sm px-3 py-2">
                            {formError}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="zay-login-btn w-full h-[46px] mt-2 rounded-[10px] font-bold text-[#0D182E] uppercase tracking-[0.08em] text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                        style={{ background: "linear-gradient(90deg, #C9A24D 0%, #E8C872 50%, #D4AF37 100%)" }}
                    >
                        {loading && <span className="w-4 h-4 rounded-full border-2 border-[#0D182E]/30 border-t-[#0D182E] animate-spin" />}
                        {loading ? "Signing in..." : "Login"}
                    </button>
                </form>
            </div>
        </div>,
        document.body
    );
}
