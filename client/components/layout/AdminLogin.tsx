"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

export default function AdminLogin() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const modalContent = isOpen && mounted ? createPortal(
        <div className="hidden md:block">
            <style>
                {`
                @keyframes modalFadeScale {
                    from { opacity: 0; transform: translate(-50%, -50%) scale(0.95); }
                    to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                }
                .admin-modal-anim {
                    animation: modalFadeScale 0.25s ease-out forwards;
                }
                `}
            </style>
            
            {/* Full-screen dark overlay */}
            <div 
                onClick={() => setIsOpen(false)}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(0, 0, 0, 0.6)",
                    zIndex: 9998
                }}
            />

            {/* Modal Container perfectly centered */}
            <div 
                className="admin-modal-anim bg-[#0B1120] border border-[#E1B15B]/30 p-8 rounded-[16px] w-full max-w-md shadow-[0_8px_32px_rgba(225,177,91,0.15)]"
                onClick={(e) => e.stopPropagation()}
                style={{
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 9999
                }}
            >
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-serif text-[#E1B15B] tracking-wide">Admin Login</h2>
                    <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-[#868F9A] mb-2 font-semibold">Username</label>
                        <input 
                            type="text" 
                            className="w-full bg-white/5 border border-gray-800 rounded-lg px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#E1B15B] focus:ring-1 focus:ring-[#E1B15B] transition-all"
                            placeholder="Enter username"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-[#868F9A] mb-2 font-semibold">Password</label>
                        <input 
                            type="password" 
                            className="w-full bg-white/5 border border-gray-800 rounded-lg px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#E1B15B] focus:ring-1 focus:ring-[#E1B15B] transition-all"
                            placeholder="Enter password"
                            required
                        />
                    </div>
                    
                    <button 
                        type="submit"
                        className="w-full mt-8 bg-[#E1B15B] text-[#0B1120] py-4 rounded-lg font-bold tracking-widest uppercase hover:bg-[#cfa151] transition-transform active:scale-[0.98] shadow-lg shadow-[#E1B15B]/20"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>,
        document.body
    ) : null;

    return (
        <>
            <div className="hidden md:block p-4 ">
                <button
                    onClick={() => setIsOpen(true)}
                    className="block w-full text-center bg-[#E1B15B]/10 text-[#E1B15B] py-3 text-sm font-semibold rounded hover:bg-[#E1B15B] hover:text-[#0B1120] transition-colors tracking-wider uppercase border border-[#E1B15B]"
                >
                    Admin Login
                </button>
            </div>
            {modalContent}
        </>
    );
}
