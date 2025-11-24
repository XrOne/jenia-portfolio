import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { PillButton } from './PillButton';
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

                <div className="mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <span className="inline-block py-1 px-3 border border-white/30 rounded-full bg-black/20 backdrop-blur-sm text-xs font-mono tracking-[0.3em] text-white uppercase mb-4">
                        Gen AI Studio
                    </span>
                </div>

                {/* Logo JenIAL */}
                <div className="relative mb-8 animate-in zoom-in duration-1000">
                    <img
                        src="/jenial-logo.png"
                        alt="JenIAL"
                        className="w-[40vw] md:w-[20rem] h-auto object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    />
                    <img
                        src="/jenial-logo.png"
                        alt=""
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45vw] md:w-[22rem] h-auto object-contain blur-xl opacity-30 pointer-events-none"
                    />
                </div>

                <p className="mt-8 text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                    {settings?.hero_subtitle || 'Exploration créative et workflows automatisés. L\'intelligence artificielle au service de la narration.'}
                </p>

                {/* NAVIGATION PILLS */}
                <div className="mt-12 flex flex-wrap justify-center gap-4">
                    <PillButton onClick={onExplore} icon={ArrowRight} variant="primary">
                        Explorer le Lab
                    </PillButton>
                    <PillButton href={`mailto:${settings?.email || 'charles.desgrottes@studioxr.one'}`} icon={Mail}>
                        Contact
                    </PillButton>
                </div>
            </div>

            {/* SCROLL INDICATOR */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
                <ArrowRight className="rotate-90" size={24} />
            </div>
        </div>
    );
};
