import React, { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import type { Experience } from '../lib/types';

interface ExperienceImageUploaderProps {
    experience: Experience;
    onUploadComplete: () => void;
}

export const ExperienceImageUploader: React.FC<ExperienceImageUploaderProps> = ({
    experience,
    onUploadComplete
}) => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);

    const handleFileChange = (file: File | null) => {
        setImageFile(file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview(null);
        }
    };

    const handleUpload = async () => {
        if (!imageFile) return;
        setUploading(true);

        try {
            const fileName = `exp-${experience.slug}-${Date.now()}.jpg`;
            const filePath = `experience-backgrounds/${fileName}`;

            // Upload to storage
            const { error: uploadError } = await supabase.storage
                .from('images')
                .upload(filePath, imageFile);

            if (uploadError) throw uploadError;

            // Get public URL
            const { data: { publicUrl } } = supabase.storage
                .from('images')
                .getPublicUrl(filePath);

            // Update experience
            const { error: updateError } = await (supabase
                .from('experiences') as any)
                .update({ background_image_url: publicUrl })
                .eq('id', experience.id);

            if (updateError) throw updateError;

            setImageFile(null);
            setPreview(null);
            onUploadComplete();
        } catch (error: any) {
            alert('❌ Erreur : ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    const handleRemove = async () => {
        if (!experience.background_image_url) return;
        if (!confirm('Supprimer l\'image de fond ?')) return;

        try {
            // Extract path from URL
            const url = new URL(experience.background_image_url);
            const path = url.pathname.split('/').slice(-2).join('/');

            // Delete from storage
            await supabase.storage
                .from('images')
                .remove([path]);

            // Update experience
            await (supabase
                .from('experiences') as any)
                .update({ background_image_url: null })
                .eq('id', experience.id);

            onUploadComplete();
        } catch (error: any) {
            alert('❌ Erreur : ' + error.message);
        }
    };

    return (
        <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2">
                <ImageIcon size={18} />
                Image de fond
            </h4>

            {/* Current Image */}
            {experience.background_image_url && !preview && (
                <div className="relative group">
                    <div
                        className="w-full h-48 bg-cover bg-center rounded-lg border border-white/10"
                        style={{ backgroundImage: `url(${experience.background_image_url})` }}
                    />
                    <button
                        onClick={handleRemove}
                        className="absolute top-2 right-2 p-2 bg-red-600 hover:bg-red-500 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* Preview */}
            {preview && (
                <div className="relative">
                    <div
                        className="w-full h-48 bg-cover bg-center rounded-lg border border-cyan-500/50"
                        style={{ backgroundImage: `url(${preview})` }}
                    />
                    <button
                        onClick={() => handleFileChange(null)}
                        className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black rounded"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* Upload */}
            <div className="flex gap-2">
                <label className="flex-1 px-4 py-2 bg-neutral-800 border border-white/20 rounded cursor-pointer hover:border-white/40 transition-colors text-center">
                    {imageFile ? imageFile.name : 'Choisir une image'}
                    <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileChange(e.currentTarget.files?.[0] || null)}
                    />
                </label>

                {imageFile && (
                    <button
                        onClick={handleUpload}
                        disabled={uploading}
                        className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 rounded"
                    >
                        {uploading ? 'Upload...' : 'Upload'}
                    </button>
                )}
            </div>
        </div>
    );
};
