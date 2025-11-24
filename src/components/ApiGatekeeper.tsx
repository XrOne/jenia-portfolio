import React, { useState } from 'react';
import { Key, ShieldCheck } from 'lucide-react';

interface ApiGatekeeperProps {
    config: {
        requiredKey: string;
    };
    onUnlock: (apiKey: string) => void;
}

export const ApiGatekeeper: React.FC<ApiGatekeeperProps> = ({ config, onUnlock }) => {
    const [apiKey, setApiKey] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (apiKey.trim().length > 5) onUnlock(apiKey);
    };

    return (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md p-6">
            <div className="max-w-md w-full bg-neutral-900 border border-white/10 p-8 rounded-2xl shadow-2xl relative overflow-hidden">
                <div className="relative z-10 text-center">
                    <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-cyan-500/20">
                        <Key size={32} className="text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Accès Sécurisé</h3>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                        Nécessite votre propre clé API <span className="text-cyan-400 font-mono mx-1">{config.requiredKey}</span>.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="password"
                            placeholder={`Votre ${config.requiredKey}...`}
                            className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white text-center font-mono text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                        />
                        <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-3 rounded-lg font-mono text-sm transition-colors flex items-center justify-center gap-2">
                            <ShieldCheck size={16} /> Déverrouiller
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
