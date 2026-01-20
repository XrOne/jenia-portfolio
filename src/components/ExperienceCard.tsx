import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Experience } from '../lib/types';

interface ExperienceCardProps {
    experience: Experience;
    onClick: () => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, onClick }) => {
    const { t } = useLanguage();
    const coverImage = experience.cover_image_url || experience.background_image_url || experience.placeholder_image_url;
    const isExternal = experience.demo_type === 'link' && experience.demo_url;

    const handleClick = (e: React.MouseEvent) => {
        if (isExternal && experience.demo_url) {
            e.stopPropagation();
            window.open(experience.demo_url, '_blank', 'noopener,noreferrer');
        } else {
            onClick();
        }
    };

    return (
        <div
            onClick={handleClick}
            className="group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 hover:scale-[1.01] bg-neutral-900 border border-white/5 hover:border-cyan-500/30 flex flex-col"
        >
            {/* Image Container - 16:9 */}
            <div className="relative w-full aspect-video overflow-hidden">
                {coverImage ? (
                    <img
                        src={coverImage}
                        alt={experience.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-cyan-900/20 to-purple-900/20" />
                )}
                {/* Subtle Overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent opacity-60" />
            </div>

            {/* Content Container - Below Image */}
            <div className="p-6 flex flex-col flex-1">
                {/* Tags + Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {experience.tags?.slice(0, 3).map((tag, idx) => (
                        <span
                            key={idx}
                            className="px-2 py-1 bg-cyan-950/50 border border-cyan-500/20 rounded text-[10px] uppercase tracking-wider text-cyan-400"
                        >
                            {tag}
                        </span>
                    ))}
                    {experience.tech_stack?.slice(0, 2).map((tech, idx) => (
                        <span
                            key={idx}
                            className="px-2 py-1 bg-purple-950/50 border border-purple-500/20 rounded text-[10px] uppercase tracking-wider text-purple-400"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {experience.title}
                </h3>

                {/* Subtitle & Description */}
                <div className="mb-6 space-y-2">
                    {experience.subtitle && (
                        <p className="text-sm font-medium text-cyan-500">
                            {experience.subtitle}
                        </p>
                    )}
                    {experience.description && (
                        <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                            {experience.description}
                        </p>
                    )}
                </div>

                {/* CTA - Pushed to bottom */}
                <div className="mt-auto flex items-center gap-2 text-cyan-400 text-sm font-medium group-hover:gap-3 transition-all">
                    <span>{isExternal ? t.experience.viewVideo : t.experience.viewProject}</span>
                    {isExternal ? (
                        <ArrowRight size={16} className="-rotate-45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    ) : (
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    )}
                </div>
            </div>
        </div>
    );
};
