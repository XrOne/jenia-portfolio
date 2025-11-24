import React, { useState } from 'react';
import { X, Video, Layout } from 'lucide-react';
import { WorkflowWorkspace } from './WorkflowWorkspace';
import type { ProjectDisplay } from '../lib/types';

interface ProjectDetailModalProps {
    project: ProjectDisplay;
    onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
    const [activeTab, setActiveTab] = useState<'story' | 'workspace'>('story');

    return (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col animate-in fade-in duration-300">
            <div className="h-20 border-b border-white/10 flex items-center justify-between px-6 bg-black/80">
                <div className="flex items-center gap-6">
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
                        <X size={24} />
                    </button>
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-white">{project.title}</h2>
                    </div>
                </div>

                <div className="hidden md:flex bg-neutral-900 rounded-full p-1 border border-white/10">
                    <button onClick={() => setActiveTab('story')} className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'story' ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}>
                        <Video size={16} /> <span>Story</span>
                    </button>
                    <button onClick={() => setActiveTab('workspace')} className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'workspace' ? 'bg-cyan-600 text-white' : 'text-gray-500 hover:text-white'}`}>
                        <Layout size={16} /> <span>Workspace</span>
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-hidden relative">
                {activeTab === 'story' ? (
                    <div className="h-full overflow-y-auto p-6 md:p-12 max-w-6xl mx-auto">
                        <div className="mb-8">
                            <h3 className="text-4xl font-bold mb-4 text-white">{project.story.intro}</h3>
                            <p className="text-gray-400 text-lg max-w-2xl">{project.description}</p>
                        </div>
                        <div className="grid gap-4">
                            {project.story.chapters.map((c, i) => (
                                <div key={i} className="bg-neutral-900/50 p-6 rounded-xl border border-white/5 hover:border-cyan-500/50 transition-colors">
                                    <span className="text-cyan-400 font-mono text-sm mb-2 block">{c.time}</span>
                                    <h4 className="text-white font-bold text-lg">{c.title}</h4>
                                    <p className="text-gray-400 mt-2">{c.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <WorkflowWorkspace project={project} />
                )}
            </div>

            {/* Mobile Tabs */}
            <div className="md:hidden h-16 border-t border-white/10 bg-black flex text-xs font-mono font-medium">
                <button onClick={() => setActiveTab('story')} className={`flex-1 flex items-center justify-center gap-2 ${activeTab === 'story' ? 'text-white bg-white/10' : 'text-gray-500'}`}>STORY</button>
                <button onClick={() => setActiveTab('workspace')} className={`flex-1 flex items-center justify-center gap-2 ${activeTab === 'workspace' ? 'text-cyan-400 bg-cyan-900/20' : 'text-gray-500'}`}>WORKSPACE</button>
            </div>
        </div>
    );
};
