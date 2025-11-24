import React from 'react';
import { Book, Mic } from 'lucide-react';

interface NotebookPodcastSectionProps {
    notebookTitle?: string | null;
    notebookUrl?: string | null;
    podcastUrl?: string | null;
}

export const NotebookPodcastSection: React.FC<NotebookPodcastSectionProps> = ({
    notebookTitle,
    notebookUrl,
    podcastUrl,
}) => {
    return (
        <section>
            <h2 className="text-3xl font-bold mb-6">Ressources Narratives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Notebook */}
                {notebookUrl && (
                    <div className="p-6 bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-3 bg-cyan-500/20 rounded-lg">
                                <Book size={24} className="text-cyan-400" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">
                                    {notebookTitle || 'Notebook Interactif'}
                                </h3>
                                <p className="text-sm text-gray-400">Explorez le code</p>
                            </div>
                        </div>
                        <a
                            href={notebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded transition-colors"
                        >
                            Ouvrir le notebook
                        </a>
                    </div>
                )}

                {/* Podcast */}
                {podcastUrl && (
                    <div className="p-6 bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-3 bg-purple-500/20 rounded-lg">
                                <Mic size={24} className="text-purple-400" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Podcast</h3>
                                <p className="text-sm text-gray-400">Écoutez l'histoire</p>
                            </div>
                        </div>
                        <audio
                            controls
                            src={podcastUrl}
                            className="w-full"
                        />
                    </div>
                )}
            </div>
        </section>
    );
};
