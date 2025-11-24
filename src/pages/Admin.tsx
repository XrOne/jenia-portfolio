import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Upload, Plus, Edit2, Trash2, Save, X, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import type { Experience, SiteSettings } from '../lib/types';

export const Admin: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // Login state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    // Site settings
    const [currentSettings, setCurrentSettings] = useState<SiteSettings | null>(null);

    // Experiences state
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState<Partial<Experience>>({});

    // Video upload state
    const [uploadingVideo, setUploadingVideo] = useState(false);
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [videoPreview, setVideoPreview] = useState<string | null>(null);
    const [uploadSuccess, setUploadSuccess] = useState(false);

    useEffect(() => {
        checkUser();
    }, []);

    useEffect(() => {
        if (user) {
            fetchExperiences();
            fetchSiteSettings();
        }
    }, [user]);

    // Preview video on selection
    useEffect(() => {
        if (videoFile) {
            const url = URL.createObjectURL(videoFile);
            setVideoPreview(url);
            return () => URL.revokeObjectURL(url);
        }
    }, [videoFile]);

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

    async function fetchSiteSettings() {
        const { data } = await supabase
            .from('site_settings')
            .select('*')
            .single();
        if (data) setCurrentSettings(data);
    }

    async function fetchExperiences() {
        const { data } = await supabase
            .from('experiences')
            .select('*')
            .order('created_at', { ascending: false });
        if (data) setExperiences(data);
    }

    async function handleVideoUpload() {
        if (!videoFile) return;
        setUploadingVideo(true);
        setUploadSuccess(false);
        try {
            const fileName = `background-${Date.now()}.mp4`;
            const { error: uploadError } = await supabase.storage
                .from('videos')
                .upload(fileName, videoFile);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('videos')
                .getPublicUrl(fileName);

            const { data: settingsData } = await supabase
                .from('site_settings')
                .select('id')
                .single();

            if (settingsData) {
                await supabase
                    .from('site_settings')
                    .update({ background_video_url: publicUrl })
                    .eq('id', settingsData.id);
            }

            setUploadSuccess(true);
            setVideoFile(null);
            setVideoPreview(null);
            fetchSiteSettings();
            setTimeout(() => setUploadSuccess(false), 3000);
        } catch (error: any) {
            alert('❌ Erreur : ' + error.message);
        } finally {
            setUploadingVideo(false);
        }
    }

    async function handleSaveExperience() {
        if (!formData.slug || !formData.title) {
            alert('Slug et titre requis');
            return;
        }

        if (editingId) {
            await supabase.from('experiences').update(formData).eq('id', editingId);
        } else {
            await supabase.from('experiences').insert([formData]);
        }

        setEditingId(null);
        setFormData({});
        fetchExperiences();
    }

    async function handleDelete(id: string) {
        if (confirm('Supprimer cette expérience ?')) {
            await supabase.from('experiences').delete().eq('id', id);
            fetchExperiences();
        }
    }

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

                {/* Video Upload Section */}
                <div className="mb-12 p-6 bg-neutral-900 rounded-xl border border-white/10">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Upload size={24} /> Upload Background Video</h2>

                    {/* Current Video Preview */}
                    {currentSettings?.background_video_url && (
                        <div className="mb-4">
                            <p className="text-sm text-gray-400 mb-2">Vidéo actuelle :</p>
                            <video
                                src={currentSettings.background_video_url}
                                className="w-full max-w-md rounded border border-white/20"
                                controls
                                muted
                            />
                        </div>
                    )}

                    <div className="flex gap-4 items-start">
                        <div className="flex-1 space-y-3">
                            <input
                                type="file"
                                accept="video/*"
                                onChange={(e) => setVideoFile(e.currentTarget.files?.[0] || null)}
                                className="w-full bg-black border border-white/20 rounded px-4 py-3 text-white"
                            />

                            {videoPreview && (
                                <div>
                                    <p className="text-sm text-cyan-400 mb-2">Aperçu :</p>
                                    <video
                                        src={videoPreview}
                                        className="w-full max-w-md rounded border border-cyan-500/50"
                                        controls
                                        muted
                                    />
                                </div>
                            )}
                        </div>

                        <button
                            onClick={handleVideoUpload}
                            disabled={!videoFile || uploadingVideo}
                            className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed rounded font-medium min-w-[120px]"
                        >
                            {uploadingVideo ? 'Upload...' : 'Upload'}
                        </button>
                    </div>

                    {uploadSuccess && (
                        <div className="mt-4 p-3 bg-green-500/20 border border-green-500 rounded flex items-center gap-2 text-green-200">
                            <CheckCircle size={18} />
                            Vidéo uploadée avec succès ! Rafraîchis la page d'accueil pour voir.
                        </div>
                    )}
                </div>

                {/* Experiences CRUD */}
                <div className="mb-12">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Experiences</h2>
                        <button
                            onClick={() => {
                                setEditingId(null);
                                setFormData({ tags: [], story_chapters: [], is_published: false });
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded"
                        >
                            <Plus size={18} /> Nouvelle Expérience
                        </button>
                    </div>

                    {/* Form */}
                    {(editingId !== null || Object.keys(formData).length > 0) && (
                        <div className="mb-8 p-6 bg-neutral-900 rounded-xl border border-white/10">
                            <div className="grid grid-cols-2 gap-4">
                                <input placeholder="Slug (unique)" className="bg-black border border-white/20 rounded px-4 py-2" value={formData.slug || ''} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} />
                                <input placeholder="Title" className="bg-black border border-white/20 rounded px-4 py-2" value={formData.title || ''} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                                <input placeholder="Subtitle" className="bg-black border border-white/20 rounded px-4 py-2" value={formData.subtitle || ''} onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })} />
                                <input placeholder="Description" className="bg-black border border-white/20 rounded px-4 py-2" value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                                <input placeholder="Tags (comma separated)" className="bg-black border border-white/20 rounded px-4 py-2" value={(formData.tags || []).join(', ')} onChange={(e) => setFormData({ ...formData, tags: e.target.value.split(',').map(t => t.trim()) })} />
                                <input placeholder="App URL" className="bg-black border border-white/20 rounded px-4 py-2" value={formData.app_url || ''} onChange={(e) => setFormData({ ...formData, app_url: e.target.value })} />
                                <select className="bg-black border border-white/20 rounded px-4 py-2" value={formData.app_mode || 'link'} onChange={(e) => setFormData({ ...formData, app_mode: e.target.value as any })}>
                                    <option value="link">Link</option>
                                    <option value="embed">Embed</option>
                                </select>
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" checked={formData.is_published || false} onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })} />
                                    Published
                                </label>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <button onClick={handleSaveExperience} className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded">
                                    <Save size={18} /> Save
                                </button>
                                <button onClick={() => { setEditingId(null); setFormData({}); }} className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded">
                                    <X size={18} /> Cancel
                                </button>
                            </div>
                        </div>
                    )}

                    {/* List */}
                    <div className="space-y-4">
                        {experiences.map((exp) => (
                            <div key={exp.id} className="p-4 bg-neutral-900 rounded-xl border border-white/10 flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold">{exp.title}</h3>
                                    <p className="text-sm text-gray-400">{exp.slug} - {exp.is_published ? '✅ Published' : '❌ Draft'}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => { setEditingId(exp.id); setFormData(exp); }} className="p-2 bg-blue-600 hover:bg-blue-500 rounded">
                                        <Edit2 size={16} />
                                    </button>
                                    <button onClick={() => handleDelete(exp.id)} className="p-2 bg-red-600 hover:bg-red-500 rounded">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
