import React, { useState } from 'react';
import { Save } from 'lucide-react';
import type { Experience } from '../lib/types';
import { SummaryTab } from './tabs/SummaryTab';
import { MediaTab } from './tabs/MediaTab';
import { DemoTab } from './tabs/DemoTab';
import { NarrationTab } from './tabs/NarrationTab';
import { LinksTab } from './tabs/LinksTab';

interface ExperienceEditorProps {
    experience: Experience | null;
    onSave: (data: Partial<Experience>) => Promise<void>;
    onCancel: () => void;
}

type TabType = 'summary' | 'media' | 'demo' | 'narration' | 'links';

export const ExperienceEditor: React.FC<ExperienceEditorProps> = ({ experience, onSave, onCancel }) => {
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
                    <MediaTab formData={formData} onChange={setFormData} />
                )}

                {activeTab === 'demo' && (
                    <DemoTab formData={formData} onChange={setFormData} />
                )}

                {activeTab === 'narration' && (
                    <NarrationTab formData={formData} onChange={setFormData} />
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
