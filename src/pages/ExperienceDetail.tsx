import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import type { Experience } from '../lib/types';
import { DemoSection } from '../components/experience/DemoSection';
import { NotebookPodcastSection } from '../components/experience/NotebookPodcastSection';
import { MakingOfSection } from '../components/experience/MakingOfSection';
import { StoryTimeline } from '../components/experience/StoryTimeline';

export const ExperienceDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [experience, setExperience] = useState<Experience | null>(null);
    const [loading, setLoading] = useState(true);
    const [heroVideoUrl, setHeroVideoUrl] = useState<string | null>(null);

    useEffect(() => {
        fetchExperience();
    }, [slug]);

    const fetchExperience = async () => {
        if (!slug) return;

        const { data } = await supabase
            .from('experiences')
            .select('*')
            .eq('slug', slug)
            .eq('is_published', true)
            .single();

        if (data) {
            setExperience(data as Experience);

            // Fetch hero video if hero_video_id is set
            if ((data as any).hero_video_id) {
                const { data: videoData } = await supabase
                    .from('media_videos')
                    .select('public_url')
                    .eq('id', (data as any).hero_video_id)
                    .single();

                if (videoData) {
                    setHeroVideoUrl((videoData as any).public_url);
                }
            }
        }

        setLoading(false);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white">Chargement...</div>
            </div>
        );
    }

    if (!experience) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white">Expérience non trouvée</div>
            </div>
        );
    }

    const backgroundMedia = heroVideoUrl || experience.cover_image_url || experience.background_image_url;

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <div className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0">
                    {heroVideoUrl ? (
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                        >
                            <source src={heroVideoUrl} type="video/mp4" />
                        </video>
                    ) : backgroundMedia ? (
                        <img
                            src={backgroundMedia}
                            alt={experience.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-cyan-900/20 to-purple-900/20" />
                    )}
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                {/* Content */}
                <div className="relative z-10 text-center px-4 max-w-4xl">
                    <button
                        onClick={() => navigate('/')}
                        className="absolute top-4 left-4 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur hover:bg-white/20 rounded transition-colors"
                    >
                        <ArrowLeft size={18} />
                        Retour
                    </button>

                    {/* Tags */}
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {experience.tags?.map((tag, idx) => (
                            <span
                                key={idx}
                                className="px-3 py-1 bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/30 rounded text-sm text-cyan-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl md:text-7xl font-bold mb-4">
                        {experience.title}
                    </h1>

                    {/* Subtitle */}
                    {experience.subtitle && (
                        <p className="text-xl md:text-2xl text-gray-300 mb-8">
                            {experience.subtitle}
                        </p>
                    )}

                    {/* Tech Stack */}
                    {experience.tech_stack && experience.tech_stack.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-2">
                            {experience.tech_stack.map((tech, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded text-sm text-purple-300 font-mono"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Content Sections */}
            <div className="relative z-20 bg-black">
                <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
                    {/* Description */}
                    {experience.description && (
                        <section>
                            <h2 className="text-3xl font-bold mb-6">À propos</h2>
                            <p className="text-lg text-gray-300 leading-relaxed whitespace-pre-wrap">
                                {experience.description}
                            </p>
                        </section>
                    )}

                    {/* Demo Section */}
                    {experience.demo_type && experience.demo_type !== 'none' && experience.demo_url && (
                        <DemoSection
                            demoType={experience.demo_type}
                            demoUrl={experience.demo_url}
                            requiredApiKeyName={experience.demo_required_api_key_name}
                        />
                    )}

                    {/* Notebook & Podcast */}
                    {(experience.notebook_url || experience.podcast_url) && (
                        <NotebookPodcastSection
                            notebookTitle={experience.notebook_title}
                            notebookUrl={experience.notebook_url}
                            podcastUrl={experience.podcast_url}
                        />
                    )}

                    {/* Making-of */}
                    {experience.makingof_video_id && (
                        <MakingOfSection videoId={experience.makingof_video_id} />
                    )}

                    {/* Story Timeline */}
                    {experience.story_chapters && experience.story_chapters.length > 0 && (
                        <StoryTimeline
                            intro={experience.story_intro}
                            chapters={experience.story_chapters}
                        />
                    )}

                    {/* Extra Links & Resources */}
                    {experience.extra_links && experience.extra_links.length > 0 && (
                        <section>
                            <h2 className="text-3xl font-bold mb-6">Ressources & Liens</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {experience.extra_links.map((link, idx) => {
                                    // Determine icon based on type
                                    let colorClass = "text-white";
                                    let bgClass = "bg-white/5 hover:bg-white/10";

                                    if (link.type === 'notebook') {
                                        colorClass = "text-green-400";
                                        bgClass = "bg-green-900/20 hover:bg-green-900/30 border-green-500/30";
                                    } else if (link.type === 'github') {
                                        colorClass = "text-purple-400";
                                    } else if (link.type === 'video' || link.type === 'podcast') {
                                        colorClass = "text-red-400";
                                    }

                                    return (
                                        <a
                                            key={idx}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`p-4 border border-white/10 rounded-lg transition-colors flex items-center justify-between group ${bgClass}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                {link.type === 'notebook' && <span className="text-xl">📓</span>}
                                                {link.type === 'podcast' && <span className="text-xl">🎙️</span>}
                                                {link.type === 'video' && <span className="text-xl">🎬</span>}
                                                {link.type === 'github' && <span className="text-xl">💻</span>}
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-white">{link.label}</span>
                                                    {link.type && link.type !== 'default' && (
                                                        <span className={`text-xs uppercase tracking-wider ${colorClass}`}>
                                                            {link.type}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <ArrowLeft size={18} className="rotate-180 group-hover:translate-x-1 transition-transform text-gray-400" />
                                        </a>
                                    );
                                })}
                            </div>
                        </section>
                    )}

                    {/* Back to Home Button */}
                    <div className="flex justify-center pt-12 pb-8">
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-lg font-medium"
                        >
                            <ArrowLeft size={20} />
                            Retour à l'accueil
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
