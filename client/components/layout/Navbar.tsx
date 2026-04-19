import Link from "next/link";

export default function Navbar() {
    return (
        <header className="h-20 flex items-center justify-between px-4 md:px-8 bg-[#0B1120] sticky top-0 z-20 border-b border-gray-800">

            {/* Mobile-Only Logo (Hidden on Desktop) */}
            <div className="md:hidden font-serif flex items-baseline">
                <span className="text-2xl font-bold text-[#E1B15B]">MA</span>
                <span className="ml-1 text-sm tracking-widest font-semibold text-white">COVERING</span>
            </div>

            {/* Desktop-Only Search Bar (Hidden on Mobile) */}
            <div className="hidden md:flex flex-1 max-w-xl">
                <div className="relative w-full">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                    <input
                        type="text"
                        placeholder="Search jewelry..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-800 rounded-lg text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-[#E1B15B]/50 transition-all font-light"
                    />
                </div>
            </div>

            {/* Shopping Cart (Visible on Both) */}
            <div className="flex items-center space-x-4 ml-auto">
                <button className="relative w-8 h-8 flex items-center justify-center bg-white rounded-full text-black hover:bg-gray-100 transition-colors shadow-sm cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-6 h-6 translate-y-[1px]">
                        <path strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.25 2.25h1.5l1.5 9h13.5l1.5-6H6.75M16.5 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-7.5 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    </svg>
                    <span className="absolute -top-1 -right-1 bg-[#E1B15B] text-[#0B1120] text-[10px] font-bold h-4 w-4 rounded-full border-2 border-[#0B1120] flex items-center justify-center shadow-sm">
                        1
                    </span>
                </button>
            </div>
        </header>
    );
}
