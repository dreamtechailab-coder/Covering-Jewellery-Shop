import Image from "next/image";

export default function Footer() {
    const shopLinks = ["Necklaces", "Chains", "Pendants", "Bangles", "Rings"];
    const serviceLinks = ["FAQs", "Shipping & Returns", "Track Order", "Contact Us"];
    const companyLinks = ["About Us", "Privacy Policy", "Terms of Service"];

    return (
        <footer className="relative bg-[#030712] overflow-hidden">
            {/* Subtle Gradient Overlay */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,_#1e1b4b_0%,_#030712_100%)] opacity-40 pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
                    {/* LEFT SECTION: Brand Details */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#CCAC55] shadow-[0_0_15px_rgba(204,172,85,0.3)]">
                                <img
                                    src="/assets/logo.jpeg"
                                    alt="MA Covering Logo"
                                    className="object-cover w-full h-full scale-110"
                                />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white tracking-tight leading-none">MA Covering</h2>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-[#CCAC55] font-bold mt-1">Jewelry Shop</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4 group">
                                <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-[#CCAC55]/50 transition-colors">
                                    <svg className="w-5 h-5 text-[#CCAC55]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Phone</p>
                                    <p className="text-gray-200 text-sm font-medium">+91 6383026412</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-[#CCAC55]/50 transition-colors">
                                    <svg className="w-5 h-5 text-[#CCAC55]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Email</p>
                                    <p className="text-gray-200 text-sm font-medium">imranameen045@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-[#CCAC55]/50 transition-colors">
                                    <svg className="w-5 h-5 text-[#CCAC55]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Address</p>
                                    <p className="text-gray-200 text-sm font-medium leading-relaxed">
                                        No:394, Musthafa Nagar,<br />
                                        Palli Padai, Boothakeni<br />
                                        Chidambaram, Pin - 608001
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* COLUMN 2: Shop */}
                    <div className="lg:pl-10">
                        <h3 className="text-white font-bold tracking-widest uppercase text-xs mb-8 flex items-center gap-2">
                            <span className="w-2 h-[1px] bg-[#CCAC55]"></span> Shop
                        </h3>
                        <ul className="space-y-4">
                            {shopLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-[#CCAC55] text-sm transition-all duration-300 hover:translate-x-1 inline-block font-light">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COLUMN 3: Services */}
                    <div>
                        <h3 className="text-white font-bold tracking-widest uppercase text-xs mb-8 flex items-center gap-2">
                            <span className="w-2 h-[1px] bg-[#CCAC55]"></span> Services
                        </h3>
                        <ul className="space-y-4">
                            {serviceLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-[#CCAC55] text-sm transition-all duration-300 hover:translate-x-1 inline-block font-light">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COLUMN 4: Company */}
                    <div>
                        <h3 className="text-white font-bold tracking-widest uppercase text-xs mb-8 flex items-center gap-2">
                            <span className="w-2 h-[1px] bg-[#CCAC55]"></span> Company
                        </h3>
                        <ul className="space-y-4">
                            {companyLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-[#CCAC55] text-sm transition-all duration-300 hover:translate-x-1 inline-block font-light">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* BOTTOM STRIP */}
                <div className="pt-10 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
                    {/* Copyright */}
                    <p className="text-gray-500 text-xs font-light order-3 lg:order-1 text-center lg:text-left">
                        &copy; {new Date().getFullYear()} MA Covering Jewelry Shop. All rights reserved.
                    </p>

                    {/* Social Icons */}
                    <div className="flex items-center gap-4 order-2 lg:order-3">
                        <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#CCAC55] hover:text-[#030712] transition-all duration-300 hover:-translate-y-1">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.048c0 2.12.553 4.189 1.603 6.04L0 24l6.103-1.6c1.785.973 3.8 1.488 5.845 1.489h.005c6.634 0 12.045-5.413 12.048-12.049a11.83 11.83 0 00-3.483-8.406z" /></svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
