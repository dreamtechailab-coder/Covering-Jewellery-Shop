import Image from "next/image";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8 mt-12">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#CCAC55]">
                                <img 
                                    src="/assets/logo.jpeg" 
                                    alt="MA Covering" 
                                    className="object-cover w-full h-full"
                                />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-[#0B1120] tracking-tight">MA Covering</h2>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#CCAC55] font-bold">Jewelry Shop</p>
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed font-light max-w-xs">
                            Crafting elegance since years. We specialize in high-quality gold covering jewelry that brings luxury within reach.
                        </p>
                        <div className="flex items-center gap-4">
                            {/* Social Icons Placeholder */}
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[#0B1120] hover:bg-[#CCAC55] hover:text-white transition-all duration-300">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[#0B1120] hover:bg-[#CCAC55] hover:text-white transition-all duration-300">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.412.56.216.96.474 1.38.894.42.42.678.82.894 1.38.163.422.358 1.057.412 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.249 1.805-.412 2.227-.216.56-.474.96-.894 1.38-.42.42-.82.678-1.38.894-.422.163-1.057.358-2.227.412-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.805-.249-2.227-.412-.56-.216-.96-.474-1.38-.894-.42-.42-.678-.82-.894-1.38-.163-.422-.358-1.057-.412-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.054-1.17.249-1.805.412-2.227.216-.56.474-.96.894-1.38.42-.42.82-.678 1.38-.894.422-.163 1.057-.358 2.227-.412 1.266-.058 1.646-.07 4.85-.07m0-2.163c-3.259 0-3.667.014-4.947.072-1.277.057-2.148.258-2.911.554-.79.306-1.459.717-2.126 1.384s-1.078 1.335-1.384 2.126c-.296.763-.497 1.634-.554 2.911-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.057 1.277.258 2.148.554 2.911.306.79.717 1.459 1.384 2.126s1.335 1.078 2.126 1.384c.763.296 1.634.497 2.911.554 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.277-.057 2.148-.258 2.911-.554.79-.306 1.459-.717 2.126-1.384s1.078-1.335 1.384-2.126c.296-.763.497-1.634.554-2.911.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.057-1.277-.258-2.148-.554-2.911-.306-.79-.717-1.459-1.384-2.126s-1.335-1.078-2.126-1.384c-.763-.296-1.634-.497-2.911-.554-1.28-.058-1.688-.072-4.947-.072z"/></svg>
                            </a>
                        </div>
                    </div>

                    {/* Contact Info Section */}
                    <div className="space-y-6">
                        <h3 className="text-sm font-extrabold text-[#0B1120] tracking-[0.2em] uppercase flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#CCAC55] rotate-45 shrink-0"></span>
                            Contact Us
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-[#CCAC55] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Call / WhatsApp</p>
                                    <p className="text-[#0B1120] font-medium">+91 98765 43210</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-[#CCAC55] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Email</p>
                                    <p className="text-[#0B1120] font-medium">info@macovering.com</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Address Section */}
                    <div className="space-y-6">
                        <h3 className="text-sm font-extrabold text-[#0B1120] tracking-[0.2em] uppercase flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#CCAC55] rotate-45 shrink-0"></span>
                            Our Address
                        </h3>
                        <div className="flex items-start gap-3">
                            <svg className="w-5 h-5 text-[#CCAC55] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            <div>
                                <p className="text-[#0B1120] font-medium leading-relaxed">
                                    MA Covering Jewelry Shop,<br />
                                    123, Bazaar Street, Near Clock Tower,<br />
                                    Vaniyambadi, Tamil Nadu 635751,<br />
                                    India
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-xs font-light">
                        &copy; {new Date().getFullYear()} MA Covering Jewelry Shop. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-gray-400 text-xs hover:text-[#CCAC55] transition-colors">Privacy Policy</a>
                        <a href="#" className="text-gray-400 text-xs hover:text-[#CCAC55] transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
