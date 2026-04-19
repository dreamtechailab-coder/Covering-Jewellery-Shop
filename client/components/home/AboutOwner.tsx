import Image from "next/image";

export default function AboutOwner() {
    return (
        <section className="py-4">
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 max-w-7xl mx-auto px-4 md:px-0">
                {/* Left Side: Owner Image (Independent Size) */}
                <div className="w-full md:w-[40%] flex justify-center">
                    <div className="relative group overflow-hidden rounded-2xl shadow-xl border-4 border-white inline-block">
                        <img
                            src="/assets/owner.jpeg"
                            alt="Shop Owner"
                            className="w-full h-auto max-h-[400px] object-contain transition-transform duration-500 hover:scale-[1.03]"
                        />
                    </div>
                </div>

                {/* Right Side: Compact Description Card */}
                <div className="flex-1 w-full max-w-2xl">
                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col justify-center hover:shadow-md transition-all duration-300 relative overflow-hidden group">
                        {/* Decorative Accent */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-[#FAF7F2] rounded-full -mr-12 -mt-12 opacity-40"></div>
                        
                        <div className="relative z-10">
                            <h3 className="text-xl md:text-2xl font-bold text-[#0B1120] mb-4 tracking-tight border-l-4 border-[#CCAC55] pl-4">
                                J Mohammed Noorul Ameen
                            </h3>
                            
                            <div className="space-y-4">
                                <p className="text-gray-600 text-[13px] md:text-base leading-relaxed font-light">
                                    Welcome to <span className="text-[#CCAC55] font-semibold">MA Covering Jewelry Shop</span>. Our journey is rooted in a deep-seated passion for the art of jewellery making. We believe that elegance should be accessible to everyone.
                                </p>
                                
                                <p className="text-gray-600 text-[13px] md:text-base leading-relaxed font-light">
                                    Our shop owner personally selects each design, ensuring it meets our rigorous standards for craftsmanship. We bring you jewelry that reflects your unique style and heritage.
                                </p>
                            </div>

                            <div className="mt-8 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-0.5 w-8 bg-[#CCAC55]"></div>
                                    <span className="text-[10px] uppercase tracking-[.25em] text-[#868F9A] font-extrabold">
                                        Luxury Experience
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}






