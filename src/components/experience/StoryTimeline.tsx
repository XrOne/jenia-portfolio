import React from 'react';
import { Clock } from 'lucide-react';
import type { StoryChapter } from '../../lib/types';

interface StoryTimelineProps {
    intro?: string | null;
    chapters: StoryChapter[];
}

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
                                <span className="text-sm font-mono text-cyan-400">{chapter.time}</span>
                                <h3 className="text-xl font-bold">{chapter.title}</h3>
                            </div>
                            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                                {chapter.content}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
