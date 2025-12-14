import React, { useEffect, useState } from 'react';
import { MFAEnrollment } from '../../components/MFAEnrollment';
import { supabase } from '../../lib/supabaseClient';
import type { SiteSettings } from '../../lib/types';
import { Save } from 'lucide-react';

export const AdminSettings: React.FC = () => {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    async function fetchSettings() {
        const { data } = await supabase.from('site_settings').select('*').single();
        if (data) setSettings(data);
        setLoading(false);
    }

    async function handleSave() {
        if (!settings) return;
        setSaving(true);
        const { error } = await supabase
            .from('site_settings')
            // @ts-ignore
            .update({
                about_text: settings.about_text,
                values_section: settings.values_section
            })
            .eq('id', settings.id);

        if (error) alert('Erreur: ' + error.message);
        else alert('Paramètres sauvegardés !');
        setSaving(false);
    }

    if (loading) return <div>Chargement...</div>;

    return (
        <div className="space-y-8 max-w-4xl">
            <h1 className="text-3xl font-bold">Paramètres</h1>

            <div className="p-6 bg-neutral-900 rounded-xl border border-white/10 space-y-6">
                <h2 className="text-xl font-bold">Contenu du Site</h2>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                        Texte "À propos" (Page d'accueil)
                    </label>
                    <textarea
                        value={settings?.about_text || ''}
                        onChange={e => setSettings(settings ? { ...settings, about_text: e.target.value } : null)}
                        rows={6}
                        className="w-full bg-black border border-white/20 rounded-lg p-4 text-white focus:border-cyan-500 outline-none"
                        placeholder="Présentation de l'équipe..."
                    />
                </div>

                <hr className="border-white/10" />

                <h2 className="text-xl font-bold">Valeurs & Transparence</h2>
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Titre de section</label>
                            <input
                                value={settings?.values_section?.title || ''}
                                onChange={e => {
                                    if (!settings) return;
                                    const newValues = { ...settings.values_section!, title: e.target.value };
                                    setSettings({ ...settings, values_section: newValues });
                                }}
                                className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Sous-titre</label>
                            <input
                                value={settings?.values_section?.subtitle || ''}
                                onChange={e => {
                                    if (!settings) return;
                                    const newValues = { ...settings.values_section!, subtitle: e.target.value };
                                    setSettings({ ...settings, values_section: newValues });
                                }}
                                className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {settings?.values_section?.cards?.map((card, idx) => (
                            <div key={idx} className="p-4 bg-black/40 rounded-lg border border-white/10 space-y-3">
                                <label className="text-xs font-bold text-gray-500 uppercase">Carte {idx + 1}</label>
                                <input
                                    value={card.title}
                                    placeholder="Titre"
                                    onChange={e => {
                                        if (!settings) return;
                                        const newCards = [...(settings.values_section?.cards || [])];
                                        newCards[idx] = { ...newCards[idx], title: e.target.value };
                                        setSettings({
                                            ...settings,
                                            values_section: { ...settings.values_section!, cards: newCards }
                                        });
                                    }}
                                    className="w-full bg-black border border-white/20 rounded p-2 text-white text-sm"
                                />
                                <textarea
                                    value={card.text}
                                    placeholder="Description"
                                    rows={4}
                                    onChange={e => {
                                        if (!settings) return;
                                        const newCards = [...(settings.values_section?.cards || [])];
                                        newCards[idx] = { ...newCards[idx], text: e.target.value };
                                        setSettings({
                                            ...settings,
                                            values_section: { ...settings.values_section!, cards: newCards }
                                        });
                                    }}
                                    className="w-full bg-black border border-white/20 rounded p-2 text-white text-sm resize-none"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center gap-2 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium disabled:opacity-50"
                    >
                        <Save size={18} />
                        {saving ? 'Sauvegarde...' : 'Sauvegarder'}
                    </button>
                </div>
            </div>

            <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                <h2 className="text-xl font-bold mb-4">Sécurité</h2>
                <MFAEnrollment onEnrolled={() => { }} />
            </div>
        </div >
    );
};
