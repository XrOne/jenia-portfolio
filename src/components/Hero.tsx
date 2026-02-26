import React, { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import type { SiteSettings, MediaVideo } from '../lib/types';

interface HeroProps {
    settings: SiteSettings | null;
    onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onExplore }) => {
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
        <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-white">

            {/* VIDEO BACKGROUND */}
            <div className="absolute inset-0 z-0">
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
                        className="w-[60vw] md:w-[30rem] h-auto object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                    />
                </div>

                {/* Gen IA Lab - Accroche simple */}
                <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                    <p className="text-cyan-400 text-lg md:text-xl font-medium tracking-[0.5em] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                        Gen IA Lab
                    </p>
                </div>

                {/* NAVIGATION PILLS */}
                <div className="flex flex-col items-center gap-8">
                    <div className="flex flex-wrap justify-center items-center gap-6">
                        <button
                            onClick={onExplore}
                            className="px-8 py-3 text-sm font-mono tracking-widest text-white bg-cyan-600 hover:bg-cyan-700 rounded-full transition-all duration-300 uppercase font-bold shadow-lg hover:shadow-xl"
                        >
                            Explorer le Lab
                        </button>

                        <div className="flex gap-4">
                            <a
                                href="mailto:charly@jenial.fr"
                                className="p-3 text-gray-700 hover:text-cyan-600 transition-colors bg-gray-100 hover:bg-gray-200 rounded-full border border-gray-300"
                                aria-label="Contact"
                            >
                                <Mail size={20} />
                            </a>

                            <a
                                href={settings?.linkedin_url || 'https://www.linkedin.com/in/charleshenrimarrauddesgrottes/'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 text-gray-700 hover:text-cyan-600 transition-colors bg-gray-100 hover:bg-gray-200 rounded-full border border-gray-300"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Ancre À propos */}
                    <a
                        href="#about"
                        className="mt-8 px-8 py-4 bg-gray-900/40 backdrop-blur-md rounded-3xl text-gray-100 hover:text-cyan-300 font-mono text-base tracking-widest uppercase transition-all flex flex-col items-center gap-2 group border border-white/10 hover:border-cyan-500/50 shadow-lg hover:shadow-cyan-900/30 hover:bg-gray-900/60"
                    >
                        <span>À propos</span>
                        <span className="group-hover:translate-y-1 transition-transform text-lg drop-shadow-md">↓</span>
                    </a>
                </div>
            </div>
        </div>
    );
};
