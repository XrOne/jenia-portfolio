import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Experience } from '../lib/types';

interface ExperienceCardProps {
    experience: Experience;
    onClick: () => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, onClick }) => {
    const coverImage = experience.cover_image_url || experience.background_image_url || experience.placeholder_image_url;

    return (
        <div
            onClick={onClick}
            className="group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] h-[400px]"
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                {coverImage ? (
                    <img
                        src={coverImage}
                        alt={experience.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-cyan-900/20 to-purple-900/20" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                {/* Tags + Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-3">
                    {experience.tags?.slice(0, 3).map((tag, idx) => (
                        <span
                            key={idx}
                            className="px-2 py-1 bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/30 rounded text-xs text-cyan-300"
                        >
                            {tag}
                        </span>
                    ))}
                    {experience.tech_stack?.slice(0, 2).map((tech, idx) => (
                        <span
                            key={idx}
                            className="px-2 py-1 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded text-xs text-purple-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {experience.title}
                </h3>

                {/* Subtitle */}
                {experience.subtitle && (
                    <p className="text-sm text-gray-300 mb-4 line-clamp-2">
                        {experience.subtitle}
                    </p>
                )}

                {/* CTA */}
                <div className="flex items-center gap-2 text-cyan-400 font-medium group-hover:gap-4 transition-all">
                    <span>Découvrir le projet</span>
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </div>
            </div>
        </div>
    );
};
