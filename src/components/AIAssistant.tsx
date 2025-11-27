import React, { useState, useEffect } from 'react';
import { Sparkles, Settings, Check, X, Loader2, Wand2 } from 'lucide-react';
import { GeminiService } from '../lib/gemini';

interface AIAssistantProps {
    onApply: (text: string) => void;
    initialText?: string;
    context?: string; // e.g., the title of the project
    mode: 'description' | 'story';
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onApply, initialText = '', context = '', mode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [apiKey, setApiKey] = useState('');
    const [showKeyInput, setShowKeyInput] = useState(false);
    const [loading, setLoading] = useState(false);
    const [generatedText, setGeneratedText] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const storedKey = localStorage.getItem('gemini_api_key');
        if (storedKey) setApiKey(storedKey);
    }, []);

    const handleSaveKey = () => {
        if (apiKey.trim()) {
            localStorage.setItem('gemini_api_key', apiKey);
            setShowKeyInput(false);
        }
    };

    const handleAction = async (action: 'reformulate_pro' | 'reformulate_creative' | 'reformulate_concise' | 'generate') => {
        if (!apiKey) {
            setShowKeyInput(true);
            return;
        }

        setLoading(true);
        setError('');
        const service = new GeminiService(apiKey);

        try {
            let result = '';
            if (action === 'generate') {
                result = await service.generateFromContext(context, mode);
            } else {
                const tone = action.split('_')[1] as 'professional' | 'creative' | 'concise';
                // Use initialText if available, otherwise context
                const sourceText = initialText || context;
                if (!sourceText) {
                    throw new Error("Aucun texte source ou contexte pour générer.");
                }
                result = await service.reformulate(sourceText, tone);
            }
            setGeneratedText(result);
        } catch (err: any) {
            setError(err.message || "Erreur lors de la génération");
            if (err.message?.includes('API key')) {
                setShowKeyInput(true);
            } else if (err.message?.includes('429') || err.message?.includes('quota')) {
                setError("Quota gratuit dépassé. Veuillez patienter une minute avant de réessayer.");
            }
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 text-xs px-2 py-1 rounded border border-cyan-900/50 hover:bg-cyan-900/20"
                title="Assistant IA"
            >
                <Sparkles size={12} />
                IA Assist
            </button>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-neutral-900 border border-white/10 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-white/10 bg-white/5">
                    <h3 className="font-bold flex items-center gap-2 text-cyan-400">
                        <Sparkles size={18} />
                        Assistant Gemini
                    </h3>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setShowKeyInput(!showKeyInput)}
                            className="p-1 text-gray-400 hover:text-white"
                            title="Configurer clé API"
                        >
                            <Settings size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="p-1 text-gray-400 hover:text-white"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-6">
                    {/* API Key Input */}
                    {(showKeyInput || !apiKey) && (
                        <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg">
                            <label className="block text-sm font-medium mb-2 text-blue-200">Clé API Gemini (Google AI Studio)</label>
                            <div className="flex gap-2">
                                <input
                                    type="password"
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                    placeholder="Collez votre clé API ici..."
                                    className="flex-1 bg-black border border-blue-500/30 rounded px-3 py-2 text-white text-sm"
                                />
                                <button
                                    type="button"
                                    onClick={handleSaveKey}
                                    className="px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white text-sm"
                                >
                                    Sauvegarder
                                </button>
                            </div>
                            <p className="text-xs text-blue-300 mt-2">
                                La clé est stockée uniquement dans votre navigateur.
                                <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline ml-1">Obtenir une clé</a>
                            </p>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => handleAction('generate')}
                            disabled={loading || !context}
                            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-left transition-colors disabled:opacity-50"
                        >
                            <div className="flex items-center gap-2 mb-1 text-cyan-400">
                                <Wand2 size={16} />
                                <span className="font-medium text-sm">Générer</span>
                            </div>
                            <p className="text-xs text-gray-400">Créer à partir du titre "{context}"</p>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleAction('reformulate_pro')}
                            disabled={loading || !initialText}
                            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-left transition-colors disabled:opacity-50"
                        >
                            <div className="flex items-center gap-2 mb-1 text-purple-400">
                                <Sparkles size={16} />
                                <span className="font-medium text-sm">Reformuler (Pro)</span>
                            </div>
                            <p className="text-xs text-gray-400">Ton professionnel et élégant</p>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleAction('reformulate_creative')}
                            disabled={loading || !initialText}
                            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-left transition-colors disabled:opacity-50"
                        >
                            <div className="flex items-center gap-2 mb-1 text-pink-400">
                                <Sparkles size={16} />
                                <span className="font-medium text-sm">Reformuler (Créatif)</span>
                            </div>
                            <p className="text-xs text-gray-400">Ton inspirant et dynamique</p>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleAction('reformulate_concise')}
                            disabled={loading || !initialText}
                            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-left transition-colors disabled:opacity-50"
                        >
                            <div className="flex items-center gap-2 mb-1 text-green-400">
                                <Sparkles size={16} />
                                <span className="font-medium text-sm">Résumer</span>
                            </div>
                            <p className="text-xs text-gray-400">Plus court et percutant</p>
                        </button>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="p-3 bg-red-500/20 border border-red-500/50 rounded text-red-200 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Result */}
                    {loading ? (
                        <div className="flex items-center justify-center py-8 text-cyan-400">
                            <Loader2 size={24} className="animate-spin mr-2" />
                            Génération en cours...
                        </div>
                    ) : generatedText && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                            <div className="bg-black/50 border border-white/10 rounded-lg p-4">
                                <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">Résultat</label>
                                <p className="text-gray-200 whitespace-pre-wrap">{generatedText}</p>
                            </div>
                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setGeneratedText('')}
                                    className="px-4 py-2 text-gray-400 hover:text-white text-sm"
                                >
                                    Ignorer
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        onApply(generatedText);
                                        setIsOpen(false);
                                    }}
                                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded text-white text-sm flex items-center gap-2"
                                >
                                    <Check size={16} />
                                    Appliquer
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
