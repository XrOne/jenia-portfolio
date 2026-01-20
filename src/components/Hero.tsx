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
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/10 to-white/30 z-10" />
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
                    <p className="text-cyan-600 text-xs font-light tracking-[0.3em] uppercase">
                        Gen IA Lab
                    </p>
                </div>

                {/* NAVIGATION PILLS */}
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

                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 text-gray-700 hover:text-cyan-600 transition-colors bg-gray-100 hover:bg-gray-200 rounded-full border border-gray-300"
                            aria-label="GitHub"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
