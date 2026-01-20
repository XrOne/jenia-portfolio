import React from 'react';

export const Navbar: React.FC = () => (
    <nav className="fixed top-0 w-full z-40 px-6 py-6 flex justify-between items-center pointer-events-none bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="font-black text-2xl tracking-tighter pointer-events-auto text-gray-900">JENIAL.</div>
        <div className="hidden md:flex gap-6 text-xs font-mono pointer-events-auto">
            <a href="#about" className="hover:text-cyan-600 transition-colors uppercase text-gray-700">À PROPOS</a>
        </div>
    </nav>
);
