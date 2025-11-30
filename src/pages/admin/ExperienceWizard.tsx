import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Check } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import type { Experience, MediaVideo } from '../../lib/types';

import { Step1Identity } from '../../components/wizard/Step1Identity';
import { Step2Story } from '../../components/wizard/Step2Story';
import { Step3Demo } from '../../components/wizard/Step3Demo';
import { Step4Publish } from '../../components/wizard/Step4Publish';
import { LivePreview } from '../../components/wizard/LivePreview';

export const ExperienceWizard: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);

    const [formData, setFormData] = useState<Partial<Experience>>({});
    const [videos, setVideos] = useState<MediaVideo[]>([]);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        // Load Videos
        const { data: videoData } = await supabase
            .from('media_videos')
            .select('*')
            .order('created_at', { ascending: false });
        if (videoData) setVideos(videoData);

        // Load Experience if editing
        if (id) {
            const { data: expData } = await supabase
                .from('experiences')
                .select('*')
                .eq('id', id)
                .single();
            if (expData) setFormData(expData);
        }
        setLoading(false);
    };

    const handleUpdateVideo = async (videoId: string, updates: Partial<MediaVideo>) => {
        const { error } = await (supabase
            .from('media_videos') as any)
            .update(updates)
            .eq('id', videoId);

        if (error) {
            alert('Error updating video: ' + error.message);
            throw error;
        }
        // Refresh videos
        const { data: videoData } = await supabase
            .from('media_videos')
            .select('*')
            .order('created_at', { ascending: false });
        if (videoData) setVideos(videoData);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            if (id) {
                // Update
                const { error } = await (supabase
                    .from('experiences') as any)
                    .update(formData)
                    .eq('id', id);
                if (error) throw error;
            } else {
                // Create
                // Ensure slug
                if (!formData.slug && formData.title) {
                    formData.slug = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                }

                const { error } = await (supabase
                    .from('experiences') as any)
                    .insert([formData]);
                if (error) throw error;
            }
            navigate('/admin/experiences');
        } catch (error: any) {
            alert('Erreur sauvegarde: ' + error.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="text-center py-12">Chargement...</div>;

    const steps = [
        { num: 1, label: 'Identité', component: Step1Identity },
        { num: 2, label: 'Story', component: Step2Story },
        { num: 3, label: 'Démo & IA', component: Step3Demo },
        { num: 4, label: 'Publication', component: Step4Publish },
    ];

    return (
        <div className="h-[calc(100vh-4rem)] flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/admin/experiences')} className="text-gray-400 hover:text-white">
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-2xl font-bold">
                        {id ? 'Modifier Expérience' : 'Nouvelle Expérience'}
                    </h1>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 rounded-lg flex items-center gap-2 font-medium"
                    >
                        <Save size={18} />
                        {saving ? 'Sauvegarde...' : 'Enregistrer'}
                    </button>
                </div>
            </div>

            {/* Stepper */}
            <div className="flex justify-center mb-8">
                <div className="flex items-center gap-4">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.num}>
                            <button
                                onClick={() => setCurrentStep(step.num)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${currentStep === step.num
                                    ? 'bg-cyan-900/50 text-cyan-400 border border-cyan-500/50'
                                    : currentStep > step.num
                                        ? 'bg-green-900/20 text-green-400 border border-green-500/20'
                                        : 'bg-neutral-900 text-gray-500 border border-white/10'
                                    }`}
                            >
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${currentStep === step.num ? 'bg-cyan-500 text-black' :
                                    currentStep > step.num ? 'bg-green-500 text-black' : 'bg-gray-700 text-white'
                                    }`}>
                                    {currentStep > step.num ? <Check size={14} /> : step.num}
                                </div>
                                {step.label}
                            </button>
                            {index < steps.length - 1 && (
                                <div className="w-8 h-px bg-white/10" />
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Content & Preview Split */}
            <div className="flex-1 flex gap-6 min-h-0">
                {/* Form Area */}
                <div className="flex-1 bg-neutral-900 rounded-xl border border-white/10 overflow-y-auto">
                    {steps.map(step => (
                        currentStep === step.num && (
                            <step.component
                                key={step.num}
                                data={formData}
                                onChange={(updates: Partial<Experience>) => setFormData(prev => ({ ...prev, ...updates }))}
                                videos={videos}
                                onUpdateVideo={handleUpdateVideo}
                            />
                        )
                    ))}
                </div>

                {/* Live Preview */}
                <div className="w-[400px] hidden xl:flex flex-col h-full">
                    <LivePreview data={formData} videos={videos} />
                </div>
            </div>
        </div>
    );
};
