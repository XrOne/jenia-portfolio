import React from 'react';

export const Navbar: React.FC = () => (
    <nav className="fixed top-0 w-full z-40 mix-blend-difference px-6 py-6 flex justify-between items-center pointer-events-none">
        <div className="font-black text-2xl tracking-tighter pointer-events-auto">JENIAL.</div>
        <div className="hidden md:flex gap-6 text-xs font-mono pointer-events-auto">
            <a href="#" className="hover:text-cyan-400 transition-colors">WORK</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">ABOUT</a>
        </div>
    </nav>
);
