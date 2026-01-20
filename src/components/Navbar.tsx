import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const Navbar: React.FC = () => {
    const { language, setLanguage, t } = useLanguage();

    return (
        <nav className="fixed top-0 w-full z-40 mix-blend-difference px-6 py-6 flex justify-between items-center pointer-events-none">
            <div className="font-black text-2xl tracking-tighter pointer-events-auto">JENIAL.</div>
            <div className="hidden md:flex gap-6 items-center text-xs font-mono pointer-events-auto">
                <a href="#about" className="hover:text-cyan-400 transition-colors uppercase">{t.nav.about}</a>
                <div className="flex gap-2 ml-4 border-l border-white/20 pl-4">
                    <button
                        onClick={() => setLanguage('fr')}
                        className={`hover:text-cyan-400 transition-colors ${language === 'fr' ? 'text-cyan-400 font-bold' : ''}`}
                    >
                        FR
                    </button>
                    <span className="opacity-20">/</span>
                    <button
                        onClick={() => setLanguage('en')}
                        className={`hover:text-cyan-400 transition-colors ${language === 'en' ? 'text-cyan-400 font-bold' : ''}`}
                    >
                        EN
                    </button>
                </div>
            </div>
        </nav>
    );
};
