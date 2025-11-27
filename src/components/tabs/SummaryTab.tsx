import React from 'react';
import type { Experience } from '../../lib/types';

interface SummaryTabProps {
    formData: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({ formData, onChange }) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        onChange({ ...formData, [name]: value });
    };

    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Sanitize slug: lowercase, replace spaces/special chars with hyphens, remove multiple hyphens
        const value = e.target.value
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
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
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    name="title"
                    placeholder="Titre de l'expérience *"
                    value={formData.title || ''}
                    onChange={handleInputChange}
                    className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                    required
                />
                <input
                    name="subtitle"
                    placeholder="Sous-titre"
                    value={formData.subtitle || ''}
                    onChange={handleInputChange}
                    className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                />
                <div className="space-y-1">
                    <input
                        name="slug"
                        placeholder="Slug (ex: mon-projet) *"
                        value={formData.slug || ''}
                        onChange={handleSlugChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                        required
                    />
                    <p className="text-xs text-gray-500">Format URL: minuscules, chiffres et tirets uniquement.</p>
                </div>
                <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={formData.is_published || false}
                            onChange={(e) => onChange({ ...formData, is_published: e.target.checked })}
                            className="w-5 h-5 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                        />
                        <span className="text-white">Publié</span>
                    </label>
                </div>
            </div>

            <textarea
                name="description"
                placeholder="Description détaillée"
                value={formData.description || ''}
                onChange={handleInputChange}
                className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white h-32"
            />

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
