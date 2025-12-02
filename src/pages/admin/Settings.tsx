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
            .update({ about_text: settings.about_text })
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

                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium disabled:opacity-50"
                >
                    <Save size={18} />
                    {saving ? 'Sauvegarde...' : 'Sauvegarder'}
                </button>
            </div>

            <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                <h2 className="text-xl font-bold mb-4">Sécurité</h2>
                <MFAEnrollment onEnrolled={() => { }} />
            </div>
        </div>
    );
};
