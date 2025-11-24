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
    experiences: Experience[];
    onRefresh: () => void;
}

export const VideoTimeline: React.FC<VideoTimelineProps> = ({ experiences, onRefresh }) => {
    const [videos, setVideos] = useState<MediaVideo[]>([]);
    const [loading, setLoading] = useState(true);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        fetchVideos();
    }, []);

    async function fetchVideos() {
        setLoading(true);
        const { data } = await supabase
            .from('media_videos')
            .select('*')
            .order('position', { ascending: true });

        if (data) setVideos(data);
        setLoading(false);
    }

    async function handleDragEnd(event: any) {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = videos.findIndex((v: MediaVideo) => v.id === active.id);
            const newIndex = videos.findIndex((v: MediaVideo) => v.id === over.id);

            const newVideos = arrayMove(videos, oldIndex, newIndex);
            setVideos(newVideos);

            // Update positions in database
            await Promise.all(
                newVideos.map((video: MediaVideo, index: number) =>
                    (supabase
                        .from('media_videos') as any)
                        .update({ position: index })
                        .eq('id', video.id)
                )
            );
        }
    }

    async function handleDelete(id: string) {
        const video = videos.find((v: MediaVideo) => v.id === id);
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

        fetchVideos();
        onRefresh();
    }

    async function handleLinkToExperience(videoId: string, expId: string) {
        await (supabase
            .from('media_videos') as any)
            .update({ linked_experience_id: expId || null })
            .eq('id', videoId);

        fetchVideos();
        onRefresh();
    }

    async function handleCategoryChange(videoId: string, category: string) {
        await (supabase
            .from('media_videos') as any)
            .update({ category })
            .eq('id', videoId);

        fetchVideos();
        onRefresh();
    }

    if (loading) {
        return <div className="text-center text-gray-400 py-8">Chargement...</div>;
    }

    if (videos.length === 0) {
        return (
            <div className="text-center text-gray-400 py-12 border-2 border-dashed border-white/10 rounded-xl">
                <Film size={48} className="mx-auto mb-4 opacity-50" />
                <p>Aucune vidéo uploadée</p>
            </div>
        );
    }

    const heroVideos = videos.filter(v => v.category === 'hero_background' || !v.category);
    const otherVideos = videos.filter(v => v.category && v.category !== 'hero_background');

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
