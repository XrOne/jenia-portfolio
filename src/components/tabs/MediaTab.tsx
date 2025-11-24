import React, { useState, useEffect } from 'react';
import { Upload, X } from 'lucide-react';
import type { Experience, MediaVideo } from '../../lib/types';
import { supabase } from '../../lib/supabaseClient';

interface MediaTabProps {
    formData: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
}

export const MediaTab: React.FC<MediaTabProps> = ({ formData, onChange }) => {
    const [videos, setVideos] = useState<MediaVideo[]>([]);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        const { data } = await supabase
            .from('media_videos')
            .select('*')
            .order('created_at', { ascending: false });
        if (data) setVideos(data);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onChange({ ...formData, [name]: value || null });
    };

    return (
        <div className="space-y-6">
            {/* Cover Image */}
            <div>
                <label className="block text-sm font-medium mb-2">Image de couverture</label>
                <input
                    name="cover_image_url"
                    placeholder="URL de l'image de couverture"
                    value={formData.cover_image_url || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                />
                {formData.cover_image_url && (
                    <div className="mt-2 relative w-full h-48 bg-black rounded overflow-hidden">
                        <img src={formData.cover_image_url} alt="Cover" className="w-full h-full object-cover" />
                        <button
                            type="button"
                            onClick={() => onChange({ ...formData, cover_image_url: null })}
                            className="absolute top-2 right-2 p-1 bg-red-500/80 hover:bg-red-500 rounded"
                        >
                            <X size={16} />
                        </button>
                    </div>
                )}
            </div>

            {/* Background Image (legacy) */}
            <div>
                <label className="block text-sm font-medium mb-2">Image de fond (legacy)</label>
                <input
                    name="background_image_url"
                    placeholder="URL de l'image de fond"
                    value={formData.background_image_url || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                />
            </div>

            {/* Hero Video */}
            <div>
                <label className="block text-sm font-medium mb-2">Vidéo Hero</label>
                <select
                    name="hero_video_id"
                    value={formData.hero_video_id || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                >
                    <option value="">Aucune</option>
                    {videos.map(v => (
                        <option key={v.id} value={v.id}>
                            {v.title || v.filename} ({v.role || v.category})
                        </option>
                    ))}
                </select>
            </div>

            {/* Making-of Video */}
            <div>
                <label className="block text-sm font-medium mb-2">Vidéo Making-of</label>
                <select
                    name="makingof_video_id"
                    value={formData.makingof_video_id || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                >
                    <option value="">Aucune</option>
                    {videos.filter(v => v.role === 'makingof' || v.role === 'bts').map(v => (
                        <option key={v.id} value={v.id}>
                            {v.title || v.filename}
                        </option>
                    ))}
                </select>
            </div>

            {/* Avatar Video */}
            <div>
                <label className="block text-sm font-medium mb-2">Vidéo Avatar (Heygen / Argile)</label>
                <input
                    name="avatar_video_url"
                    placeholder="URL de la vidéo avatar"
                    value={formData.avatar_video_url || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                />
            </div>
        </div>
    );
};
