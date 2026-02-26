import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Footer } from '../components/Footer';
import { ExperienceCard } from '../components/ExperienceCard';
import { WhyUs } from '../components/WhyUs';
import { ContactSection } from '../components/ContactSection';
import { supabase } from '../lib/supabaseClient';
import type { SiteSettings, Experience } from '../lib/types';

export const Home: React.FC = () => {
    const navigate = useNavigate();
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const projectsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetchSettings();
        fetchExperiences();
    }, []);

    async function fetchSettings() {
        const { data } = await supabase.from('site_settings').select('*').single();
        if (data) setSettings(data);
    }

    async function fetchExperiences() {
        const { data } = await supabase
            .from('experiences')
            .select('*')
            .eq('is_published', true)
            .order('order_index', { ascending: true })
            .order('created_at', { ascending: false });

        if (data) setExperiences(data);
    }

    const handleExplore = () => {
        if (projectsRef.current) {
            projectsRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-white text-gray-900">
            <Navbar />
            <Hero settings={settings} onExplore={handleExplore} />

            {/* Experience Grid */}
            <div ref={projectsRef} className="py-20 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Nos Événements</h2>
                        <p className="text-xl text-gray-600">
                            Conférences autour de l'intelligence artificielle et les workflows créatifs
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {experiences.map(exp => (
                            <ExperienceCard
                                key={exp.id}
                                experience={exp}
                                onClick={() => navigate(`/experience/${exp.slug}`)}
                            />
                        ))}
                    </div>

                    {experiences.length === 0 && (
                        <div className="text-center text-gray-500 py-12">
                            Aucun événement disponible pour le moment.
                        </div>
                    )}
                </div>
            </div>

            {/* About Section */}
            <div id="about" className="py-20 bg-white border-t border-gray-200">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-8 text-gray-900">À propos</h2>
                    <div className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {settings?.about_text || "L'équipe du Studio JenIAL."}
                    </div>
                </div>
            </div>

            <ContactSection />

            {/* Why Us Section */}
            <WhyUs settings={settings} />

            <Footer settings={settings} />
        </div>
    );
};
