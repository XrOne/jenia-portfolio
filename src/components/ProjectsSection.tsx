import React from 'react';
import { ProjectCard } from './ProjectCard';
import type { ProjectDisplay } from '../lib/types';

interface ProjectsSectionProps {
    projects: ProjectDisplay[];
    onSelectProject: (project: ProjectDisplay) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, onSelectProject }) => (
    <div id="projects" className="py-32 px-4 md:px-12 max-w-8xl mx-auto bg-black relative z-10">
        <div className="mb-20 border-b border-white/10 pb-8 flex items-end justify-between">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">
                PROJETS
            </h2>
            <span className="font-mono text-gray-500">SELECTED WORKS 24-25</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((p) => (
                <ProjectCard key={p.id} project={p} onSelect={onSelectProject} />
            ))}
        </div>
    </div>
);
