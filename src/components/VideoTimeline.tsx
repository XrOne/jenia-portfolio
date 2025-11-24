import React, { useState, useEffect } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { supabase } from '../lib/supabaseClient';
import type { MediaVideo, Experience } from '../lib/types';
import { VideoTimelineItem } from './VideoTimelineItem';
import { Film } from 'lucide-react';

interface VideoTimelineProps {
    videos: MediaVideo[];
    experiences: Experience[];
    onRefresh: () => void;
}

export const VideoTimeline: React.FC<VideoTimelineProps> = ({ videos, experiences, onRefresh }) => {

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const [localVideos, setLocalVideos] = useState<MediaVideo[]>([]);

    useEffect(() => {
        setLocalVideos(videos);
    }, [videos]);

    async function handleDragEnd(event: any) {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = localVideos.findIndex((v: MediaVideo) => v.id === active.id);
            const newIndex = localVideos.findIndex((v: MediaVideo) => v.id === over.id);

            const newVideos = arrayMove(localVideos, oldIndex, newIndex);
            setLocalVideos(newVideos);

            // Update positions in database
            await Promise.all(
                newVideos.map((video: MediaVideo, index: number) =>
                    (supabase
                        .from('media_videos') as any)
                        .update({ position: index })
                        .eq('id', video.id)
                )
            );

            onRefresh();
        }
    }

    async function handleDelete(id: string) {
        const video = localVideos.find((v: MediaVideo) => v.id === id);
        if (!video) return;

        // Delete from storage
        await supabase.storage
            .from('videos')
            .remove([video.storage_path]);

        // Delete from database
        await supabase
            .from('media_videos')
            .delete()
            .eq('id', id);

        onRefresh();
    }

    async function handleLinkToExperience(videoId: string, slug: string) {
        await (supabase
            .from('media_videos') as any)
            .update({ target_slug: slug || null })
            .eq('id', videoId);

        onRefresh();
    }

    async function handleCategoryChange(videoId: string, role: string) {
        await (supabase
            .from('media_videos') as any)
            .update({ role })
            .eq('id', videoId);

        onRefresh();
    }



    if (localVideos.length === 0) {
        return (
            <div className="text-center text-gray-400 py-12 border-2 border-dashed border-white/10 rounded-xl">
                <Film size={48} className="mx-auto mb-4 opacity-50" />
                <p>Aucune vidéo uploadée</p>
            </div>
        );
    }

    const heroVideos = localVideos.filter(v => {
        const role = v.role || (v.category === 'hero_background' ? 'hero' : v.category);
        return role === 'hero' && (v.is_active === undefined || v.is_active === true);
    });
    const otherVideos = localVideos.filter(v => {
        const role = v.role || (v.category === 'hero_background' ? 'hero' : v.category);
        return role !== 'hero' && (v.is_active === undefined || v.is_active === true);
    });

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <div className="space-y-8">
                {/* Hero / Backscreen Section */}
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                    <h3 className="text-lg font-bold mb-4 text-cyan-400 flex items-center gap-2">
                        <Film size={20} />
                        Backscreen (Hero) - Ordre de lecture
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">
                        Ces vidéos se joueront les unes après les autres sur la page d'accueil.
                        Glissez-déposez pour changer l'ordre.
                    </p>

                    <SortableContext items={heroVideos} strategy={verticalListSortingStrategy}>
                        <div className="space-y-3">
                            {heroVideos.map((video: MediaVideo) => (
                                <VideoTimelineItem
                                    key={video.id}
                                    video={video}
                                    experiences={experiences}
                                    onDelete={handleDelete}
                                    onLinkToExperience={handleLinkToExperience}
                                    onCategoryChange={handleCategoryChange}
                                />
                            ))}
                            {heroVideos.length === 0 && (
                                <div className="text-center py-8 text-gray-600 italic border border-dashed border-white/10 rounded">
                                    Aucune vidéo Backscreen
                                </div>
                            )}
                        </div>
                    </SortableContext>
                </div>

                {/* Other Videos Section */}
                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                    <h3 className="text-lg font-bold mb-4 text-purple-400 flex items-center gap-2">
                        <Film size={20} />
                        Bibliothèque & Experiences
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">
                        Vidéos liées à des expériences ou en attente.
                    </p>

                    <SortableContext items={otherVideos} strategy={verticalListSortingStrategy}>
                        <div className="space-y-3">
                            {otherVideos.map((video: MediaVideo) => (
                                <VideoTimelineItem
                                    key={video.id}
                                    video={video}
                                    experiences={experiences}
                                    onDelete={handleDelete}
                                    onLinkToExperience={handleLinkToExperience}
                                    onCategoryChange={handleCategoryChange}
                                />
                            ))}
                            {otherVideos.length === 0 && (
                                <div className="text-center py-8 text-gray-600 italic border border-dashed border-white/10 rounded">
                                    Aucune autre vidéo
                                </div>
                            )}
                        </div>
                    </SortableContext>
                </div>
            </div>
        </DndContext>
    );
};
