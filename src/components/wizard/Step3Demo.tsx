import React from 'react';
import { Code, Shield, Globe, Lock } from 'lucide-react';
import type { Experience } from '../../lib/types';

interface Step3Props {
    data: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
}

export const Step3Demo: React.FC<Step3Props> = ({ data, onChange }) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onChange({ ...data, [name]: value || null });
    };

    return (
        <div className="p-8 space-y-8">
            <section className="space-y-6">
                <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                    <Code size={24} />
                    Démo Interactive & Sandbox
                </h2>

                <div className="bg-neutral-800/50 rounded-xl p-6 border border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Demo Type */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-300">Type de Démo</label>
                            <div className="space-y-3">
                                <label className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${data.demo_type === 'embed'
                                        ? 'bg-cyan-900/20 border-cyan-500'
                                        : 'bg-black border-white/10 hover:border-white/30'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="demo_type"
                                        value="embed"
                                        checked={data.demo_type === 'embed'}
                                        onChange={handleInputChange}
                                        className="text-cyan-600 focus:ring-cyan-500"
                                    />
                                    <div>
                                        <span className="block font-medium text-white">Embed (iFrame)</span>
                                        <span className="text-xs text-gray-400">Intégrer une application web complète (Streamlit, Gradio, Vercel...)</span>
                                    </div>
                                </label>

                                <label className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${data.demo_type === 'link'
                                        ? 'bg-cyan-900/20 border-cyan-500'
                                        : 'bg-black border-white/10 hover:border-white/30'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="demo_type"
                                        value="link"
                                        checked={data.demo_type === 'link'}
                                        onChange={handleInputChange}
                                        className="text-cyan-600 focus:ring-cyan-500"
                                    />
                                    <div>
                                        <span className="block font-medium text-white">Lien Externe</span>
                                        <span className="text-xs text-gray-400">Rediriger l'utilisateur vers un site externe</span>
                                    </div>
                                </label>

                                <label className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${data.demo_type === 'none' || !data.demo_type
                                        ? 'bg-cyan-900/20 border-cyan-500'
                                        : 'bg-black border-white/10 hover:border-white/30'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="demo_type"
                                        value="none"
                                        checked={data.demo_type === 'none' || !data.demo_type}
                                        onChange={handleInputChange}
                                        className="text-cyan-600 focus:ring-cyan-500"
                                    />
                                    <div>
                                        <span className="block font-medium text-white">Aucune Démo</span>
                                        <span className="text-xs text-gray-400">Projet purement narratif ou vidéo</span>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Configuration */}
                        <div className="space-y-6">
                            {data.demo_type !== 'none' && (
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-gray-300">
                                        {data.demo_type === 'embed' ? 'URL de l\'application (Embed)' : 'URL de destination'}
                                    </label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            name="demo_url"
                                            placeholder="https://..."
                                            value={data.demo_url || ''}
                                            onChange={handleInputChange}
                                            className="w-full bg-black border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white focus:border-cyan-500 outline-none"
                                        />
                                    </div>
                                </div>
                            )}

                            {data.demo_type === 'embed' && (
                                <div className="p-4 bg-cyan-900/10 border border-cyan-500/30 rounded-lg">
                                    <h3 className="text-sm font-bold text-cyan-400 flex items-center gap-2 mb-2">
                                        <Shield size={16} />
                                        Sécurité & API Keys
                                    </h3>
                                    <p className="text-xs text-gray-400 mb-4">
                                        Si votre démo nécessite une clé API (OpenAI, Anthropic, Gemini...), indiquez le nom du service.
                                        L'utilisateur sera invité à entrer sa propre clé de manière sécurisée (stockage local uniquement).
                                    </p>

                                    <label className="block text-xs font-medium mb-1 text-gray-300">Nom du service requis</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                                        <select
                                            name="demo_required_api_key_name"
                                            value={data.demo_required_api_key_name || ''}
                                            onChange={handleInputChange}
                                            className="w-full bg-black border border-white/20 rounded-lg pl-10 pr-4 py-2 text-white text-sm focus:border-cyan-500 outline-none appearance-none"
                                        >
                                            <option value="">Aucune clé requise</option>
                                            <option value="OpenAI API Key">OpenAI API Key</option>
                                            <option value="Anthropic API Key">Anthropic API Key</option>
                                            <option value="Gemini API Key">Gemini API Key</option>
                                            <option value="Replicate API Token">Replicate API Token</option>
                                            <option value="HuggingFace Token">HuggingFace Token</option>
                                            <option value="Midjourney API Key">Midjourney API Key</option>
                                        </select>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
