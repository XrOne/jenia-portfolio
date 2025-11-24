import React, { useState } from 'react';
import { Activity, ExternalLink } from 'lucide-react';
import { ApiGatekeeper } from './ApiGatekeeper';
import type { ProjectDisplay } from '../lib/types';

interface WorkflowWorkspaceProps {
    project: ProjectDisplay;
}

export const WorkflowWorkspace: React.FC<WorkflowWorkspaceProps> = ({ project }) => {
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [userKey, setUserKey] = useState<string | null>(null);

    const handleUnlock = (key: string) => {
        setUserKey(key);
        setIsUnlocked(true);
    };

    return (
        <div className="flex-1 bg-black relative h-full flex flex-col">
            <div className="h-12 border-b border-white/10 bg-neutral-900/50 flex items-center justify-between px-4">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                    <Activity size={14} className={isUnlocked ? "text-green-500" : "text-gray-600"} />
                    <span>STATUS: {isUnlocked ? 'LIVE' : 'LOCKED'}</span>
                </div>
                {isUnlocked && project.appConfig.mode === 'embed' && (
                    <button onClick={() => window.open(project.appConfig.url, '_blank')} className="p-1.5 hover:bg-white/10 rounded text-gray-400 hover:text-white">
                        <ExternalLink size={14} />
                    </button>
                )}
            </div>

            <div className="flex-1 relative overflow-hidden bg-neutral-950 flex items-center justify-center">
                {!isUnlocked && (
                    <div className="absolute inset-0">
                        <div className="absolute inset-0 bg-cover bg-center opacity-20 blur-sm scale-105" style={{ backgroundImage: `url(${project.appConfig.placeholderImage})` }} />
                        <ApiGatekeeper config={project.appConfig} onUnlock={handleUnlock} />
                    </div>
                )}
                {isUnlocked && (
                    <div className="w-full h-full animate-in fade-in duration-500">
                        {project.appConfig.mode === 'embed' ? (
                            <iframe
                                src={`${project.appConfig.url}?apiKey=${encodeURIComponent(userKey || '')}`}
                                className="w-full h-full border-0 bg-white"
                                title="App Demo"
                            />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                                <ExternalLink size={48} className="text-white mb-6" />
                                <h3 className="text-2xl font-bold mb-4">Application Externe</h3>
                                <button onClick={() => window.open(project.appConfig.url, '_blank')} className="px-6 py-3 bg-white text-black rounded-full font-bold">
                                    Lancer dans un nouvel onglet
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
