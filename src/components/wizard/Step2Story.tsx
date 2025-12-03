import React from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, BookOpen, Mic } from 'lucide-react';
import type { Experience, StoryChapter, MediaVideo } from '../../lib/types';
import { AIAssistant } from '../AIAssistant';
import { supabase } from '../../lib/supabaseClient';

interface Step2Props {
    data: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
    videos: MediaVideo[];
}

export const Step2Story: React.FC<Step2Props> = ({ data, onChange, videos }) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        onChange({ ...data, [name]: value || null });
    };

    // Chapter Management
    const chapters = data.story_chapters || [];

    const handleAddChapter = () => {
        onChange({
            ...data,
            story_chapters: [...chapters, { time: '', title: '', content: '' }]
        });
    };

    const handleRemoveChapter = (index: number) => {
        onChange({
            ...data,
            story_chapters: chapters.filter((_, i) => i !== index)
        });
    };

    const handleMoveChapter = (index: number, direction: 'up' | 'down') => {
        if (
            (direction === 'up' && index === 0) ||
            (direction === 'down' && index === chapters.length - 1)
        ) return;

        const newChapters = [...chapters];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        [newChapters[index], newChapters[targetIndex]] = [newChapters[targetIndex], newChapters[index]];

        onChange({ ...data, story_chapters: newChapters });
    };

    const handleChapterChange = (index: number, field: keyof StoryChapter, value: string) => {
        const updated = [...chapters];
        updated[index] = { ...updated[index], [field]: value };
        onChange({ ...data, story_chapters: updated });
    };

    return (
        <div className="p-8 space-y-8">
            <section className="space-y-6">
                <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                    <BookOpen size={24} />
                    Narration & Ressources
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Notebook */}
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-4">
                        <h3 className="font-bold text-gray-300 flex items-center gap-2">
                            Notebook Interactif
                        </h3>
                        <div>
                            <label className="block text-xs font-medium mb-1 text-gray-400">Titre</label>
                            <input
                                name="notebook_title"
                                placeholder="Ex: Analyse de la production"
                                value={data.notebook_title || ''}
                                onChange={handleInputChange}
                                className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1 text-gray-400">URL</label>
                            <input
                                name="notebook_url"
                                placeholder="https://..."
                                value={data.notebook_url || ''}
                                onChange={handleInputChange}
                                className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                            />
                        </div>
                    </div>

                    {/* Podcast */}
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-4">
                        <h3 className="font-bold text-gray-300 flex items-center gap-2">
                            <Mic size={18} />
                            Podcast / Audio
                        </h3>
                        <div>
                            <label className="block text-xs font-medium mb-1 text-gray-400">URL du Podcast</label>
                            <input
                                name="podcast_url"
                                placeholder="https://..."
                                value={data.podcast_url || ''}
                                onChange={handleInputChange}
                                className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <p className="text-xs text-gray-500">
                            Lien vers un épisode audio ou vidéo (NotebookLM, Spotify, etc.)
                        </p>

                        {/* Audio Upload */}
                        <div className="mt-2">
                            <label className="block text-xs font-medium mb-1 text-gray-400">Ou uploader un fichier audio</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="file"
                                    accept="audio/*"
                                    onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;

                                        const fileName = `${Date.now()}-${file.name}`;
                                        const { error } = await supabase.storage
                                            .from('public')
                                            .upload(`podcasts/${fileName}`, file);

                                        if (error) {
                                            alert('Upload failed: ' + error.message);
                                            return;
                                        }

                                        const { data: { publicUrl } } = supabase.storage
                                            .from('public')
                                            .getPublicUrl(`podcasts/${fileName}`);

                                        onChange({ ...data, podcast_url: publicUrl });
                                    }}
                                    className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-900/20 file:text-cyan-400 hover:file:bg-cyan-900/30"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Intro */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-300">Introduction de l'histoire</label>
                        <AIAssistant
                            mode="story"
                            context={data.title || ''}
                            initialText={data.story_intro || ''}
                            onApply={(text) => onChange({ ...data, story_intro: text })}
                        />
                    </div>
                    <textarea
                        name="story_intro"
                        placeholder="Contexte narratif du projet..."
                        value={data.story_intro || ''}
                        onChange={handleInputChange}
                        className="w-full h-24 bg-black border border-white/20 rounded-lg px-4 py-3 text-white resize-none focus:border-cyan-500 outline-none"
                    />
                </div>
            </section>

            <div className="w-full h-px bg-white/10" />

            {/* Chapters */}
            <section className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">Chapitres</h2>
                    <button
                        type="button"
                        onClick={handleAddChapter}
                        className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-sm font-medium transition-colors"
                    >
                        <Plus size={16} />
                        Ajouter un chapitre
                    </button>
                </div>

                <div className="space-y-4">
                    {chapters.map((chapter, index) => (
                        <div key={index} className="group relative p-6 bg-neutral-800/50 border border-white/10 rounded-xl hover:border-cyan-500/30 transition-all">
                            {/* Controls */}
                            <div className="absolute right-4 top-4 flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleMoveChapter(index, 'up')}
                                    disabled={index === 0}
                                    className="p-1 hover:bg-white/10 rounded disabled:opacity-30"
                                >
                                    <ArrowUp size={16} />
                                </button>
                                <button
                                    onClick={() => handleMoveChapter(index, 'down')}
                                    disabled={index === chapters.length - 1}
                                    className="p-1 hover:bg-white/10 rounded disabled:opacity-30"
                                >
                                    <ArrowDown size={16} />
                                </button>
                                <div className="w-px h-6 bg-white/20 mx-1" />
                                <button
                                    onClick={() => handleRemoveChapter(index)}
                                    className="p-1 text-red-400 hover:bg-red-900/20 rounded"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-medium mb-1 text-gray-400">Timestamp</label>
                                    <input
                                        placeholder="00:00"
                                        value={chapter.time}
                                        onChange={(e) => handleChapterChange(index, 'time', e.target.value)}
                                        className="w-full bg-black border border-white/20 rounded-lg px-3 py-2 text-white text-sm font-mono focus:border-cyan-500 outline-none"
                                    />
                                </div>
                                <div className="md:col-span-10">
                                    <label className="block text-xs font-medium mb-1 text-gray-400">Titre du chapitre</label>
                                    <input
                                        placeholder="Titre..."
                                        value={chapter.title}
                                        onChange={(e) => handleChapterChange(index, 'title', e.target.value)}
                                        className="w-full bg-black border border-white/20 rounded-lg px-3 py-2 text-white text-sm font-bold focus:border-cyan-500 outline-none"
                                    />
                                </div>
                                <div className="md:col-span-12">
                                    <label className="block text-xs font-medium mb-1 text-gray-400">Contenu</label>
                                    <textarea
                                        placeholder="Description du chapitre..."
                                        value={chapter.content}
                                        onChange={(e) => handleChapterChange(index, 'content', e.target.value)}
                                        className="w-full bg-black border border-white/20 rounded-lg px-3 py-2 text-white text-sm h-20 resize-none focus:border-cyan-500 outline-none"
                                    />
                                </div>

                                {/* Chapter Video Selector */}
                                <div className="md:col-span-12">
                                    <label className="block text-xs font-medium mb-1 text-gray-400">Vidéo associée (optionnel)</label>
                                    <select
                                        value={chapter.video_id || ''}
                                        onChange={(e) => handleChapterChange(index, 'video_id', e.target.value)}
                                        className="w-full bg-black border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                                    >
                                        <option value="">-- Aucune vidéo --</option>
                                        {videos.map(v => (
                                            <option key={v.id} value={v.id}>
                                                {v.title || v.filename} ({v.role})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    ))}

                    {chapters.length === 0 && (
                        <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-xl">
                            <p className="text-gray-500">Aucun chapitre pour le moment.</p>
                            <button
                                onClick={handleAddChapter}
                                className="mt-4 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
                            >
                                Commencer l'histoire
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};
