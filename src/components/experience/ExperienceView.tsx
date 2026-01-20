import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import type { Experience } from '../../lib/types';
import { DemoSection } from './DemoSection';
import { NotebookPodcastSection } from './NotebookPodcastSection';
import { MakingOfSection } from './MakingOfSection';
import { StoryTimeline } from './StoryTimeline';

interface ExperienceViewProps {
    experience: Experience | Partial<Experience>;
    heroVideoUrl?: string | null;
    heroVideoThumbnail?: string | null;
    previewMode?: boolean;
}

export const ExperienceView: React.FC<ExperienceViewProps> = ({ experience, heroVideoUrl, heroVideoThumbnail, previewMode = false }) => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const backgroundMedia = heroVideoUrl || experience.cover_image_url || experience.background_image_url;

    return (
        <div className={`min-h-screen bg-black text-white ${previewMode ? 'overflow-hidden' : ''}`}>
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
                            preload="metadata"
                            poster={heroVideoThumbnail || undefined}
                            className="w-full h-full object-cover"
                        >
                            <source src={heroVideoUrl} type="video/mp4" />
                        </video>
                    ) : backgroundMedia ? (
                        <img
                            src={backgroundMedia}
                            alt={experience.title || ''}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-cyan-900/20 to-purple-900/20" />
                    )}
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                {/* Back Button - Fixed Top Left */}
                {!previewMode && (
                    <button
                        onClick={() => navigate('/')}
                        className="fixed top-6 left-6 flex items-center gap-2 px-4 py-2 bg-black/50 border border-white/20 text-white hover:bg-black/70 hover:border-white/40 rounded-lg transition-all backdrop-blur-md z-50"
                    >
                        <ArrowLeft size={18} />
                        <span className="font-medium">{t.experience.back}</span>
                    </button>
                )}

                {/* Content */}
                <div className="relative z-10 text-center px-4 max-w-4xl">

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
                        {experience.title || 'Sans titre'}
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
                            requiredApiKeyName={experience.demo_required_api_key_name || null}
                        />
                    )}

                    {/* Notebook & Podcast */}
                    {(experience.notebook_url || experience.podcast_url) && (
                        <NotebookPodcastSection
                            notebookTitle={experience.notebook_title || null}
                            notebookUrl={experience.notebook_url || null}
                            podcastUrl={experience.podcast_url || null}
                        />
                    )}

                    {/* Making-of */}
                    {experience.makingof_video_id && (
                        <MakingOfSection videoId={experience.makingof_video_id} />
                    )}

                    {/* Story Timeline */}
                    {experience.story_chapters && experience.story_chapters.length > 0 && (
                        <StoryTimeline
                            intro={experience.story_intro || ''}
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
                    {!previewMode && (
                        <div className="flex justify-center pt-12 pb-8">
                            <button
                                onClick={() => navigate('/')}
                                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-lg font-medium"
                            >
                                <ArrowLeft size={20} />
                                {t.experience.back}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
