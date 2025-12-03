import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Upload, Film, Image as ImageIcon, Edit2, Trash2, Shield, Lock } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import type { Experience } from '../lib/types';
import { VideoUploader } from '../components/VideoUploader';
import { VideoTimeline } from '../components/VideoTimeline';
import { ExperienceImageUploader } from '../components/ExperienceImageUploader';
import { ExperienceEditor } from '../components/ExperienceEditor';
import { MFAEnrollment } from '../components/MFAEnrollment';

export const Admin: React.FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // Login state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');
    const [mfaRequired, setMfaRequired] = useState(false);
    const [mfaCode, setMfaCode] = useState('');
    const [mfaChallengeId, setMfaChallengeId] = useState('');
    const [mfaFactorId, setMfaFactorId] = useState('');

    // Experiences state
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [videos, setVideos] = useState<any[]>([]); // Lifted state
    const [editingId, setEditingId] = useState<string | null>(null);

    // Active tab
    const [activeTab, setActiveTab] = useState<'videos' | 'experiences' | 'security'>('videos');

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

        try {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) throw error;

            // Check if MFA is enabled (AAL2)
            const { data: mfaData, error: mfaError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
            if (mfaError) throw mfaError;

            if (mfaData.nextLevel === 'aal2' && mfaData.currentLevel !== 'aal2') {
                // MFA Required
                setMfaRequired(true);
                const { data: factors } = await supabase.auth.mfa.listFactors();

                if (!factors || !factors.totp || factors.totp.length === 0) {
                    throw new Error("MFA requis mais aucun facteur trouvé.");
                }

                const totpFactor = factors.totp[0];
                setMfaFactorId(totpFactor.id);

                const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: totpFactor.id });
                if (challengeError) throw challengeError;

                setMfaChallengeId(challenge.id);
            } else {
                checkUser();
            }
        } catch (err: any) {
            setLoginError(err.message);
        }
    }

    async function handleMfaVerify(e?: React.FormEvent) {
        if (e) e.preventDefault();
        setLoginError('');
        try {
            const { error } = await supabase.auth.mfa.verify({
                factorId: mfaFactorId,
                challengeId: mfaChallengeId,
                code: mfaCode
            });

            if (error) throw error;

            setMfaRequired(false);
            checkUser();
        } catch (err: any) {
            setLoginError(err.message);
        }
    }

    // Auto-submit when code is 6 digits
    useEffect(() => {
        if (mfaCode.length === 6) {
            handleMfaVerify();
        }
    }, [mfaCode]);

    async function handleLogout() {
        await supabase.auth.signOut();
        setUser(null);
        setMfaRequired(false);
        setMfaCode('');
        setMfaFactorId('');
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
    const handleEdit = (exp: Experience) => {
        setEditingId(exp.id);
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
                    <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                        <Lock className="text-cyan-500" />
                        Admin Login
                    </h1>

                    {loginError && <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded mb-4">{loginError}</div>}

                    {!mfaRequired ? (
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
                    ) : (
                        <form onSubmit={handleMfaVerify} className="space-y-4">
                            <div className="text-center mb-4">
                                <p className="text-gray-400 text-sm">Entrez le code à 6 chiffres de votre application d'authentification.</p>
                            </div>
                            <input
                                type="text"
                                placeholder="000000"
                                maxLength={6}
                                className="w-full bg-black border border-white/20 rounded px-4 py-3 text-white text-center text-2xl tracking-widest"
                                value={mfaCode}
                                onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                                required
                                autoFocus
                            />
                            <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-3 rounded font-medium">
                                Vérifier
                            </button>
                            <button
                                type="button"
                                onClick={() => setMfaRequired(false)}
                                className="w-full text-gray-500 hover:text-white text-sm"
                            >
                                Retour
                            </button>
                        </form>
                    )}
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
                    <button
                        onClick={() => setActiveTab('security')}
                        className={`px-6 py-3 font-medium transition-colors ${activeTab === 'security'
                            ? 'border-b-2 border-cyan-500 text-cyan-500'
                            : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <Shield size={18} className="inline mr-2" />
                        Sécurité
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
                        {/* Header with New Button */}
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold">Gérer les Expériences</h2>
                            {!editingId && (
                                <button
                                    onClick={() => setEditingId('new')}
                                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded flex items-center gap-2"
                                >
                                    <Edit2 size={18} />
                                    Nouvelle Expérience
                                </button>
                            )}
                        </div>

                        {/* Experience Editor */}
                        {editingId && (
                            <div className="p-6 bg-neutral-900 rounded-xl border border-white/10">
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                    <Edit2 size={24} />
                                    {editingId === 'new' ? 'Nouvelle Experience' : 'Modifier Experience'}
                                </h2>
                                <ExperienceEditor
                                    experience={editingId === 'new' ? {} as Experience : experiences.find(e => e.id === editingId) || null}
                                    videos={videos}
                                    onUpdateVideo={async (videoId, updates) => {
                                        const { error } = await supabase
                                            .from('media_videos')
                                            // @ts-ignore
                                            .update(updates)
                                            .eq('id', videoId);

                                        if (error) {
                                            alert('Error updating video: ' + error.message);
                                            throw error;
                                        }
                                        await fetchVideos();
                                    }}
                                    onSave={async (data) => {
                                        if (editingId === 'new') {
                                            // Auto-generate slug if missing
                                            if (!data.slug && data.title) {
                                                data.slug = data.title
                                                    .toLowerCase()
                                                    .replace(/[^a-z0-9-]/g, '-')
                                                    .replace(/-+/g, '-')
                                                    .replace(/^-|-$/g, '');
                                            }

                                            if (!data.slug) {
                                                alert('Le slug est requis. Veuillez entrer un titre ou un slug.');
                                                return;
                                            }

                                            const { error } = await (supabase
                                                .from('experiences') as any)
                                                .insert([data]);

                                            if (error) {
                                                alert('Error creating experience: ' + error.message);
                                            } else {
                                                // Switch to editing mode for the new experience
                                                // We need the ID of the new experience. 
                                                // Supabase insert with select() returns data.
                                                // But here we are using a casted client so types might be tricky.
                                                // Let's just refresh and maybe close for new? 
                                                // Or better, just close for new to avoid complexity of finding the ID.
                                                // User asked for "save at each step", usually implies editing.
                                                // For "New", let's keep it closing or redirect to edit.
                                                setEditingId(null);
                                                fetchExperiences();
                                                alert('Expérience créée !');
                                            }
                                        } else {
                                            const { error } = await (supabase
                                                .from('experiences') as any)
                                                .update(data)
                                                .eq('id', editingId);

                                            if (error) {
                                                alert('Error saving experience: ' + error.message);
                                            } else {
                                                // Don't close on save, just refresh
                                                // setEditingId(null); 
                                                fetchExperiences();
                                                alert('Sauvegardé avec succès !');
                                            }
                                        }
                                    }}
                                    onCancel={() => {
                                        setEditingId(null);
                                    }}
                                />
                            </div>
                        )}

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

                {/* Security Tab */}
                {activeTab === 'security' && (
                    <div className="space-y-8">
                        <MFAEnrollment onEnrolled={() => setActiveTab('videos')} />
                    </div>
                )}
            </div>
        </div>
    );
};
