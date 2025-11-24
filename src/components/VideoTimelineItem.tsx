import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2, Link2 } from 'lucide-react';
import type { MediaVideo, Experience } from '../lib/types';

interface VideoTimelineItemProps {
    video: MediaVideo;
    experiences: Experience[];
    onDelete: (id: string) => void;
    onLinkToExperience: (videoId: string, expId: string) => void;
    onCategoryChange: (videoId: string, category: 'hero_background' | 'experience' | 'other') => void;
}

export const VideoTimelineItem: React.FC<VideoTimelineItemProps> = ({
    video,
    experiences,
    onDelete,
    onLinkToExperience,
    onCategoryChange
}) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: video.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };



    return (
        <div
            ref={setNodeRef}
            style={style}
            className="flex items-center gap-4 p-4 bg-neutral-900 rounded-xl border border-white/10 hover:border-cyan-500/50 transition-colors group"
        >
            {/* Drag Handle */}
            <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-gray-500 hover:text-white p-2">
                <GripVertical size={20} />
            </div>

            {/* Video Preview */}
            <div className="relative">
                <video
                    src={video.public_url}
                    className="w-40 h-24 object-cover rounded-lg border border-white/10 bg-black"
                    muted
                />
                <div className="absolute bottom-1 right-1 bg-black/60 backdrop-blur px-2 py-0.5 rounded text-[10px] text-white font-mono">
                    MP4
                </div>
            </div>

            {/* Main Info */}
            <div className="flex-1 min-w-0 flex flex-col gap-2">
                <p className="font-medium text-white truncate" title={video.filename}>
                    {video.filename}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                    {/* Role Selector */}
                    <div className="flex items-center gap-2 bg-black/50 rounded-lg px-2 py-1 border border-white/10">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Rôle</span>
                        <select
                            className="bg-transparent text-sm text-cyan-400 focus:outline-none cursor-pointer"
                            value={video.role || video.category === 'hero_background' ? 'hero' : video.category || 'hero'}
                            onChange={(e) => onCategoryChange(video.id, e.target.value as any)}
                        >
                            <option value="hero">Backscreen (Hero)</option>
                            <option value="experience">Expérience</option>
                            <option value="bts">Behind the Scenes</option>
                            <option value="podcast">Podcast</option>
                            <option value="makingof">Making-of</option>
                            <option value="other">Autre</option>
                        </select>
                    </div>

                    {/* Experience Selector (Only if role is 'experience') */}
                    {(video.role === 'experience' || video.category === 'experience') && (
                        <div className="flex items-center gap-2 bg-black/50 rounded-lg px-2 py-1 border border-white/10">
                            <Link2 size={12} className="text-gray-400" />
                            <select
                                className="bg-transparent text-sm text-gray-300 focus:outline-none cursor-pointer max-w-[200px]"
                                value={video.target_slug || video.linked_experience_id || ''}
                                onChange={(e) => onLinkToExperience(video.id, e.target.value)}
                            >
                                <option value="">Non lié</option>
                                {experiences.map(exp => (
                                    <option key={exp.id} value={exp.slug}>{exp.title}</option>
                                ))}
                            </select>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Action */}
            <button
                onClick={() => {
                    if (confirm(`Supprimer "${video.filename}" ?`)) {
                        onDelete(video.id);
                    }
                }}
                className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                title="Supprimer la vidéo"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};
