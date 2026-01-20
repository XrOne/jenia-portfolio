import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useLanguage } from '../contexts/LanguageContext';
import type { SiteSettings, MediaVideo } from '../lib/types';

interface HeroProps {
    settings: SiteSettings | null;
    onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onExplore }) => {
    const { t } = useLanguage();
    const [backgroundVideos, setBackgroundVideos] = useState<MediaVideo[]>([]);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

    useEffect(() => {
        async function fetchHeroVideos() {
            const { data } = await supabase
                .from('media_videos')
                .select('*')
                .eq('role', 'hero')
                .eq('is_active', true)
                .order('order_index', { ascending: true });

            if (data && data.length > 0) {
                setBackgroundVideos(data);
                setCurrentVideoIndex(0);
            }
        }
        fetchHeroVideos();
    }, []);

    const currentVideo = backgroundVideos.length > 0
        ? backgroundVideos[currentVideoIndex]
        : null;

    const fallbackVideoUrl = settings?.background_video_url;

    return (
        <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden">

            {/* VIDEO BACKGROUND */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" />
                {currentVideo ? (
                    <video
                        key={currentVideo.id}
                        autoPlay
                        muted
                        playsInline
                        preload="metadata"
                        poster={currentVideo.thumbnail_url || undefined}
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
                        <source src={currentVideo.public_url} type="video/mp4" />
                    </video>
                ) : fallbackVideoUrl && (
                    <video
                        key={fallbackVideoUrl}
                        autoPlay
                        muted
                        playsInline
                        preload="metadata"
                        loop
                        className="w-full h-full object-cover"
                    >
                        <source src={fallbackVideoUrl} type="video/mp4" />
                    </video>
                )}
            </div>

            {/* CONTENT */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center pt-24 md:pt-32">

                {/* Logo JenIAL */}
                <div className="relative mb-6 animate-in zoom-in duration-1000">
                    <img
                        src="/jenial-logo-v2.png"
                        alt="JenIAL"
                        className="w-[60vw] md:w-[30rem] h-auto object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    />
                </div>

                {/* Gen IA Lab - Accroche simple */}
                <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                    <p className="text-cyan-400 text-xs font-light tracking-[0.3em] uppercase">
                        {t.hero.subtitle}
                    </p>
                </div>

                {/* NAVIGATION PILLS */}
                <div className="flex flex-wrap justify-center items-center gap-6">
                    <button
                        onClick={onExplore}
                        className="px-8 py-3 text-sm font-mono tracking-widest text-black bg-white hover:bg-gray-200 rounded-full transition-all duration-300 uppercase font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
                    >
                        {t.hero.explore}
                    </button>

                    <div className="flex gap-4">
                        <a
                            href="mailto:charly@jenial.fr"
                            className="p-3 text-white hover:text-cyan-400 transition-colors bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-sm border border-white/10"
                            aria-label="Contact"
                        >
                            <Mail size={20} />
                        </a>
                        <a
                            href={settings?.linkedin_url || 'https://www.linkedin.com/in/charleshenrimarrauddesgrottes/'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 text-white hover:text-[#0077b5] transition-colors bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-sm border border-white/10"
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
