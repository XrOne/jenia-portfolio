import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { useLanguage } from '../contexts/LanguageContext';
import { ExperienceView } from '../components/experience/ExperienceView';
import type { Experience } from '../lib/types';
import { ArrowLeft } from 'lucide-react';

export const ExperienceDetail: React.FC = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const { slug } = useParams<{ slug: string }>();
    const [experience, setExperience] = useState<Experience | null>(null);
    const [loading, setLoading] = useState(true);
    const [heroVideoUrl, setHeroVideoUrl] = useState<string | null>(null);
    const [heroVideoThumbnail, setHeroVideoThumbnail] = useState<string | null>(null);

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
                    .select('public_url, thumbnail_url')
                    .eq('id', (data as any).hero_video_id)
                    .single();

                if (videoData) {
                    setHeroVideoUrl((videoData as any).public_url);
                    setHeroVideoThumbnail((videoData as any).thumbnail_url);
                }
            }
        }

        setLoading(false);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white">{t.experience.loading}</div>
            </div>
        );
    }

    if (!experience) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4">
                <div className="text-white text-xl">{t.experience.notFound}</div>
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                    <ArrowLeft size={20} />
                    {t.experience.back}
                </button>
            </div>
        );
    }

    return (
        <ExperienceView
            experience={experience}
            heroVideoUrl={heroVideoUrl}
            heroVideoThumbnail={heroVideoThumbnail}
        />
    );
};
