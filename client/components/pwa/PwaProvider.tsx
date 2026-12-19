"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useOnline } from "@/lib/useOnline";

const DISMISS_KEY = "zaynora_install_dismissed_at";
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000; // don't nag again for 14 days
const SHOW_DELAY_MS = 5000;

interface InstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const noopSubscribe = () => () => {};
const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
const isIosSafari = () => {
    const ua = navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    return ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
};

const snoozed = () => {
    try {
        const at = Number(localStorage.getItem(DISMISS_KEY));
        return Boolean(at) && Date.now() - at < SNOOZE_MS;
    } catch {
        return false;
    }
};

export default function PwaProvider() {
    const pathname = usePathname();
    const online = useOnline();
    const standalone = useSyncExternalStore(noopSubscribe, isStandalone, () => true);
    const ios = useSyncExternalStore(noopSubscribe, isIosSafari, () => false);

    const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
    const [delayPassed, setDelayPassed] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [showIosHelp, setShowIosHelp] = useState(false);
    const [waiting, setWaiting] = useState<ServiceWorker | null>(null);

    // Service worker registration (production only: avoids stale caches while developing)
    useEffect(() => {
        if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
        let reloading = false;
        const onControllerChange = () => {
            if (reloading) return;
            reloading = true;
            window.location.reload();
        };
        navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

        navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).then((reg) => {
            const watch = (sw: ServiceWorker | null) => {
                if (!sw) return;
                sw.addEventListener("statechange", () => {
                    if (sw.state === "installed" && navigator.serviceWorker.controller) setWaiting(sw);
                });
            };
            if (reg.waiting && navigator.serviceWorker.controller) setWaiting(reg.waiting);
            reg.addEventListener("updatefound", () => watch(reg.installing));
        }).catch(() => {});

        return () => navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
    }, []);

    // Native install prompt (Chromium: Android, desktop Chrome/Edge)
    useEffect(() => {
        const onPrompt = (e: Event) => {
            e.preventDefault();
            setInstallEvent(e as InstallPromptEvent);
        };
        const onInstalled = () => { setInstallEvent(null); setHidden(true); };
        window.addEventListener("beforeinstallprompt", onPrompt);
        window.addEventListener("appinstalled", onInstalled);
        const t = window.setTimeout(() => setDelayPassed(true), SHOW_DELAY_MS);
        return () => {
            window.removeEventListener("beforeinstallprompt", onPrompt);
            window.removeEventListener("appinstalled", onInstalled);
            window.clearTimeout(t);
        };
    }, []);

    const dismiss = useCallback(() => {
        try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* storage unavailable */ }
        setHidden(true);
        setShowIosHelp(false);
    }, []);

    const install = async () => {
        if (!installEvent) return;
        await installEvent.prompt();
        const { outcome } = await installEvent.userChoice;
        setInstallEvent(null);
        if (outcome === "dismissed") dismiss();
    };

    const inAdmin = pathname?.startsWith("/admin");
    const canOffer = !standalone && !hidden && !inAdmin && delayPassed && !snoozed() && (installEvent !== null || ios);

    return (
        <>
            {!online && (
                <div role="status" aria-live="polite" className="fixed top-0 inset-x-0 z-[70] bg-[#B42318] text-white text-center text-xs font-medium px-4 py-2" style={{ paddingTop: "calc(env(safe-area-inset-top) + 0.5rem)" }}>
                    You&apos;re offline. Browsing may be limited and orders can&apos;t be placed until you reconnect.
                </div>
            )}

            {waiting && (
                <div role="status" className="fixed inset-x-3 z-[70] mx-auto max-w-sm rounded-2xl bg-[#0D182E] text-white border border-[#C59B38]/60 shadow-2xl p-4 flex items-center gap-3 bottom-[calc(76px+env(safe-area-inset-bottom))] md:bottom-6">
                    <p className="flex-1 text-sm">A new version of ZAYNORA is available.</p>
                    <button onClick={() => waiting.postMessage({ type: "SKIP_WAITING" })} className="min-h-10 px-4 rounded-full bg-[#E0BA63] text-[#0D182E] text-sm font-semibold cursor-pointer">Refresh</button>
                    <button onClick={() => setWaiting(null)} aria-label="Dismiss" className="min-h-10 min-w-8 text-white/70 cursor-pointer">×</button>
                </div>
            )}

            {canOffer && !waiting && (
                <div role="dialog" aria-label="Install ZAYNORA app" className="fixed inset-x-3 z-[60] mx-auto max-w-md rounded-2xl bg-[#0D182E] text-white border border-[#C59B38]/60 shadow-2xl p-4 bottom-[calc(76px+env(safe-area-inset-bottom))] md:bottom-6 md:left-auto md:right-6 md:mx-0">
                    <div className="flex items-center gap-3">
                        <Image src="/icons/icon-192.png" alt="" width={48} height={48} className="rounded-xl shrink-0" unoptimized />
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm">Install the ZAYNORA app</p>
                            <p className="text-xs text-white/70">Faster access and a full-screen shopping experience.</p>
                        </div>
                    </div>
                    {showIosHelp && (
                        <ol className="mt-3 text-xs text-white/85 list-decimal pl-5 space-y-1">
                            <li>Tap the <b>Share</b> button in Safari&apos;s toolbar.</li>
                            <li>Scroll and choose <b>Add to Home Screen</b>.</li>
                            <li>Tap <b>Add</b> — ZAYNORA appears on your home screen.</li>
                        </ol>
                    )}
                    <div className="mt-3 flex gap-2 justify-end">
                        <button onClick={dismiss} className="min-h-11 px-4 rounded-full text-sm text-white/80 cursor-pointer">Not now</button>
                        {installEvent ? (
                            <button onClick={install} className="min-h-11 px-5 rounded-full bg-[#E0BA63] text-[#0D182E] text-sm font-semibold cursor-pointer">Install</button>
                        ) : !showIosHelp ? (
                            <button onClick={() => setShowIosHelp(true)} className="min-h-11 px-5 rounded-full bg-[#E0BA63] text-[#0D182E] text-sm font-semibold cursor-pointer">How to install</button>
                        ) : null}
                    </div>
                </div>
            )}
        </>
    );
}
