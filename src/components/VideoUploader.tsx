import React, { useState } from 'react';
import { Upload, X, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface VideoUploaderProps {
    onUploadComplete: () => void;
}

interface UploadItem {
    file: File;
    progress: number;
    status: 'pending' | 'uploading' | 'success' | 'error';
    error?: string;
    preview?: string;
}

export const VideoUploader: React.FC<VideoUploaderProps> = ({ onUploadComplete }) => {
    const [uploads, setUploads] = useState<UploadItem[]>([]);
    const [isDragging, setIsDragging] = useState(false);

    const handleFiles = (files: FileList) => {
        const videoFiles = Array.from(files).filter(f => f.type.startsWith('video/'));
        const newUploads: UploadItem[] = videoFiles.map(file => ({
            file,
            progress: 0,
            status: 'pending',
            preview: URL.createObjectURL(file)
        }));
        setUploads(prev => [...prev, ...newUploads]);

        // Start uploading immediately
        newUploads.forEach((_, index) => {
            uploadVideo(uploads.length + index);
        });
    };

    const uploadVideo = async (index: number) => {
        const upload = uploads[index];
        if (!upload) return;

        setUploads(prev => prev.map((u, i) =>
            i === index ? { ...u, status: 'uploading' } : u
        ));

        try {
            const fileName = `video-${Date.now()}-${upload.file.name}`;
            const filePath = `videos/${fileName}`;

            // Upload to storage
            const { error: uploadError } = await supabase.storage
                .from('videos')
                .upload(filePath, upload.file, {
                    onUploadProgress: (progress: { loaded: number; total: number }) => {
                        const percent = Math.round((progress.loaded / progress.total) * 100);
                        setUploads(prev => prev.map((u, i) =>
                            i === index ? { ...u, progress: percent } : u
                        ));
                    }
                });

            if (uploadError) throw uploadError;

            // Get public URL
            const { data: { publicUrl } } = supabase.storage
                .from('videos')
                .getPublicUrl(filePath);

            // Save to media_videos table
            const { error: dbError } = await supabase
                .from('media_videos')
                .insert({
                    filename: upload.file.name,
                    storage_path: filePath,
                    public_url: publicUrl,
                    position: index
                });

            if (dbError) throw dbError;

            setUploads(prev => prev.map((u, i) =>
                i === index ? { ...u, status: 'success', progress: 100 } : u
            ));

            onUploadComplete();
        } catch (error: any) {
            setUploads(prev => prev.map((u, i) =>
                i === index ? { ...u, status: 'error', error: error.message } : u
            ));
        }
    };

    const removeUpload = (index: number) => {
        const upload = uploads[index];
        if (upload.preview) URL.revokeObjectURL(upload.preview);
        setUploads(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-4">
            {/* Drop Zone */}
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
                        : 'border-white/20 hover:border-white/40'
                    }`}
            >
                <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                <p className="text-lg mb-2">Glisse tes vidéos ici</p>
                <p className="text-sm text-gray-400 mb-4">ou</p>
                <label className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 rounded cursor-pointer inline-block">
                    Parcourir
                    <input
                        type="file"
                        accept="video/*"
                        multiple
                        className="hidden"
                        onChange={(e) => e.target.files && handleFiles(e.target.files)}
                    />
                </label>
            </div>

            {/* Upload List */}
            {uploads.length > 0 && (
                <div className="space-y-3">
                    {uploads.map((upload, index) => (
                        <div key={index} className="p-4 bg-neutral-900 rounded-xl border border-white/10">
                            <div className="flex items-center gap-4">
                                {/* Preview */}
                                {upload.preview && (
                                    <video
                                        src={upload.preview}
                                        className="w-24 h-16 object-cover rounded"
                                        muted
                                    />
                                )}

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium truncate">{upload.file.name}</p>
                                    <p className="text-sm text-gray-400">
                                        {(upload.file.size / 1024 / 1024).toFixed(2)} MB
                                    </p>

                                    {/* Progress Bar */}
                                    {upload.status === 'uploading' && (
                                        <div className="mt-2">
                                            <div className="w-full bg-gray-800 rounded-full h-2">
                                                <div
                                                    className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
                                                    style={{ width: `${upload.progress}%` }}
                                                />
                                            </div>
                                            <p className="text-xs text-cyan-400 mt-1">{upload.progress}%</p>
                                        </div>
                                    )}
                                </div>

                                {/* Status Icon */}
                                <div className="flex-shrink-0">
                                    {upload.status === 'success' && <CheckCircle size={24} className="text-green-500" />}
                                    {upload.status === 'error' && <AlertCircle size={24} className="text-red-500" />}
                                    {upload.status === 'uploading' && (
                                        <div className="w-6 h-6 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                                    )}
                                    {(upload.status === 'pending' || upload.status === 'success') && (
                                        <button
                                            onClick={() => removeUpload(index)}
                                            className="p-1 hover:bg-red-500/20 rounded"
                                        >
                                            <X size={20} className="text-gray-400" />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Error Message */}
                            {upload.error && (
                                <p className="mt-2 text-sm text-red-400">{upload.error}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
