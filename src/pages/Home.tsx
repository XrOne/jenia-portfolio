import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { ProjectsSection } from '../components/ProjectsSection';
import { Footer } from '../components/Footer';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { supabase } from '../lib/supabaseClient';
import type { SiteSettings, ProjectDisplay } from '../lib/types';
import { experienceToProject } from '../lib/types';

export const Home: React.FC = () => {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [projects, setProjects] = useState<ProjectDisplay[]>([]);
    const [selectedProject, setSelectedProject] = useState<ProjectDisplay | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                // Fetch site settings
                const { data: settingsData } = await supabase
                    .from('site_settings')
                    .select('*')
                    .single();

                if (settingsData) setSettings(settingsData);

                // Fetch published experiences
                const { data: experiencesData } = await supabase
                    .from('experiences')
                    .select('*')
                    .eq('is_published', true)
                    .order('created_at', { ascending: false });

                if (experiencesData) {
                    setProjects(experiencesData.map(experienceToProject));
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white text-xl font-mono">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
            <Navbar />
            <main>
                <Hero
                    settings={settings}
                    onExplore={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                />
                <ProjectsSection
                    projects={projects}
                    onSelectProject={setSelectedProject}
                />
                <Footer settings={settings} />
            </main>
            {selectedProject && (
                <ProjectDetailModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </div>
    );
};
