import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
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
    const navigate = useNavigate();
    const backgroundMedia = heroVideoUrl || experience.cover_image_url || experience.background_image_url;

    return (
        <div className={`min-h-screen bg-white text-gray-900 ${previewMode ? 'overflow-hidden' : ''}`}>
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
                            className="w-full h-full object-cover opacity-40"
                        >
                            <source src={heroVideoUrl} type="video/mp4" />
                        </video>
                    ) : backgroundMedia ? (
                        <img
                            src={backgroundMedia}
                            alt={experience.title || ''}
                            className="w-full h-full object-cover opacity-40"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-cyan-50 to-purple-50" />
                    )}
                    <div className="absolute inset-0 bg-white/70" />
                </div>

                {/* Back Button - Fixed Top Left */}
                {!previewMode && (
                    <button
                        onClick={() => navigate('/')}
                        className="fixed top-6 left-6 flex items-center gap-2 px-4 py-2 bg-white/90 border border-gray-300 text-gray-900 hover:bg-white hover:border-cyan-500 rounded-lg transition-all backdrop-blur-md z-50 shadow-sm"
                    >
                        <ArrowLeft size={18} />
                        <span className="font-medium">Retour</span>
                    </button>
                )}

                {/* Content */}
                <div className="relative z-10 text-center px-4 max-w-4xl">

                    {/* Tags */}
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                        {experience.tags?.map((tag, idx) => (
                            <span
                                key={idx}
                                className="px-3 py-1 bg-cyan-50 border border-cyan-300 rounded text-sm text-cyan-700"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl md:text-7xl font-bold mb-4 text-gray-900">
                        {experience.title || 'Sans titre'}
                    </h1>

                    {/* Subtitle */}
                    {experience.subtitle && (
                        <p className="text-xl md:text-2xl text-gray-700 mb-8">
                            {experience.subtitle}
                        </p>
                    )}

                    {/* Tech Stack */}
                    {experience.tech_stack && experience.tech_stack.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-2">
                            {experience.tech_stack.map((tech, idx) => (
                                <span
                                    key={idx}
                                    className="px-3 py-1 bg-purple-50 border border-purple-300 rounded text-sm text-purple-700 font-mono"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Content Sections */}
            <div className="relative z-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
                    {/* Description */}
                    {experience.description && (
                        <section>
                            <h2 className="text-3xl font-bold mb-6 text-gray-900">À propos</h2>
                            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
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
                            <h2 className="text-3xl font-bold mb-6 text-gray-900">Ressources & Liens</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {experience.extra_links.map((link, idx) => {
                                    // Determine icon based on type
                                    let colorClass = "text-gray-900";
                                    let bgClass = "bg-gray-50 hover:bg-gray-100";

                                    if (link.type === 'notebook') {
                                        colorClass = "text-green-700";
                                        bgClass = "bg-green-50 hover:bg-green-100 border-green-300";
                                    } else if (link.type === 'github') {
                                        colorClass = "text-purple-700";
                                    } else if (link.type === 'video' || link.type === 'podcast') {
                                        colorClass = "text-red-700";
                                    }

                                    return (
                                        <a
                                            key={idx}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`p-4 border border-gray-200 rounded-lg transition-colors flex items-center justify-between group ${bgClass}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                {link.type === 'notebook' && <span className="text-xl">📓</span>}
                                                {link.type === 'podcast' && <span className="text-xl">🎙️</span>}
                                                {link.type === 'video' && <span className="text-xl">🎬</span>}
                                                {link.type === 'github' && <span className="text-xl">💻</span>}
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-gray-900">{link.label}</span>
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
                                className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-lg font-medium text-gray-900"
                            >
                                <ArrowLeft size={20} />
                                Retour à l'accueil
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
