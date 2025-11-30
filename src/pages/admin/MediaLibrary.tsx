import React, { useState, useEffect } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Trash2, Film, Search, Filter } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import type { MediaVideo } from '../../lib/types';

interface UploadItem {
    file: File;
    progress: number;
    status: 'pending' | 'uploading' | 'success' | 'error';
    error?: string;
    preview?: string;
}

export const MediaLibrary: React.FC = () => {
    const [videos, setVideos] = useState<MediaVideo[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploads, setUploads] = useState<UploadItem[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [filterRole, setFilterRole] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        const { data } = await supabase
            .from('media_videos')
            .select('*')
            .order('created_at', { ascending: false });
        if (data) setVideos(data);
        setLoading(false);
    };

    const handleFiles = async (files: FileList) => {
        const videoFiles = Array.from(files).filter(f => f.type.startsWith('video/'));

        for (const file of videoFiles) {
            const newUpload: UploadItem = {
                file,
                progress: 0,
                status: 'pending',
                preview: URL.createObjectURL(file)
            };

            setUploads(prev => [...prev, newUpload]);
            await uploadVideo(file);
        }
    };

    const uploadVideo = async (file: File) => {
        const index = uploads.length; // Note: This might be buggy if multiple uploads start at once, but simple for now

        setUploads(prev => prev.map(u => u.file === file ? { ...u, status: 'uploading', progress: 0 } : u));

        try {
            const sanitizedName = file.name
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-zA-Z0-9.-]/g, '_');

            const fileName = `video-${Date.now()}-${sanitizedName}`;

            const { error: uploadError } = await supabase.storage
                .from('videos')
                .upload(fileName, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('videos')
                .getPublicUrl(fileName);

            const { error: dbError } = await (supabase
                .from('media_videos') as any)
                .insert({
                    filename: file.name,
                    storage_path: fileName,
                    public_url: publicUrl,
                    role: 'other' // Default role
                });

            if (dbError) throw dbError;

            setUploads(prev => prev.map(u => u.file === file ? { ...u, status: 'success', progress: 100 } : u));
            fetchVideos();
        } catch (error: any) {
            setUploads(prev => prev.map(u => u.file === file ? { ...u, status: 'error', error: error.message } : u));
        }
    };

    const handleDelete = async (id: string, storagePath: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette vidéo ?')) return;

        try {
            // Delete from storage
            const { error: storageError } = await supabase.storage
                .from('videos')
                .remove([storagePath]);

            if (storageError) console.error('Storage delete error:', storageError);

            // Delete from DB
            const { error: dbError } = await supabase
                .from('media_videos')
                .delete()
                .eq('id', id);

            if (dbError) throw dbError;

            fetchVideos();
        } catch (error: any) {
            alert('Erreur lors de la suppression: ' + error.message);
        }
    };

    const handleUpdateRole = async (id: string, role: string) => {
        const { error } = await (supabase
            .from('media_videos') as any)
            .update({ role })
            .eq('id', id);

        if (error) {
            alert('Erreur mise à jour rôle: ' + error.message);
        } else {
            fetchVideos();
        }
    };

    // Filter videos
    const filteredVideos = videos.filter(v => {
        const matchesRole = filterRole === 'all' || v.role === filterRole;
        const matchesSearch = v.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (v.title && v.title.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesRole && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Médiathèque</h1>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            className="bg-neutral-900 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-cyan-500 outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <select
                        className="bg-neutral-900 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-cyan-500"
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                    >
                        <option value="all">Tous les types</option>
                        <option value="hero">Hero</option>
                        <option value="experience">Expérience</option>
                        <option value="bts">BTS / Making-of</option>
                        <option value="podcast">Podcast</option>
                        <option value="other">Autre</option>
                    </select>
                </div>
            </div>

            {/* Upload Zone */}
            <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
                }}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${isDragging
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-white/10 hover:border-white/20 bg-neutral-900/50'
                    }`}
            >
                <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                <p className="text-lg mb-2">Glissez vos vidéos ici</p>
                <p className="text-sm text-gray-400 mb-4">ou</p>
                <label className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg cursor-pointer inline-block font-medium transition-colors">
                    Parcourir les fichiers
                    <input
                        type="file"
                        accept="video/*"
                        multiple
                        className="hidden"
                        onChange={(e) => e.target.files && handleFiles(e.target.files)}
                    />
                </label>

                {/* Active Uploads */}
                {uploads.length > 0 && (
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                        {uploads.map((upload, index) => (
                            <div key={index} className="p-3 bg-black/50 rounded-lg border border-white/10 flex items-center gap-3">
                                {upload.preview && (
                                    <video src={upload.preview} className="w-16 h-10 object-cover rounded bg-black" />
                                )}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{upload.file.name}</p>
                                    {upload.status === 'uploading' && (
                                        <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                                            <div className="bg-cyan-500 h-full w-1/2 animate-progress-indeterminate" />
                                        </div>
                                    )}
                                    {upload.status === 'success' && <span className="text-xs text-green-400">Terminé</span>}
                                    {upload.status === 'error' && <span className="text-xs text-red-400">Erreur</span>}
                                </div>
                                <button onClick={() => setUploads(prev => prev.filter((_, i) => i !== index))} className="text-gray-500 hover:text-white">
                                    <X size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Video Grid */}
            {loading ? (
                <div className="text-center py-12 text-gray-500">Chargement...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredVideos.map((video) => (
                        <div key={video.id} className="group bg-neutral-900 rounded-xl border border-white/10 overflow-hidden hover:border-cyan-500/50 transition-colors">
                            <div className="aspect-video bg-black relative">
                                <video
                                    src={video.public_url}
                                    className="w-full h-full object-cover"
                                    controls
                                />
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => handleDelete(video.id, video.storage_path)}
                                        className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-lg shadow-lg"
                                        title="Supprimer"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-medium truncate mb-1" title={video.filename}>
                                    {video.title || video.filename}
                                </h3>
                                <div className="flex justify-between items-center mt-3">
                                    <select
                                        value={video.role || 'other'}
                                        onChange={(e) => handleUpdateRole(video.id, e.target.value)}
                                        className="bg-black border border-white/10 rounded px-2 py-1 text-xs text-gray-300 outline-none focus:border-cyan-500"
                                    >
                                        <option value="hero">Hero</option>
                                        <option value="experience">Expérience</option>
                                        <option value="bts">BTS</option>
                                        <option value="podcast">Podcast</option>
                                        <option value="makingof">Making-of</option>
                                        <option value="other">Autre</option>
                                    </select>
                                    <span className="text-xs text-gray-500">
                                        {new Date(video.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
