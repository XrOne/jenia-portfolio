import React, { useState } from 'react';
import { X, Link as LinkIcon, Unlink } from 'lucide-react';
import type { Experience, MediaVideo } from '../../lib/types';

interface MediaTabProps {
    formData: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
    videos: MediaVideo[];
    onUpdateVideo: (videoId: string, updates: Partial<MediaVideo>) => Promise<void>;
}

export const MediaTab: React.FC<MediaTabProps> = ({ formData, onChange, videos, onUpdateVideo }) => {
    const [attaching, setAttaching] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onChange({ ...formData, [name]: value || null });
    };

    const linkedVideos = videos.filter(v => v.linked_experience_id === formData.id);
    const availableVideos = videos.filter(v => !v.linked_experience_id && v.role !== 'hero');

    const handleAttachVideo = async (videoId: string) => {
        if (!formData.id) {
            alert("Veuillez d'abord sauvegarder l'expérience pour obtenir un ID.");
            return;
        }
        setAttaching(true);
        try {
            await onUpdateVideo(videoId, {
                linked_experience_id: formData.id,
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
        <div className="space-y-8">
            {/* Main Visuals */}
            <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <h3 className="text-lg font-bold mb-4 text-cyan-400">Visuels Principaux</h3>

                {/* Cover Image */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-1">Image de couverture (Grille)</label>
                    <p className="text-xs text-gray-400 mb-2">Cette image apparaît sur la page d'accueil dans la grille des projets.</p>
                    <input
                        name="cover_image_url"
                        placeholder="URL de l'image de couverture"
                        value={formData.cover_image_url || ''}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                    />
                    {formData.cover_image_url && (
                        <div className="mt-2 relative w-full h-48 bg-black rounded overflow-hidden border border-white/10">
                            <img src={formData.cover_image_url} alt="Cover" className="w-full h-full object-cover" />
                            <button
                                type="button"
                                onClick={() => onChange({ ...formData, cover_image_url: null })}
                                className="absolute top-2 right-2 p-1 bg-red-500/80 hover:bg-red-500 rounded text-white"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    )}
                </div>

                {/* Hero Video */}
                <div>
                    <label className="block text-sm font-medium mb-1">Vidéo Hero (En-tête)</label>
                    <p className="text-xs text-gray-400 mb-2">Vidéo qui se lance automatiquement en haut de la page de détail. Remplace l'image de fond si définie.</p>
                    <select
                        name="hero_video_id"
                        value={formData.hero_video_id || ''}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                    >
                        <option value="">Aucune (Utiliser image de fond)</option>
                        {videos.map(v => (
                            <option key={v.id} value={v.id}>
                                {v.title || v.filename} ({v.role || v.category})
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Linked Videos (Gallery) */}
            <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <h3 className="text-lg font-bold mb-4 text-green-400 flex items-center gap-2">
                    <LinkIcon size={20} />
                    Vidéos Liées (Galerie)
                </h3>

                {/* List Linked */}
                <div className="space-y-2 mb-6">
                    {linkedVideos.length === 0 ? (
                        <p className="text-gray-500 text-sm italic">Aucune vidéo liée à cette expérience.</p>
                    ) : (
                        linkedVideos.map(v => (
                            <div key={v.id} className="flex items-center justify-between bg-black/40 p-3 rounded border border-white/10">
                                <div className="flex items-center gap-3">
                                    {v.thumbnail_url && (
                                        <img src={v.thumbnail_url} alt="" className="w-12 h-8 object-cover rounded" />
                                    )}
                                    <div>
                                        <p className="font-medium text-sm text-white">{v.title || v.filename}</p>
                                        <p className="text-xs text-gray-400">{v.role}</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleDetachVideo(v.id)}
                                    disabled={attaching}
                                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded transition-colors"
                                    title="Détacher"
                                >
                                    <Unlink size={16} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Attach New */}
                <div>
                    <label className="block text-sm font-medium mb-2">Lier une vidéo existante</label>
                    <div className="flex gap-2">
                        <select
                            className="flex-1 bg-black border border-white/20 rounded px-4 py-2 text-white"
                            onChange={(e) => {
                                if (e.target.value) handleAttachVideo(e.target.value);
                                e.target.value = ""; // Reset
                            }}
                            disabled={attaching || !formData.id}
                        >
                            <option value="">-- Sélectionner une vidéo à lier --</option>
                            {availableVideos.map(v => (
                                <option key={v.id} value={v.id}>
                                    {v.title || v.filename}
                                </option>
                            ))}
                        </select>
                    </div>
                    {!formData.id && (
                        <p className="text-xs text-yellow-500 mt-2">
                            ⚠️ Sauvegardez l'expérience une première fois pour pouvoir lier des vidéos.
                        </p>
                    )}
                </div>
            </div>

            {/* Secondary Media */}
            <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <h3 className="text-lg font-bold mb-4 text-purple-400">Contenu Additionnel</h3>

                {/* Making-of Video */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-1">Vidéo Making-of / BTS</label>
                    <p className="text-xs text-gray-400 mb-2">Apparaît dans la section "Making of" en bas de page.</p>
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
                    <label className="block text-sm font-medium mb-1">Vidéo Avatar (Heygen / Argile)</label>
                    <p className="text-xs text-gray-400 mb-2">Petite bulle vidéo pour présenter le projet (URL directe mp4/webm).</p>
                    <input
                        name="avatar_video_url"
                        placeholder="URL de la vidéo avatar"
                        value={formData.avatar_video_url || ''}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                    />
                </div>
            </div>

            {/* Legacy / Fallback */}
            <div className="p-4 bg-white/5 rounded-lg border border-white/10 opacity-50 hover:opacity-100 transition-opacity">
                <h3 className="text-sm font-bold mb-2 text-gray-400">Avancé / Legacy</h3>
                <div>
                    <label className="block text-sm font-medium mb-1">Image de fond (Fallback)</label>
                    <p className="text-xs text-gray-400 mb-2">S'affiche si aucune vidéo Hero n'est sélectionnée.</p>
                    <input
                        name="background_image_url"
                        placeholder="URL de l'image de fond"
                        value={formData.background_image_url || ''}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                    />
                </div>
            </div>
        </div>
    );
};
