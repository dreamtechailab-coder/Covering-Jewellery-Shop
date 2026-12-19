"use client";

import Image from "next/image";
import { useStore } from "../providers/StoreContext";
import { COLLECTIONS } from "./Sidebar";

const serviceLinks = ["FAQs", "Shipping & Returns", "Track Order", "Contact Us"];
const companyLinks = ["About Us", "Privacy Policy", "Terms of Service"];

const headingClass = "text-white font-semibold tracking-[0.18em] uppercase text-[11px] mb-3 flex items-center gap-2";
const linkClass = "text-[13px] text-gray-400 hover:text-[#E0BA63] transition-colors";

function Heading({ children }: { children: React.ReactNode }) {
    return (
        <h3 className={headingClass}>
            <span className="w-3 h-px bg-[#E0BA63]" />
            {children}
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
            <div className="max-w-7xl mx-auto px-5 md:px-8 pt-7 pb-5">
                <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_1.3fr_0.8fr_0.8fr] gap-x-6 gap-y-7">
                    {/* Brand + contact */}
                    <div className="col-span-2 lg:col-span-1">
                        <div className="block h-[38px] aspect-[1500/369]">
                            <Image src="/zaynora-logo.png" alt="ZAYNORA Covering Jewellery" width={1500} height={369} className="block h-full w-full object-contain" unoptimized />
                        </div>
                        <ul className="mt-3 space-y-2 text-[13px] text-gray-300">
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
                <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-gray-500 text-xs text-center sm:text-left">
                        &copy; {new Date().getFullYear()} ZAYNORA Covering Jewellery. All rights reserved.
                    </p>
                    <a
                        href="https://wa.me/916383026412"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp"
                        className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#E0BA63] hover:text-[#0D182E] transition-colors"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.048c0 2.12.553 4.189 1.603 6.04L0 24l6.103-1.6c1.785.973 3.8 1.488 5.845 1.489h.005c6.634 0 12.045-5.413 12.048-12.049a11.83 11.83 0 00-3.483-8.406z" /></svg>
                    </a>
                </div>
            </div>
        </footer>
    );
}
