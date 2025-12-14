import React, { useState, useEffect } from 'react';
import { X, Link as LinkIcon, Unlink, Image as ImageIcon, Film } from 'lucide-react';
import type { Experience, MediaVideo } from '../../lib/types';
import { AIAssistant } from '../AIAssistant';
import { supabase } from '../../lib/supabaseClient';

interface Step1Props {
    data: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
    videos: MediaVideo[];
    onUpdateVideo: (videoId: string, updates: Partial<MediaVideo>) => Promise<void>;
}

export const Step1Identity: React.FC<Step1Props> = ({ data, onChange, videos, onUpdateVideo }) => {
    const [attaching, setAttaching] = useState(false);
    const [uploadingCover, setUploadingCover] = useState(false);
    const [localTags, setLocalTags] = useState(data.tags?.join(', ') || '');
    const [localStack, setLocalStack] = useState(data.tech_stack?.join(', ') || '');

    useEffect(() => {
        setLocalTags(data.tags?.join(', ') || '');
    }, [data.tags]);

    useEffect(() => {
        setLocalStack(data.tech_stack?.join(', ') || '');
    }, [data.tech_stack]);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        onChange({
            ...data,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        });
    };

    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
            .toLowerCase()
            .replace(/[^a-z0-9-]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
        onChange({ ...data, slug: value });
    };

    const handleTagsBlur = () => {
        const tags = localTags.split(',').map(t => t.trim()).filter(t => t);
        onChange({ ...data, tags });
    };

    const handleStackBlur = () => {
        const tech_stack = localStack.split(/[,\n]/).map(t => t.trim()).filter(t => t);
        onChange({ ...data, tech_stack });
    };



    // Video Linking Logic
    const linkedVideos = videos.filter(v => v.linked_experience_id === data.id);
    const availableVideos = videos.filter(v => !v.linked_experience_id && v.role !== 'hero');

    const handleAttachVideo = async (videoId: string) => {
        if (!data.id) {
            alert("Veuillez d'abord sauvegarder l'expérience pour obtenir un ID.");
            return;
        }
        setAttaching(true);
        try {
            await onUpdateVideo(videoId, {
                linked_experience_id: data.id,
                role: 'experience'
            });
        } finally {
            setAttaching(false);
        }
    };

    const handleDetachVideo = async (videoId: string) => {
        if (!confirm("Détacher cette vidéo de l'expérience ?")) return;
        setAttaching(true);
        try {
            await onUpdateVideo(videoId, {
                linked_experience_id: null,
                role: 'other'
            });
        } finally {
            setAttaching(false);
        }
    };

    return (
        <div className="p-8 space-y-8">
            {/* Section 1: Identity */}
            <section className="space-y-6">
                <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                    <ImageIcon size={24} />
                    Identité du Projet
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Titre</label>
                            <input
                                name="title"
                                placeholder="Titre du projet"
                                value={data.title || ''}
                                onChange={handleInputChange}
                                className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Sous-titre</label>
                            <input
                                name="subtitle"
                                placeholder="Sous-titre court"
                                value={data.subtitle || ''}
                                onChange={handleInputChange}
                                className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-300">Slug (URL)</label>
                            <input
                                name="slug"
                                placeholder="slug-url-friendly"
                                value={data.slug || ''}
                                onChange={handleSlugChange}
                                className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white font-mono text-sm focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div className="flex items-center gap-3 pt-8">
                            <input
                                type="checkbox"
                                id="is_published"
                                name="is_published"
                                checked={data.is_published || false}
                                onChange={handleInputChange}
                                className="w-5 h-5 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                            />
                            <label htmlFor="is_published" className="text-sm font-medium cursor-pointer">
                                Publier ce projet
                            </label>
                        </div>
                    </div>
                </div>

                <div className="bg-neutral-900/50 p-4 rounded-lg border border-yellow-500/20">
                    <label className="block text-sm font-medium mb-1 text-yellow-500 flex items-center gap-2">
                        <LinkIcon size={16} />
                        Redirection Directe (Optionnel)
                    </label>
                    <p className="text-xs text-gray-500 mb-2">
                        Si renseigné, cliquer sur la carte ouvrira directement ce lien au lieu d'ouvrir la page de détail.
                    </p>
                    <input
                        name="demo_url"
                        placeholder="https://..."
                        value={data.demo_url || ''}
                        onChange={(e) => {
                            const val = e.target.value;
                            onChange({
                                ...data,
                                demo_url: val,
                                demo_type: val ? 'link' : 'none' // Auto-enable 'link' mode if url is present
                            });
                        }}
                        className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-yellow-500 outline-none font-mono text-sm"
                    />
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-300">Description</label>
                        <AIAssistant
                            mode="description"
                            context={data.title || ''}
                            initialText={data.description || ''}
                            onApply={(text) => onChange({ ...data, description: text })}
                        />
                    </div>
                    <textarea
                        name="description"
                        placeholder="Description complète..."
                        value={data.description || ''}
                        onChange={handleInputChange}
                        className="w-full h-32 bg-black border border-white/20 rounded-lg px-4 py-3 text-white resize-none focus:border-cyan-500 outline-none"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-300">Tags</label>
                        <textarea
                            name="tags"
                            placeholder="IA, Vidéo, Automation..."
                            value={localTags}
                            onChange={(e) => setLocalTags(e.target.value)}
                            onBlur={handleTagsBlur}
                            className="w-full h-24 bg-black border border-white/20 rounded-lg px-4 py-3 text-white resize-none focus:border-cyan-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-300">Tech Stack</label>
                        <textarea
                            name="tech_stack"
                            placeholder="ComfyUI, Runway, Midjourney..."
                            value={localStack}
                            onChange={(e) => setLocalStack(e.target.value)}
                            onBlur={handleStackBlur}
                            className="w-full h-24 bg-black border border-white/20 rounded-lg px-4 py-3 text-white resize-none focus:border-cyan-500 outline-none"
                        />
                    </div>
                </div>
            </section>

            <div className="w-full h-px bg-white/10" />

            {/* Section 2: Visuals */}
            <section className="space-y-6">
                <h2 className="text-xl font-bold text-purple-400 flex items-center gap-2">
                    <Film size={24} />
                    Visuels & Médias
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Cover Image */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-300">Image de Couverture</label>
                        <input
                            name="cover_image_url"
                            placeholder="URL de l'image"
                            value={data.cover_image_url || ''}
                            onChange={handleInputChange}
                            className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none mb-2"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                setUploadingCover(true);
                                try {
                                    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
                                    const fileName = `covers/${Date.now()}-${sanitizedName}`;
                                    const { error } = await supabase.storage
                                        .from('images')
                                        .upload(fileName, file);

                                    if (error) throw error;

                                    const { data: { publicUrl } } = supabase.storage
                                        .from('images')
                                        .getPublicUrl(fileName);

                                    onChange({ ...data, cover_image_url: publicUrl });
                                } catch (err: any) {
                                    alert('Erreur upload: ' + err.message);
                                } finally {
                                    setUploadingCover(false);
                                }
                            }}
                            disabled={uploadingCover}
                            className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-900/20 file:text-cyan-400 hover:file:bg-cyan-900/30"
                        />
                        {uploadingCover && <p className="text-xs text-cyan-400 mt-1">Upload en cours...</p>}
                        {data.cover_image_url && (
                            <div className="mt-4 relative aspect-video bg-black rounded-lg overflow-hidden border border-white/10">
                                <img src={data.cover_image_url} alt="Cover" className="w-full h-full object-cover" />
                                <button
                                    type="button"
                                    onClick={() => onChange({ ...data, cover_image_url: null })}
                                    className="absolute top-2 right-2 p-1 bg-red-500/80 hover:bg-red-500 rounded text-white"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Hero Video */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-300">Vidéo Hero (En-tête)</label>
                        <select
                            name="hero_video_id"
                            value={data.hero_video_id || ''}
                            onChange={handleInputChange}
                            className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none"
                        >
                            <option value="">-- Sélectionner une vidéo --</option>
                            {videos.map(v => (
                                <option key={v.id} value={v.id}>
                                    {v.title || v.filename} ({v.role})
                                </option>
                            ))}
                        </select>
                        {data.hero_video_id && (
                            <div className="mt-4 relative aspect-video bg-black rounded-lg overflow-hidden border border-white/10">
                                <video
                                    src={videos.find(v => v.id === data.hero_video_id)?.public_url}
                                    className="w-full h-full object-cover"
                                    controls
                                />
                            </div>
                        )}
                    </div>
                </div>

                {/* Linked Videos */}
                <div className="bg-neutral-800/50 rounded-xl p-6 border border-white/5">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <LinkIcon size={20} />
                        Galerie Vidéo
                    </h3>

                    <div className="flex gap-4 mb-6">
                        <select
                            className="flex-1 bg-black border border-white/20 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none"
                            onChange={(e) => {
                                if (e.target.value) handleAttachVideo(e.target.value);
                                e.target.value = "";
                            }}
                            disabled={attaching || !data.id}
                        >
                            <option value="">-- Ajouter une vidéo à la galerie --</option>
                            {availableVideos.map(v => (
                                <option key={v.id} value={v.id}>
                                    {v.title || v.filename}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        {linkedVideos.map(v => (
                            <div key={v.id} className="flex items-center justify-between bg-black/40 p-3 rounded-lg border border-white/10">
                                <div className="flex items-center gap-3">
                                    <div className="w-16 h-10 bg-black rounded overflow-hidden relative">
                                        {v.thumbnail_url ? (
                                            <img src={v.thumbnail_url} className="w-full h-full object-cover" alt="Thumbnail" />
                                        ) : (
                                            <video
                                                src={v.public_url}
                                                className="w-full h-full object-cover"
                                                muted
                                                playsInline
                                                preload="none" // Optimization: Don't preload if just a list item
                                                poster="/jenial-logo-v2.png" // Optional: show logo as placeholder
                                            />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm text-white">{v.title || v.filename}</p>
                                        <p className="text-xs text-gray-400">{v.role}</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleDetachVideo(v.id)}
                                    disabled={attaching}
                                    className="p-2 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
                                >
                                    <Unlink size={18} />
                                </button>
                            </div>
                        ))}
                        {linkedVideos.length === 0 && (
                            <p className="text-gray-500 text-sm italic text-center py-4">Aucune vidéo dans la galerie.</p>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};
