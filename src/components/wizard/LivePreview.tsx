import React from 'react';
import type { Experience, MediaVideo } from '../../lib/types';
import { ExperienceView } from '../experience/ExperienceView';

interface LivePreviewProps {
    data: Partial<Experience>;
    videos: MediaVideo[];
}

export const LivePreview: React.FC<LivePreviewProps> = ({ data, videos }) => {
    // Find hero video URL
    const heroVideo = videos.find(v => v.id === data.hero_video_id);
    const heroVideoUrl = heroVideo ? heroVideo.public_url : null;

    return (
        <div className="w-full h-full flex flex-col">
            <div className="p-3 border-b border-white/10 bg-neutral-900 rounded-t-xl flex justify-between items-center shrink-0">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Aperçu en direct</span>
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
            </div>
            <div className="flex-1 overflow-y-auto bg-black rounded-b-xl relative">
                <div className="absolute inset-0 transform scale-[0.6] origin-top-left w-[166.66%] h-[166.66%]">
                    <ExperienceView
                        experience={data}
                        heroVideoUrl={heroVideoUrl}
                        previewMode={true}
                    />
                </div>
            </div>
        </div>
    );
};
