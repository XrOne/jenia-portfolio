import React from 'react';
import { ArrowRight, Mail, Youtube } from 'lucide-react';
import { PillButton } from './PillButton';
import type { SiteSettings } from '../lib/types';

interface HeroProps {
    settings: SiteSettings | null;
    onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onExplore }) => (
    <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden">

        {/* VIDEO BACKGROUND */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-black/40 z-10" />
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                poster="https://images.unsplash.com/photo-1534239143101-1b1c627395c5?q=80&w=2000&auto=format&fit=crop"
            >
                {settings?.background_video_url && (
                    <source src={settings.background_video_url} type="video/mp4" />
                )}
                Votre navigateur ne supporte pas la vidéo.
            </video>
        </div>

        {/* CONTENT */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">

            <div className="mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <span className="inline-block py-1 px-3 border border-white/30 rounded-full bg-black/20 backdrop-blur-sm text-xs font-mono tracking-[0.3em] text-white uppercase mb-4">
                    Gen AI Studio
                </span>
            </div>

            <h1 className="text-[15vw] md:text-[10rem] font-black tracking-tighter leading-none text-white mix-blend-overlay opacity-90 select-none animate-in zoom-in duration-1000">
                {settings?.hero_title || 'JENIA'}
            </h1>

            <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] md:text-[10rem] font-black tracking-tighter leading-none text-cyan-500 opacity-20 blur-lg pointer-events-none select-none">
                {settings?.hero_title || 'JENIA'}
            </h1>

            <p className="mt-8 text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                {settings?.hero_subtitle || 'Exploration créative et workflows automatisés. L\'intelligence artificielle au service de la narration.'}
            </p>

            {/* NAVIGATION PILLS */}
            <div className="mt-12 flex flex-wrap justify-center gap-4">
                <PillButton onClick={onExplore} icon={ArrowRight} variant="primary">
                    Explorer le Lab
                </PillButton>
                <PillButton href={`mailto:${settings?.email || 'hello@jenia.ai'}`} icon={Mail}>
                    Contact
                </PillButton>
                <PillButton href={settings?.youtube_url || '#'} icon={Youtube}>
                    Demo Reel
                </PillButton>
            </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
            <ArrowRight className="rotate-90" size={24} />
        </div>
    </div>
);
