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
        const index = uploads.length;

        setUploads(prev => prev.map((u, i) =>
            i === index ? { ...u, status: 'uploading' as const, progress: 50 } : u
        ));

        try {
            // Sanitize filename: remove accents and special chars
            const sanitizedName = file.name
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '') // Remove accents
                .replace(/[^a-zA-Z0-9.-]/g, '_'); // Replace special chars with _

            const fileName = `video-${Date.now()}-${sanitizedName}`;

            // Upload to storage
            const { error: uploadError } = await supabase.storage
                .from('videos')
                .upload(fileName, file);

            if (uploadError) throw uploadError;

            // Get public URL
            const { data: { publicUrl } } = supabase.storage
                .from('videos')
                .getPublicUrl(fileName);

            // Save to media_videos table
            const { error: dbError } = await (supabase
                .from('media_videos') as any)
                .insert({
                    filename: file.name,
                    storage_path: fileName,
                    public_url: publicUrl,
                    position: index
                });

            if (dbError) throw dbError;

            setUploads(prev => prev.map((u, i) =>
                i === index ? { ...u, status: 'success' as const, progress: 100 } : u
            ));

            onUploadComplete();
        } catch (error: any) {
            setUploads(prev => prev.map((u, i) =>
                i === index ? { ...u, status: 'error' as const, error: error.message } : u
            ));
        }
    };

    const removeUpload = (index: number) => {
        const upload = uploads[index];
        if (upload?.preview) URL.revokeObjectURL(upload.preview);
        setUploads(prev => prev.filter((_, i) => i !== index));
    };

    // Auto-clear successful uploads
    React.useEffect(() => {
        const successfulUploads = uploads.filter(u => u.status === 'success');
        if (successfulUploads.length > 0) {
            const timer = setTimeout(() => {
                setUploads(prev => prev.filter(u => u.status !== 'success'));
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [uploads]);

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
