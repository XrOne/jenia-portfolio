import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Edit2, Trash2, Plus, Search, Eye, ArrowUp, ArrowDown, Save } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import type { Experience } from '../../lib/types';

export const ExperiencesList: React.FC = () => {
    const navigate = useNavigate();
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isReordering, setIsReordering] = useState(false);

    useEffect(() => {
        fetchExperiences();
    }, []);

    const fetchExperiences = async () => {
        const { data } = await supabase
            .from('experiences')
            .select('*')
            .order('order_index', { ascending: true })
            .order('created_at', { ascending: false });
        if (data) setExperiences(data);
        setLoading(false);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette expérience ?')) return;
        try {
            const { error } = await supabase
                .from('experiences')
                .delete()
                .eq('id', id);
            if (error) throw error;
            fetchExperiences();
        } catch (error: any) {
            alert('Erreur: ' + error.message);
        }
    };

    const handleMove = (index: number, direction: 'up' | 'down') => {
        if (
            (direction === 'up' && index === 0) ||
            (direction === 'down' && index === experiences.length - 1)
        ) return;

        const newExperiences = [...experiences];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        [newExperiences[index], newExperiences[targetIndex]] = [newExperiences[targetIndex], newExperiences[index]];

        setExperiences(newExperiences);
    };

    const saveOrder = async () => {
        setLoading(true);
        try {
            const updates = experiences.map((exp, index) => ({
                id: exp.id,
                order_index: index
            }));

            for (const update of updates) {
                await (supabase.from('experiences') as any).update({ order_index: update.order_index }).eq('id', update.id);
            }

            setIsReordering(false);
            fetchExperiences();
        } catch (error: any) {
            alert('Erreur sauvegarde ordre: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const filteredExperiences = experiences.filter(exp =>
        exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.slug.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Expériences</h1>
                <div className="flex gap-3">
                    {isReordering ? (
                        <button
                            onClick={saveOrder}
                            className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg flex items-center gap-2 font-medium transition-colors"
                        >
                            <Save size={20} />
                            Sauvegarder l'ordre
                        </button>
                    ) : (
                        <button
                            onClick={() => setIsReordering(true)}
                            className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg flex items-center gap-2 font-medium transition-colors"
                        >
                            <ArrowUp size={20} />
                            Réorganiser
                        </button>
                    )}
                    <Link
                        to="/admin/experiences/new"
                        className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-lg shadow-cyan-900/20"
                    >
                        <Plus size={20} />
                        Nouveau Projet
                    </Link>
                </div>
            </div>

            {/* Search */}
            {!isReordering && (
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Rechercher un projet..."
                        className="w-full bg-neutral-900 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-cyan-500 outline-none"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            )}

            {/* List */}
            {loading ? (
                <div className="text-center py-12 text-gray-500">Chargement...</div>
            ) : (
                <div className="grid gap-4">
                    {filteredExperiences.map((exp, index) => (
                        <div key={exp.id} className="p-4 bg-neutral-900 rounded-xl border border-white/10 flex items-center justify-between group hover:border-cyan-500/30 transition-colors">
                            <div className="flex items-center gap-4">
                                {isReordering && (
                                    <div className="flex flex-col gap-1 mr-2">
                                        <button
                                            onClick={() => handleMove(index, 'up')}
                                            disabled={index === 0}
                                            className="p-1 hover:bg-white/10 rounded disabled:opacity-30"
                                        >
                                            <ArrowUp size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleMove(index, 'down')}
                                            disabled={index === experiences.length - 1}
                                            className="p-1 hover:bg-white/10 rounded disabled:opacity-30"
                                        >
                                            <ArrowDown size={16} />
                                        </button>
                                    </div>
                                )}
                                <div className="w-16 h-16 bg-black rounded-lg overflow-hidden border border-white/10">
                                    {exp.cover_image_url ? (
                                        <img src={exp.cover_image_url} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-600">
                                            <Eye size={20} />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{exp.title}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-400">
                                        <span className="font-mono text-xs bg-white/5 px-2 py-0.5 rounded">/{exp.slug}</span>
                                        <span>•</span>
                                        <span className={exp.is_published ? 'text-green-400' : 'text-yellow-400'}>
                                            {exp.is_published ? 'Publié' : 'Brouillon'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {!isReordering && (
                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Link
                                        to={`/experience/${exp.slug}`}
                                        target="_blank"
                                        className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                                        title="Voir en ligne"
                                    >
                                        <Eye size={18} />
                                    </Link>
                                    <Link
                                        to={`/admin/experiences/${exp.id}`}
                                        className="p-2 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white rounded-lg transition-colors"
                                        title="Modifier"
                                    >
                                        <Edit2 size={18} />
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(exp.id)}
                                        className="p-2 bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white rounded-lg transition-colors"
                                        title="Supprimer"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
