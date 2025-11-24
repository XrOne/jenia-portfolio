import React from 'react';
import type { ProjectDisplay } from '../lib/types';

interface ProjectCardProps {
    project: ProjectDisplay;
    onSelect: (project: ProjectDisplay) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => (
    <div
        onClick={() => onSelect(project)}
        className="group relative h-[500px] w-full bg-neutral-900 border border-white/10 overflow-hidden cursor-pointer"
    >
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-40"
            style={{ backgroundImage: `url(${project.appConfig.placeholderImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        <div className="absolute top-6 right-6 flex flex-col items-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-4 group-hover:translate-x-0">
            {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-mono border border-white/20 bg-black/50 backdrop-blur px-2 py-1 text-white uppercase">{tag}</span>
            ))}
        </div>

        <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="h-[2px] w-12 bg-white mb-6 group-hover:w-24 group-hover:bg-cyan-400 transition-all duration-500" />
            <h3 className="text-4xl font-bold text-white mb-2">{project.title}</h3>
            <p className="text-gray-400 font-mono text-xs uppercase tracking-widest mb-4">{project.subtitle}</p>
            <p className="text-gray-500 text-sm line-clamp-2 max-w-[90%] group-hover:text-gray-300 transition-colors">
                {project.description}
            </p>
        </div>
    </div>
);
