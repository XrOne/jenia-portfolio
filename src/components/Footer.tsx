import React from 'react';
import { Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { SiteSettings } from '../lib/types';

interface FooterProps {
    settings: SiteSettings | null;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
    const { t } = useLanguage();
    return (
        <footer className="bg-black text-white py-24 px-4 border-t border-white/10">
            <div className="max-w-5xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-8">JENIAL STUDIO</h2>
                <div className="flex justify-center gap-8 mb-12">
                    <a
                        href={settings?.linkedin_url || 'https://www.linkedin.com/in/charleshenrimarrauddesgrottes/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <Linkedin size={24} />
                    </a>
                    <a
                        href={`mailto:${settings?.email || 'charles.desgrottes@studioxr.one'}`}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <Mail size={24} />
                    </a>
                </div>
                <p className="text-gray-600 text-xs font-mono">© 2025 JENIAL. {t.footer.rights}</p>
            </div>
        </footer>
    );
};
