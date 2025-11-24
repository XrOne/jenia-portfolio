import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Upload, Film, Image as ImageIcon, Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import type { Experience } from '../lib/types';
import { VideoUploader } from '../components/VideoUploader';
import { VideoTimeline } from '../components/VideoTimeline';
import { ExperienceImageUploader } from '../components/ExperienceImageUploader';

export const Admin: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // Login state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    // Experiences state
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [videos, setVideos] = useState<any[]>([]); // Lifted state
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState<Partial<Experience>>({});

    // Active tab
    const [activeTab, setActiveTab] = useState<'videos' | 'experiences'>('videos');

    useEffect(() => {
        checkUser();
    }, []);

    useEffect(() => {
        if (user) {
            fetchExperiences();
            fetchVideos();
        }
    }, [user]);

    async function checkUser() {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        setLoading(false);
    }

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setLoginError('');
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            setLoginError(error.message);
        } else {
            checkUser();
        }
    }

    async function handleLogout() {
        await supabase.auth.signOut();
        setUser(null);
        navigate('/');
    }

    async function fetchExperiences() {
        const { data } = await supabase
            .from('experiences')
            .select('*')
            .order('created_at', { ascending: false });
        if (data) setExperiences(data);
    }

    async function fetchVideos() {
        const { data } = await supabase
            .from('media_videos')
            .select('*')
            .order('position', { ascending: true });
        if (data) setVideos(data);
    }

    // CRUD Experiences
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const tags = e.target.value.split(',').map(t => t.trim());
        setFormData(prev => ({ ...prev, tags }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingId) {
                const { error } = await (supabase
                    .from('experiences') as any)
                    .update(formData)
                    .eq('id', editingId);
                if (error) throw error;
            } else {
                const { error } = await (supabase
                    .from('experiences') as any)
                    .insert([formData]);
                if (error) throw error;
            }

            setFormData({});
            setEditingId(null);
            fetchExperiences();
        } catch (error: any) {
            alert('Error saving experience: ' + error.message);
        }
    };

    const handleEdit = (exp: Experience) => {
        setEditingId(exp.id);
        setFormData(exp);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this experience?')) return;
        try {
            const { error } = await supabase
                .from('experiences')
                .delete()
                .eq('id', id);
            if (error) throw error;
            fetchExperiences();
        } catch (error: any) {
            alert('Error deleting experience: ' + error.message);
        }
    };

    if (loading) {
        return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>;
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-neutral-900 p-8 rounded-xl border border-white/10">
                    <h1 className="text-3xl font-bold text-white mb-6">Admin Login</h1>
                    {loginError && <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded mb-4">{loginError}</div>}
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full bg-black border border-white/20 rounded px-4 py-3 text-white"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full bg-black border border-white/20 rounded px-4 py-3 text-white"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-3 rounded font-medium">
                            Se connecter
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-4xl font-bold">Admin Dashboard</h1>
                    <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 rounded">
                        <LogOut size={18} /> Logout
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-4 mb-8 border-b border-white/10">
                    <button
                        onClick={() => setActiveTab('videos')}
                        className={`px-6 py-3 font-medium transition-colors ${activeTab === 'videos'
                            ? 'border-b-2 border-cyan-500 text-cyan-500'
                            : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <Film size={18} className="inline mr-2" />
                        Vidéos
                    </button>
                    <button
                        onClick={() => setActiveTab('experiences')}
                        className={`px-6 py-3 font-medium transition-colors ${activeTab === 'experiences'
                            ? 'border-b-2 border-cyan-500 text-cyan-500'
                            : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <ImageIcon size={18} className="inline mr-2" />
                        Experiences
                    </button>
                </div>

                {/* Videos Tab */}
                {activeTab === 'videos' && (
                    <div className="space-y-8">
                        {/* Video Uploader */}
                        <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <Upload size={24} />
                                Upload Vidéos
                            </h2>
                            <VideoUploader onUploadComplete={fetchVideos} />
                        </div>

                        {/* Video Timeline */}
                        <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <Film size={24} />
                                Timeline Vidéos
                            </h2>
                            <VideoTimeline
                                videos={videos}
                                experiences={experiences}
                                onRefresh={fetchVideos}
                            />
                        </div>
                    </div>
                )}

                {/* Experiences Tab */}
                {activeTab === 'experiences' && (
                    <div className="space-y-8">
                        {/* Form */}
                        <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                {editingId ? <Edit2 size={24} /> : <Plus size={24} />}
                                {editingId ? 'Modifier Experience' : 'Nouvelle Experience'}
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        name="title"
                                        placeholder="Titre"
                                        value={formData.title || ''}
                                        onChange={handleInputChange}
                                        className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                                        required
                                    />
                                    <input
                                        name="slug"
                                        placeholder="Slug (ex: mon-projet)"
                                        value={formData.slug || ''}
                                        onChange={handleInputChange}
                                        className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                                        required
                                    />
                                    <input
                                        name="subtitle"
                                        placeholder="Sous-titre"
                                        value={formData.subtitle || ''}
                                        onChange={handleInputChange}
                                        className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                                    />
                                    <input
                                        name="tags"
                                        placeholder="Tags (séparés par des virgules)"
                                        value={formData.tags?.join(', ') || ''}
                                        onChange={handleTagsChange}
                                        className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                                    />
                                </div>

                                <textarea
                                    name="description"
                                    placeholder="Description"
                                    value={formData.description || ''}
                                    onChange={handleInputChange}
                                    className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white h-32"
                                />

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <select
                                        name="app_mode"
                                        value={formData.app_mode || 'link'}
                                        onChange={handleInputChange}
                                        className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                                    >
                                        <option value="link">Lien Externe</option>
                                        <option value="embed">Embed (Iframe)</option>
                                    </select>
                                    <input
                                        name="app_url"
                                        placeholder="URL de l'app"
                                        value={formData.app_url || ''}
                                        onChange={handleInputChange}
                                        className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                                    />
                                    <input
                                        name="required_api_key_name"
                                        placeholder="Nom clé API requise (optionnel)"
                                        value={formData.required_api_key_name || ''}
                                        onChange={handleInputChange}
                                        className="bg-black border border-white/20 rounded px-4 py-2 text-white"
                                    />
                                </div>

                                <div className="flex items-center gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={formData.is_published || false}
                                            onChange={(e) => setFormData(prev => ({ ...prev, is_published: e.target.checked }))}
                                            className="w-5 h-5 rounded border-gray-300 text-cyan-600 focus:ring-cyan-500"
                                        />
                                        <span>Publié</span>
                                    </label>
                                </div>

                                <div className="flex gap-2">
                                    <button type="submit" className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded flex items-center gap-2">
                                        <Save size={18} /> Enregistrer
                                    </button>
                                    {editingId && (
                                        <button
                                            type="button"
                                            onClick={() => { setEditingId(null); setFormData({}); }}
                                            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded flex items-center gap-2"
                                        >
                                            <X size={18} /> Annuler
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>

                        {/* List */}
                        <div className="space-y-6">
                            {experiences.map(exp => (
                                <div key={exp.id} className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h3 className="text-xl font-bold flex items-center gap-2">
                                                {exp.title}
                                                <span className={`text-xs px-2 py-1 rounded ${exp.is_published ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                                                    }`}>
                                                    {exp.is_published ? 'Publié' : 'Brouillon'}
                                                </span>
                                            </h3>
                                            <p className="text-sm text-gray-400">{exp.slug}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(exp)}
                                                className="p-2 bg-blue-600/20 hover:bg-blue-600 rounded text-blue-400 hover:text-white transition-colors"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(exp.id)}
                                                className="p-2 bg-red-600/20 hover:bg-red-600 rounded text-red-400 hover:text-white transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="border-t border-white/10 pt-4">
                                        <ExperienceImageUploader
                                            experience={exp}
                                            onUploadComplete={fetchExperiences}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
