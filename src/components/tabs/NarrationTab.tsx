import { AIAssistant } from '../AIAssistant';
import type { Experience, StoryChapter, MediaVideo } from '../../lib/types';
import { Plus, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

interface NarrationTabProps {
    formData: Partial<Experience>;
    onChange: (data: Partial<Experience>) => void;
    videos: MediaVideo[];
}

export const NarrationTab: React.FC<NarrationTabProps> = ({ formData, onChange, videos }) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        onChange({ ...formData, [name]: value || null });
    };

    const handleAddChapter = () => {
        const chapters = formData.story_chapters || [];
        onChange({
            ...formData,
            story_chapters: [...chapters, { time: '', title: '', content: '' }]
        });
    };

    const handleRemoveChapter = (index: number) => {
        const chapters = formData.story_chapters || [];
        onChange({
            ...formData,
            story_chapters: chapters.filter((_, i) => i !== index)
        });
    };

    const handleChapterChange = (index: number, field: keyof StoryChapter, value: string) => {
        const chapters = formData.story_chapters || [];
        const updated = [...chapters];
        updated[index] = { ...updated[index], [field]: value };
        onChange({ ...formData, story_chapters: updated });
    };

    return (
        <div className="space-y-6">
            {/* Notebook */}
            <div className="space-y-2">
                <label className="block text-sm font-medium">Notebook interactif</label>
                <input
                    name="notebook_title"
                    placeholder="Titre du notebook"
                    value={formData.notebook_title || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                />
                <input
                    name="notebook_url"
                    placeholder="URL du notebook (Google Colab, Jupyter, etc.)"
                    value={formData.notebook_url || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                />
            </div>

            {/* Podcast */}
            <div className="space-y-2">
                <label className="block text-sm font-medium">Podcast</label>
                <input
                    name="podcast_url"
                    placeholder="URL du podcast (audio ou vidéo)"
                    value={formData.podcast_url || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white"
                />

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
                                    .from('public') // Assuming 'public' bucket exists
                                    .upload(`podcasts/${fileName}`, file);

                                if (error) {
                                    alert('Upload failed: ' + error.message);
                                    return;
                                }

                                const { data: { publicUrl } } = supabase.storage
                                    .from('public')
                                    .getPublicUrl(`podcasts/${fileName}`);

                                onChange({ ...formData, podcast_url: publicUrl });
                            }}
                            className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-900/20 file:text-cyan-400 hover:file:bg-cyan-900/30"
                        />
                    </div>
                </div>
            </div>

            {/* Story Intro */}
            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="block text-sm font-medium">Introduction de l'histoire</label>
                    <AIAssistant
                        mode="story"
                        context={formData.title || ''}
                        initialText={formData.story_intro || ''}
                        onApply={(text) => onChange({ ...formData, story_intro: text })}
                    />
                </div>
                <textarea
                    name="story_intro"
                    placeholder="Texte d'introduction"
                    value={formData.story_intro || ''}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white h-24"
                />
            </div>

            {/* Story Chapters */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium">Chapitres de l'histoire</label>
                    <button
                        type="button"
                        onClick={handleAddChapter}
                        className="flex items-center gap-1 px-3 py-1 bg-cyan-600 hover:bg-cyan-500 rounded text-sm"
                    >
                        <Plus size={16} />
                        Ajouter un chapitre
                    </button>
                </div>

                {(formData.story_chapters || []).map((chapter, index) => (
                    <div key={index} className="p-4 bg-black/30 border border-white/10 rounded-lg space-y-2">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-400">Chapitre {index + 1}</span>
                            <button
                                type="button"
                                onClick={() => handleRemoveChapter(index)}
                                className="p-1 text-red-400 hover:text-red-300"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                            <input
                                placeholder="Timestamp (ex: 0:30)"
                                value={chapter.time}
                                onChange={(e) => handleChapterChange(index, 'time', e.target.value)}
                                className="bg-black border border-white/20 rounded px-3 py-2 text-white text-sm"
                            />
                            <input
                                placeholder="Titre du chapitre"
                                value={chapter.title}
                                onChange={(e) => handleChapterChange(index, 'title', e.target.value)}
                                className="col-span-2 bg-black border border-white/20 rounded px-3 py-2 text-white text-sm"
                            />
                        </div>
                        <textarea
                            placeholder="Contenu du chapitre"
                            value={chapter.content}
                            onChange={(e) => handleChapterChange(index, 'content', e.target.value)}
                            className="w-full bg-black border border-white/20 rounded px-3 py-2 text-white text-sm h-20"
                        />

                        {/* Chapter Video Selector */}
                        <div>
                            <label className="block text-xs font-medium mb-1 text-gray-400">Vidéo associée (optionnel)</label>
                            <select
                                value={chapter.video_id || ''}
                                onChange={(e) => handleChapterChange(index, 'video_id', e.target.value)}
                                className="w-full bg-black border border-white/20 rounded px-3 py-2 text-white text-sm"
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
                ))}

                {(!formData.story_chapters || formData.story_chapters.length === 0) && (
                    <p className="text-sm text-gray-500 text-center py-4 border border-dashed border-white/10 rounded">
                        Aucun chapitre. Cliquez sur "Ajouter un chapitre" pour commencer.
                    </p>
                )}
            </div>
        </div>
    );
};
