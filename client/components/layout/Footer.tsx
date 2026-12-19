"use client";

import Image from "next/image";
import { useStore } from "../providers/StoreContext";
import { COLLECTIONS } from "./Sidebar";

const serviceLinks = ["FAQs", "Shipping & Returns", "Track Order", "Care Guide"];
const companyLinks = ["About Us", "Privacy Policy", "Terms of Service", "Contact Us"];

// Social links render only when configured (no placeholder URLs)
const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL;
const FACEBOOK_URL = process.env.NEXT_PUBLIC_FACEBOOK_URL;
const socialClass = "w-8 h-8 rounded-full border border-[#E0BA63]/50 flex items-center justify-center text-[#E0BA63] hover:bg-[#E0BA63] hover:text-[#0D182E] transition-colors";

const headingClass = "text-[#E0BA63] font-semibold tracking-[0.18em] uppercase text-[12px] mb-3 flex flex-col items-start gap-1.5";
const linkClass = "text-[13px] text-[#CBD5E1] hover:text-[#E0BA63] transition-colors";

function Heading({ children }: { children: React.ReactNode }) {
    return (
        <h3 className={headingClass}>
            {children}
            <span className="w-8 h-0.5 rounded bg-[#E0BA63]" />
        </h3>
    );
}

export default function Footer() {
    const { setCategory } = useStore();

    const shop = (name: string) => {
        setCategory(name);
        document.getElementById("offers")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <footer className="bg-[#0D182E] border-t border-[#E0BA63]/25">
            <div className="w-full max-w-full px-4 md:px-8 pt-6 md:pt-7 pb-[18px]">
                <div className="grid grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1fr] gap-x-6 gap-y-7">
                    {/* Brand + contact */}
                    <div className="col-span-2 lg:col-span-1 min-w-0">
                        <div className="block h-[38px] aspect-[1500/369]">
                            <Image src="/zaynora-logo.png" alt="ZAYNORA Covering Jewellery" width={1500} height={369} className="block h-full w-full object-contain" unoptimized />
                        </div>
                        <p className="mt-2 text-[13px] text-[#CBD5E1]">Elegant covering jewellery for every occasion.</p>
                        <ul className="mt-3 space-y-2 text-[13px] text-[#CBD5E1]">
                            <li className="flex items-center gap-2.5">
                                <svg className="w-4 h-4 text-[#E0BA63] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.3l1.5 4.5-2.3 1.1a11 11 0 005.5 5.5l1.1-2.3 4.5 1.5V19a2 2 0 01-2 2h-1C9.7 21 3 14.3 3 6V5z" /></svg>
                                <a href="tel:+916383026412" className="hover:text-[#E0BA63] transition-colors">+91 6383026412</a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <svg className="w-4 h-4 text-[#E0BA63] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                                <a href="mailto:imranameen045@gmail.com" className="hover:text-[#E0BA63] transition-colors break-all">imranameen045@gmail.com</a>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <svg className="w-4 h-4 mt-0.5 text-[#E0BA63] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                                <span className="leading-snug">No:394, Musthafa Nagar, Palli Padai, Boothakeni, Chidambaram - 608001</span>
                            </li>
                        </ul>
                        <div className="mt-4 flex items-center gap-2.5">
                            <a href="https://wa.me/916383026412" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={socialClass}>
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.8a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.89 6.99c0 5.45-4.44 9.88-9.89 9.88M20.5 3.5A11.8 11.8 0 0012.05 0C5.41 0 0 5.41 0 12.05c0 2.12.55 4.19 1.6 6.04L0 24l6.1-1.6a12 12 0 005.85 1.49c6.63 0 12.05-5.41 12.05-12.05 0-3.22-1.25-6.25-3.5-8.34"/></svg>
                            </a>
                            {INSTAGRAM_URL && (
                                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={socialClass}>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
                                </a>
                            )}
                            {FACEBOOK_URL && (
                                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={socialClass}>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14 8V6.5c0-.7.3-1 1-1h2V2h-3c-3 0-4 2-4 4.2V8H8v3.5h2V22h4v-10.5h2.7L17 8h-3z" /></svg>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <Heading>Shop</Heading>
                        <ul className="columns-2 gap-x-6 space-y-2 [&>li]:break-inside-avoid">
                            {COLLECTIONS.map(({ name }) => (
                                <li key={name}>
                                    <button onClick={() => shop(name)} className={`${linkClass} cursor-pointer`}>
                                        {name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <Heading>Services</Heading>
                        <ul className="space-y-2">
                            {serviceLinks.map((link) => (
                                <li key={link}>
                                    <span className={`${linkClass} cursor-default`}>{link}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <Heading>Company</Heading>
                        <ul className="space-y-2">
                            {companyLinks.map((link) => (
                                <li key={link}>
                                    <span className={`${linkClass} cursor-default`}>{link}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Copyright bar */}
                <div className="mt-6 pt-4 border-t border-[rgba(224,186,99,0.18)] flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-gray-500 text-xs text-center sm:text-left">
                        &copy; {new Date().getFullYear()} ZAYNORA Covering Jewellery. All rights reserved.
                        {" "}<a href="/admin" className="text-gray-600 hover:text-[#E0BA63] transition-colors">Admin</a>
                    </p>
                    <p className="text-[#CBD5E1]/70 text-xs tracking-wide">Crafted in India · Cash on Delivery available</p>
                </div>
            </div>
        </footer>
    );
}
