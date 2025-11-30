import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Film, ImageIcon, Eye } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

export const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState({
        experiences: 0,
        published: 0,
        videos: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        const { count: expCount } = await supabase.from('experiences').select('*', { count: 'exact', head: true });
        const { count: pubCount } = await supabase.from('experiences').select('*', { count: 'exact', head: true }).eq('is_published', true);
        const { count: vidCount } = await supabase.from('media_videos').select('*', { count: 'exact', head: true });

        setStats({
            experiences: expCount || 0,
            published: pubCount || 0,
            videos: vidCount || 0
        });
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Vue d'ensemble</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
                            <Film size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Total Expériences</p>
                            <p className="text-2xl font-bold">{stats.experiences}</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-green-500/20 rounded-lg text-green-400">
                            <Eye size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Publiées</p>
                            <p className="text-2xl font-bold">{stats.published}</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400">
                            <ImageIcon size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Vidéos en Médiathèque</p>
                            <p className="text-2xl font-bold">{stats.videos}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                <h2 className="text-xl font-bold mb-4">Activité Récente</h2>
                <p className="text-gray-500 italic">Aucune activité récente à afficher.</p>
            </div>
        </div>
    );
};
