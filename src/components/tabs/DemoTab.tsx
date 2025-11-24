import React from 'react';
import { AlertCircle } from 'lucide-react';
import type { Experience } from '../../lib/types';

interface DemoTabProps {
    formData: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
}

export const DemoTab: React.FC<DemoTabProps> = ({ formData, onChange }) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onChange({ ...formData, [name]: value || null });
    };

    return (
        <div className="space-y-6">
            {/* Security Notice */}
            <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg flex gap-3">
                <AlertCircle size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-300">
                    <p className="font-medium text-white mb-1">🔒 Sécurité des clés API</p>
                    <p>
                        Les clés API des utilisateurs ne sont <strong>jamais stockées</strong> dans la base de données.
                        Elles restent uniquement dans le navigateur de l'utilisateur et ne transitent jamais par nos serveurs.
                    </p>
                </div>
            </div>

            {/* Demo Type */}
            <div>
                <label className="block text-sm font-medium mb-2">Type de démo</label>
                <select
                    name="demo_type"
                    value={formData.demo_type || 'none'}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                >
                    <option value="none">Aucune</option>
                    <option value="embed">Embed (Iframe intégré)</option>
                    <option value="link">Lien externe</option>
                </select>
            </div>

            {/* Demo URL */}
            {formData.demo_type && formData.demo_type !== 'none' && (
                <div>
                    <label className="block text-sm font-medium mb-2">
                        {formData.demo_type === 'embed' ? 'URL de l\'iframe' : 'URL de la démo'}
                    </label>
                    <input
                        name="demo_url"
                        placeholder={formData.demo_type === 'embed'
                            ? 'https://example.vercel.app'
                            : 'https://demo.example.com'}
                        value={formData.demo_url || ''}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                        {formData.demo_type === 'embed'
                            ? 'Cette URL sera affichée dans un iframe sur la page de détail'
                            : 'Un bouton "Ouvrir la démo" redirigera vers cette URL'}
                    </p>
                </div>
            )}

            {/* Required API Key */}
            {formData.demo_type === 'embed' && (
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Clé API requise (optionnel)
                    </label>
                    <input
                        name="demo_required_api_key_name"
                        placeholder="OPENAI_API_KEY, GEMINI_API_KEY, etc."
                        value={formData.demo_required_api_key_name || ''}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                        Si renseigné, un ApiGatekeeper sera affiché pour que l'utilisateur saisisse sa clé API.
                        La clé ne sera jamais stockée et restera dans le navigateur.
                    </p>
                </div>
            )}
        </div>
    );
};
