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

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext items={videos} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                    {videos.map((video: MediaVideo) => (
                        <VideoTimelineItem
                            key={video.id}
                            video={video}
                            experiences={experiences}
                            onDelete={handleDelete}
                            onLinkToExperience={handleLinkToExperience}
                            onCategoryChange={handleCategoryChange}
                        />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    );
};
