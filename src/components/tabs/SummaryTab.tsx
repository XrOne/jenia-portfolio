import React from 'react';
import type { Experience } from '../../lib/types';
import { AIAssistant } from '../AIAssistant';

interface SummaryTabProps {
    formData: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({ formData, onChange }) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        onChange({
            ...formData,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        });
    };

    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
            .toLowerCase()
            .replace(/[^a-z0-9-]/g, '-') // Replace non-alphanumeric chars with hyphens
            .replace(/-+/g, '-')         // Replace multiple hyphens with single hyphen
            .replace(/^-|-$/g, '');      // Remove leading/trailing hyphens

        onChange({ ...formData, slug: value });
    };

    const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const tags = e.target.value.split(',').map(t => t.trim()).filter(t => t);
        onChange({ ...formData, tags });
    };

    const handleTechStackChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const tech_stack = e.target.value.split(',').map(t => t.trim()).filter(t => t);
        onChange({ ...formData, tech_stack });
    };

    return (
        <div className="space-y-6">
            {/* Title & Slug */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    name="title"
                    placeholder="Titre du projet"
                    value={formData.title || ''}
                    onChange={handleInputChange}
                    className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                />
                <input
                    name="subtitle"
                    placeholder="Sous-titre (court)"
                    value={formData.subtitle || ''}
                    onChange={handleInputChange}
                    className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <input
                        name="slug"
                        placeholder="slug-url-friendly"
                        value={formData.slug || ''}
                        onChange={handleSlugChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white font-mono text-sm"
                    />
                    <p className="text-xs text-gray-500 mt-1">Format URL: minuscules, chiffres et tirets uniquement.</p>
                </div>
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        name="is_published"
                        checked={formData.is_published || false}
                        onChange={handleInputChange}
                        className="w-5 h-5 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                    />
                    <label className="text-sm font-medium">Publié</label>
                </div>
            </div>

            {/* Description */}
            <div>
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium">Description détaillée</label>
                    <AIAssistant
                        mode="description"
                        context={formData.title || ''}
                        initialText={formData.description || ''}
                        onApply={(text) => onChange({ ...formData, description: text })}
                    />
                </div>
                <textarea
                    name="description"
                    placeholder="Description complète du projet..."
                    value={formData.description || ''}
                    onChange={handleInputChange}
                    className="w-full h-32 bg-black border border-white/20 rounded px-4 py-2 text-white resize-none"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1 text-gray-300">Tags</label>
                    <textarea
                        name="tags"
                        placeholder="Tags (séparés par des virgules)"
                        value={formData.tags?.join(', ') || ''}
                        onChange={handleTagsChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white h-24 resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">Mots-clés pour le filtrage (ex: IA, Vidéo, Automation)</p>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1 text-gray-300">Tech Stack</label>
                    <textarea
                        name="tech_stack"
                        placeholder="Tech Stack (ex: ComfyUI, Flux, Veo, RunComfy)"
                        value={formData.tech_stack?.join(', ') || ''}
                        onChange={handleTechStackChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white h-24 resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">Outils et technologies utilisés</p>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1 text-gray-300">Durée</label>
                    <input
                        name="duration"
                        placeholder="Durée (ex: 2h)"
                        value={formData.duration || ''}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1 text-gray-300">Difficulté</label>
                    <input
                        name="difficulty"
                        placeholder="Difficulté (ex: Intermédiaire)"
                        value={formData.difficulty || ''}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                    />
                </div>
            </div>
        </div>
    );
};
