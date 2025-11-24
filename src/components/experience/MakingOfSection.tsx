import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

interface MakingOfSectionProps {
    videoId: string;
}

export const MakingOfSection: React.FC<MakingOfSectionProps> = ({ videoId }) => {
    const [videoUrl, setVideoUrl] = useState<string | null>(null);

    useEffect(() => {
        fetchVideo();
    }, [videoId]);

    const fetchVideo = async () => {
        const { data } = await supabase
            .from('media_videos')
            .select('public_url, title')
            .eq('id', videoId)
            .single();

        if (data) {
            setVideoUrl((data as any).public_url);
        }
    };

    if (!videoUrl) return null;

    return (
        <section>
            <h2 className="text-3xl font-bold mb-6">Behind the Scenes</h2>
            <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border border-white/10">
                <video
                    controls
                    className="w-full h-full"
                    poster=""
                >
                    <source src={videoUrl} type="video/mp4" />
                </video>
                <div className=" absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="p-4 bg-white/10 backdrop-blur rounded-full">
                        <Play size={48} className="text-white" />
                    </div>
                </div>
            </div>
        </section>
    );
};
