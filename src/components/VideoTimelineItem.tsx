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

    const linkedExp = experiences.find(e => e.id === video.linked_experience_id);

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="flex items-center gap-3 p-4 bg-neutral-900 rounded-xl border border-white/10 hover:border-cyan-500/50 transition-colors"
        >
            {/* Drag Handle */}
            <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-white">
                <GripVertical size={20} />
            </div>

            {/* Video Preview */}
            <video
                src={video.public_url}
                className="w-32 h-20 object-cover rounded border border-white/10"
                muted
            />

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{video.filename}</p>
                {video.linked_experience_id && linkedExp && (
                    <p className="text-sm text-cyan-400 flex items-center gap-1 mt-1">
                        <Link2 size={14} /> Lié à : {linkedExp.title}
                    </p>
                )}
                {!video.linked_experience_id && (
                    <p className="text-sm text-gray-500">Non lié</p>
                )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
                {/* Category Dropdown */}
                <select
                    className="bg-black border border-white/20 rounded px-3 py-2 text-sm max-w-[150px]"
                    value={video.category || 'hero_background'}
                    onChange={(e) => onCategoryChange(video.id, e.target.value as any)}
                >
                    <option value="hero_background">Backscreen (Hero)</option>
                    <option value="experience">Experience</option>
                    <option value="other">Autre</option>
                </select>

                {/* Link to Experience Dropdown */}
                <select
                    className="bg-black border border-white/20 rounded px-3 py-2 text-sm max-w-[150px]"
                    value={video.linked_experience_id || ''}
                    onChange={(e) => onLinkToExperience(video.id, e.target.value)}
                >
                    <option value="">Sans lien</option>
                    {experiences.map(exp => (
                        <option key={exp.id} value={exp.id}>{exp.title}</option>
                    ))}
                </select>

                {/* Delete */}
                <button
                    onClick={() => {
                        if (confirm(`Supprimer "${video.filename}" ?`)) {
                            onDelete(video.id);
                        }
                    }}
                    className="p-2 bg-red-600/20 hover:bg-red-600 rounded transition-colors"
                >
                    <Trash2 size={16} className="text-red-400" />
                </button>
            </div>
        </div>
    );
};
