import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import type { StoryChapter } from '../../lib/types';
import { supabase } from '../../lib/supabaseClient';

interface StoryTimelineProps {
    intro?: string | null;
    chapters: StoryChapter[];
}

const VideoPlayer: React.FC<{ videoId: string }> = ({ videoId }) => {
    const [url, setUrl] = useState<string | null>(null);

    useEffect(() => {
        supabase
            .from('media_videos')
            .select('public_url')
            .eq('id', videoId)
            .single()
            .then(({ data }: { data: any }) => {
                if (data) setUrl(data.public_url);
            });
    }, [videoId]);

    if (!url) return <div className="h-48 bg-white/5 animate-pulse" />;

    return (
        <video
            src={url}
            controls
            className="w-full max-h-[500px] object-contain"
        />
    );
};

export const StoryTimeline: React.FC<StoryTimelineProps> = ({ intro, chapters }) => {
    return (
        <section>
            <h2 className="text-3xl font-bold mb-6">L'Histoire du Projet</h2>

            {/* Intro */}
            {intro && (
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                    {intro}
                </p>
            )}

            {/* Timeline */}
            <div className="space-y-6">
                {chapters.map((chapter, idx) => (
                    <div key={idx} className="flex gap-4 group">
                        {/* Timeline Line */}
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-full bg-cyan-500/20 border-2 border-cyan-500 flex items-center justify-center flex-shrink-0">
                                <Clock size={20} className="text-cyan-400" />
                            </div>
                            {idx < chapters.length - 1 && (
                                <div className="w-0.5 flex-1 bg-gradient-to-b from-cyan-500/50 to-transparent my-2" />
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 pb-8">
                            <div className="flex items-baseline gap-3 mb-2">
                                <h3 className="text-xl font-bold">{chapter.title}</h3>
                            </div>
                            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                                {chapter.content}
                            </p>

                            {/* Chapter Video */}
                            {chapter.video_id && (
                                <div className="mt-4 rounded-lg overflow-hidden border border-white/10 bg-black">
                                    <VideoPlayer videoId={chapter.video_id} />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
