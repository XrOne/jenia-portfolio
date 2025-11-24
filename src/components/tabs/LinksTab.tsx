import React from 'react';
import type { Experience } from '../../lib/types';
import { Plus, Trash2, ExternalLink } from 'lucide-react';

interface LinksTabProps {
    formData: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
}

export const LinksTab: React.FC<LinksTabProps> = ({ formData, onChange }) => {
    const links = formData.extra_links || [];

    const handleAddLink = () => {
        onChange({
            ...formData,
            extra_links: [...links, { label: '', url: '' }]
        });
    };

    const handleRemoveLink = (index: number) => {
        onChange({
            ...formData,
            extra_links: links.filter((_, i) => i !== index)
        });
    };

    const handleLinkChange = (index: number, field: 'label' | 'url', value: string) => {
        const updated = [...links];
        updated[index] = { ...updated[index], [field]: value };
        onChange({ ...formData, extra_links: updated });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-medium">Liens externes supplémentaires</h3>
                    <p className="text-sm text-gray-400 mt-1">
                        Ajoutez des liens vers GitHub, documentation technique, démos clients, etc.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleAddLink}
                    className="flex items-center gap-1 px-3 py-1 bg-cyan-600 hover:bg-cyan-500 rounded text-sm"
                >
                    <Plus size={16} />
                    Ajouter
                </button>
            </div>

            <div className="space-y-3">
                {links.map((link, index) => (
                    <div key={index} className="p-4 bg-black/30 border border-white/10 rounded-lg">
                        <div className="flex items-start gap-3">
                            <ExternalLink size={18} className="text-gray-400 mt-2 flex-shrink-0" />
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                                <input
                                    placeholder="Label (ex: Repo GitHub)"
                                    value={link.label}
                                    onChange={(e) => handleLinkChange(index, 'label', e.target.value)}
                                    className="bg-black border border-white/20 rounded px-3 py-2 text-white text-sm"
                                />
                                <input
                                    placeholder="URL"
                                    value={link.url}
                                    onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                                    className="bg-black border border-white/20 rounded px-3 py-2 text-white text-sm"
                                />
                            </div>
                            <button
                                type="button"
                                onClick={() => handleRemoveLink(index)}
                                className="p-2 text-red-400 hover:text-red-300 flex-shrink-0"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}

                {links.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-8 border border-dashed border-white/10 rounded">
                        Aucun lien externe. Cliquez sur "Ajouter" pour commencer.
                    </p>
                )}
            </div>

            <div className="bg-gray-800/20 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400">
                    💡 <strong>Exemples de liens</strong> : Repo GitHub, Documentation technique,
                    Démo client, Article de blog, Présentation, Tutoriel vidéo, etc.
                </p>
            </div>
        </div>
    );
};
