import React from 'react';
import { Share2, CheckCircle, AlertTriangle } from 'lucide-react';
import type { Experience } from '../../lib/types';

interface Step4Props {
    data: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
}

export const Step4Publish: React.FC<Step4Props> = ({ data, onChange }) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        onChange({
            ...data,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        });
    };

    const handleLinkChange = (index: number, field: 'label' | 'url', value: string) => {
        const links = data.extra_links || [];
        const updated = [...links];
        updated[index] = { ...updated[index], [field]: value };
        onChange({ ...data, extra_links: updated });
    };

    const addLink = () => {
        onChange({
            ...data,
            extra_links: [...(data.extra_links || []), { label: '', url: '' }]
        });
    };

    const removeLink = (index: number) => {
        onChange({
            ...data,
            extra_links: (data.extra_links || []).filter((_, i) => i !== index)
        });
    };

    // Validation
    const checks = [
        { label: 'Titre défini', valid: !!data.title },
        { label: 'Slug valide', valid: !!data.slug },
        { label: 'Description remplie', valid: !!data.description },
        { label: 'Vidéo Hero ou Image de fond', valid: !!data.hero_video_id || !!data.background_image_url },
        { label: 'Chapitres narratifs', valid: (data.story_chapters?.length || 0) > 0 },
    ];

    const isReady = checks.every(c => c.valid);

    return (
        <div className="p-8 space-y-8">
            <section className="space-y-6">
                <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                    <Share2 size={24} />
                    Liens & Ressources Externes
                </h2>

                <div className="space-y-4">
                    {(data.extra_links || []).map((link, index) => (
                        <div key={index} className="flex gap-4 items-start">
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    placeholder="Nom (ex: Dossier de production, Code Source...)"
                                    value={link.label}
                                    onChange={(e) => handleLinkChange(index, 'label', e.target.value)}
                                    className="bg-black border border-white/20 rounded-lg px-4 py-2 text-white focus:border-cyan-500 outline-none"
                                />
                                <input
                                    placeholder="URL"
                                    value={link.url}
                                    onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                                    className="bg-black border border-white/20 rounded-lg px-4 py-2 text-white focus:border-cyan-500 outline-none"
                                />
                            </div>
                            <button
                                onClick={() => removeLink(index)}
                                className="p-2 text-red-400 hover:bg-red-900/20 rounded-lg"
                            >
                                <AlertTriangle size={20} />
                            </button>
                        </div>
                    ))}

                    <button
                        onClick={addLink}
                        className="text-sm text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-2"
                    >
                        + Ajouter un lien
                    </button>
                </div>
            </section>

            <div className="w-full h-px bg-white/10" />

            <section className="space-y-6">
                <h2 className="text-xl font-bold text-green-400 flex items-center gap-2">
                    <CheckCircle size={24} />
                    Vérification & Publication
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-neutral-800/50 rounded-xl p-6 border border-white/5">
                        <h3 className="font-bold mb-4 text-gray-300">Checklist</h3>
                        <div className="space-y-3">
                            {checks.map((check, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${check.valid ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                        }`}>
                                        {check.valid ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                    </div>
                                    <span className={check.valid ? 'text-gray-300' : 'text-gray-500'}>
                                        {check.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className={`p-6 rounded-xl border transition-colors ${data.is_published
                            ? 'bg-green-900/20 border-green-500/50'
                            : 'bg-neutral-800/50 border-white/10'
                            }`}>
                            <div className="flex items-center justify-between mb-4">
                                <span className="font-bold text-lg text-white">État du projet</span>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${data.is_published ? 'bg-green-500 text-black' : 'bg-yellow-500 text-black'
                                    }`}>
                                    {data.is_published ? 'Publié' : 'Brouillon'}
                                </div>
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        name="is_published"
                                        checked={data.is_published || false}
                                        onChange={handleInputChange}
                                        className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                </div>
                                <span className="text-sm font-medium text-gray-300">
                                    Rendre ce projet public
                                </span>
                            </label>

                            {!isReady && data.is_published && (
                                <p className="mt-4 text-xs text-yellow-500 flex items-center gap-2">
                                    <AlertTriangle size={14} />
                                    Attention: Certains éléments recommandés sont manquants.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
