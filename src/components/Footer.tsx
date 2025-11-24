import React from 'react';
import { Linkedin, Mail, Youtube } from 'lucide-react';
import type { SiteSettings } from '../lib/types';

interface FooterProps {
    settings: SiteSettings | null;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => (
    <footer className="border-t border-white/10 bg-neutral-950 py-24 px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">JENIA STUDIO</h2>
        <div className="flex justify-center gap-8 mb-12">
            <a href={settings?.linkedin_url || '#'} target="_blank" rel="noopener noreferrer">
                <Linkedin className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
            </a>
            <a href={`mailto:${settings?.email || 'hello@jenia.ai'}`}>
                <Mail className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
            </a>
            <a href={settings?.youtube_url || '#'} target="_blank" rel="noopener noreferrer">
                <Youtube className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
            </a>
        </div>
        <p className="text-gray-600 text-xs font-mono">© 2025 JENIA. ALL RIGHTS RESERVED.</p>
    </footer>
);
