import React, { useState } from 'react';
import { Save } from 'lucide-react';
import type { Experience, MediaVideo } from '../lib/types';
import { SummaryTab } from './tabs/SummaryTab';
import { MediaTab } from './tabs/MediaTab';
import { DemoTab } from './tabs/DemoTab';
import { NarrationTab } from './tabs/NarrationTab';
import { LinksTab } from './tabs/LinksTab';

interface ExperienceEditorProps {
    experience: Experience | null;
    videos: MediaVideo[];
    onUpdateVideo: (videoId: string, updates: Partial<MediaVideo>) => Promise<void>;
    onSave: (data: Partial<Experience>) => Promise<void>;
    onCancel: () => void;
}

type TabType = 'summary' | 'media' | 'demo' | 'narration' | 'links';

export const ExperienceEditor: React.FC<ExperienceEditorProps> = ({ experience, videos, onUpdateVideo, onSave, onCancel }) => {
    const [activeTab, setActiveTab] = useState<TabType>('summary');
    const [formData, setFormData] = useState<Partial<Experience>>(experience || {});
    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await onSave(formData);
        } finally {
            setSaving(false);
        }
    };

    const handleFillExample = () => {
        if (!confirm('Remplir avec un exemple complet ? Cela écrasera les données actuelles.')) return;

        const exampleData: Partial<Experience> = {
            title: "Série Déclics Saison 2",
            subtitle: "80% de plans IA sur 4 épisodes de 26 min. (scratch)",
            slug: "serie-declics-saison-2",
            description: "Une production ambitieuse utilisant les dernières avancées en IA générative pour créer une série documentaire complète.\n\nNous avons utilisé ComfyUI pour les pipelines de génération d'images, et Runway Gen-3 pour l'animation vidéo. Le son a été post-produit de manière traditionnelle mais assisté par IA pour le nettoyage.",
            tags: ["IA Générative", "Documentaire", "Automation", "ComfyUI"],
            tech_stack: ["Midjourney v6", "Runway Gen-3", "ComfyUI", "Topaz Video AI"],
            duration: "6 mois",
            difficulty: "Extrême",
            is_published: true,
            demo_type: 'link',
            demo_url: 'https://www.youtube.com/watch?v=example',
            demo_required_api_key_name: '',
            notebook_title: "Analyse de la production",
            notebook_url: "https://notebooklm.google.com/notebook/example",
            podcast_url: "https://notebooklm.google.com/notebook/example/audio",
            story_intro: "Le défi était de taille : produire 4 épisodes en un temps record avec une équipe réduite.",
            story_chapters: [
                { time: "00:00", title: "Le Brief Impossible", content: "Le client voulait du Pixar en 2 semaines..." },
                { time: "02:15", title: "Automation", content: "Création du script Python pour lier les API." }
            ],
            extra_links: [
                { label: "Dossier de Production (PDF)", url: "https://example.com/dossier.pdf", type: "doc" },
                { label: "Code Source Pipeline", url: "https://github.com/example/pipeline", type: "github" },
                { label: "Podcast NotebookLM", url: "https://notebooklm.google.com/example", type: "notebook" }
            ]
        };
        setFormData(exampleData);
        setActiveTab('summary');
    };

    const tabs: { id: TabType; label: string }[] = [
        { id: 'summary', label: 'Résumé' },
        { id: 'media', label: 'Media' },
        { id: 'demo', label: 'Demo & API' },
        { id: 'narration', label: 'Narration' },
        { id: 'links', label: 'Liens' },
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tab Navigation & Actions */}
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <div className="flex gap-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 font-medium transition-colors ${activeTab === tab.id
                                ? 'border-b-2 border-cyan-500 text-cyan-500'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={handleFillExample}
                        className="px-4 py-2 text-sm text-cyan-400 hover:text-cyan-300 border border-cyan-900/50 rounded hover:bg-cyan-900/20 transition-colors"
                        title="Remplir avec un exemple complet pour tester"
                    >
                        💡 Exemple
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 text-sm text-gray-400 hover:text-white"
                    >
                        Annuler
                    </button>
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 rounded flex items-center gap-2 text-sm font-medium"
                    >
                        <Save size={16} />
                        {saving ? '...' : 'Enregistrer'}
                    </button>
                </div>
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
                {activeTab === 'summary' && (
                    <SummaryTab formData={formData} onChange={setFormData} />
                )}

                {activeTab === 'media' && (
                    <MediaTab
                        formData={formData}
                        onChange={setFormData}
                        videos={videos}
                        onUpdateVideo={onUpdateVideo}
                    />
                )}

                {activeTab === 'demo' && (
                    <DemoTab formData={formData} onChange={setFormData} />
                )}

                {activeTab === 'narration' && (
                    <NarrationTab formData={formData} onChange={setFormData} videos={videos} />
                )}

                {activeTab === 'links' && (
                    <LinksTab formData={formData} onChange={setFormData} />
                )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-white/10">
                <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 rounded flex items-center gap-2"
                >
                    <Save size={18} />
                    {saving ? 'Sauvegarde...' : 'Enregistrer'}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded"
                >
                    Annuler
                </button>
            </div>
        </form>
    );
};
