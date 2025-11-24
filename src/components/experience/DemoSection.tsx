import React, { useState } from 'react';
import { ExternalLink, Lock } from 'lucide-react';

interface DemoSectionProps {
    demoType: 'embed' | 'link';
    demoUrl: string;
    requiredApiKeyName?: string | null;
}

export const DemoSection: React.FC<DemoSectionProps> = ({ demoType, demo Url, requiredApiKeyName }) => {
    const [apiKey, setApiKey] = useState('');
    const [showDemo, setShowDemo] = useState(!requiredApiKeyName);

    const handleUnlock = () => {
        if (apiKey.trim()) {
            setShowDemo(true);
        }
    };

    return (
        <section>
            <h2 className="text-3xl font-bold mb-6">Démo Interactive</h2>

            {/* Security Notice */}
            {requiredApiKeyName && (
                <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <div className="flex items-start gap-3">
                        <Lock size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                            <p className="font-medium text-white mb-1">🔒 Votre clé API est sécurisée</p>
                            <p className="text-gray-300">
                                Votre clé <strong>{requiredApiKeyName}</strong> n'est ni stockée ni envoyée à nos serveurs.
                                Elle reste uniquement dans votre navigateur.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* API Key Input */}
            {requiredApiKeyName && !showDemo && (
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">
                        Entrez votre clé {requiredApiKeyName}
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="password"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="sk-..."
                            className="flex-1 bg-black border border-white/20 rounded px-4 py-2 text-white"
                        />
                        <button
                            onClick={handleUnlock}
                            disabled={!apiKey.trim()}
                            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 rounded"
                        >
                            Déverrouiller
                        </button>
                    </div>
                </div>
            )}

            {/* Demo Display */}
            {showDemo && (
                <>
                    {demoType === 'embed' ? (
                        <div className="relative w-full h-[600px] border border-white/10 rounded-lg overflow-hidden bg-black">
                            <iframe
                                src={`${demoUrl}${apiKey ? `?apiKey=${encodeURIComponent(apiKey)}` : ''}`}
                                className="w-full h-full"
                                allow="clipboard-write"
                                sandbox="allow-scripts allow-same-origin allow-forms"
                            />
                        </div>
                    ) : (
                        <a
                            href={demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors"
                        >
                            <ExternalLink size={20} />
                            Ouvrir la démo
                        </a>
                    )}
                </>
            )}
        </section>
    );
};
