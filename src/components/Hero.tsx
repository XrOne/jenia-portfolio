import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import type { SiteSettings } from '../lib/types';

interface HeroProps {
    settings: SiteSettings | null;
    onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onExplore }) => {
    const [backgroundVideos, setBackgroundVideos] = useState<string[]>([]);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

    useEffect(() => {
        async function fetchHeroVideos() {
            const { data } = await supabase
                .from('media_videos')
                .select('*')
                .or('role.eq.hero,category.eq.hero_background')
                .eq('is_active', true)
                .order('order_index', { ascending: true });

            if (data && data.length > 0) {
                setBackgroundVideos(data.map((v: any) => v.public_url));
                setCurrentVideoIndex(0);
            }
        }
        fetchHeroVideos();
    }, []);

    const currentVideoUrl = backgroundVideos.length > 0
        ? backgroundVideos[currentVideoIndex]
        : settings?.background_video_url;

    return (
        <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden">

            {/* VIDEO BACKGROUND */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" />
                {currentVideoUrl && (
                    <video
                        key={currentVideoUrl}
                        autoPlay
                        muted
                        playsInline
                        preload="auto"
                        onEnded={() => {
                            if (backgroundVideos.length > 1) {
                                setCurrentVideoIndex((prev) => (prev + 1) % backgroundVideos.length);
                            } else {
                                const videoElement = document.querySelector('video');
                                if (videoElement) {
                                    videoElement.currentTime = 0;
                                    videoElement.play();
                                }
                            }
                        }}
                        className="w-full h-full object-cover"
                        style={{
                            willChange: 'transform',
                            transform: 'translateZ(0)',
                        }}
                    >
                        <source src={currentVideoUrl} type="video/mp4" />
                    </video>
                )}
            </div>

            {/* CONTENT */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">

                {/* Logo JenIAL */}
                <div className="relative mb-6 animate-in zoom-in duration-1000">
                    <img
                        src="/jenial-logo-v2.png"
                        alt="JenIAL"
                        className="w-[50vw] md:w-[25rem] h-auto object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    />
                </div>

                <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                    <span className="inline-block py-1 px-4 border border-white/20 rounded-full bg-black/40 backdrop-blur-md text-xs font-mono tracking-[0.2em] text-gray-300 uppercase">
                        Gen IA Lab
                    </span>
                </div>

                <p className="mt-4 text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                    {settings?.hero_subtitle || 'L\'intelligence artificielle au service de la narration.'}
                </p>

                {/* NAVIGATION PILLS */}
                <div className="mt-12 flex flex-wrap justify-center items-center gap-6">
                    <button
                        onClick={onExplore}
                        className="px-6 py-2 text-sm font-mono tracking-widest text-gray-400 hover:text-white border border-transparent hover:border-white/20 rounded-full transition-all duration-300 uppercase"
                    >
                        LAB
                    </button>

                    <div className="flex gap-4">
                        <a
                            href={`mailto:${settings?.email || 'charles.desgrottes@studioxr.one'}`}
                            className="p-3 text-white hover:text-cyan-400 transition-colors bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-sm"
                            aria-label="Contact"
                        >
                            <Mail size={20} />
                        </a>
                        <a
                            href={settings?.linkedin_url || 'https://www.linkedin.com/in/charleshenrimarrauddesgrottes/'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 text-white hover:text-[#0077b5] transition-colors bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-sm"
                            aria-label="LinkedIn"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* SCROLL INDICATOR */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
                <ArrowRight className="rotate-90" size={24} />
            </div>
        </div>
    );
};
