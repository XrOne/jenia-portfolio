export interface Database {
    public: {
        Tables: {
            site_settings: {
                Row: SiteSettings;
                Insert: SiteSettings;
                Update: Partial<SiteSettings>;
            };
            experiences: {
                Row: Experience;
                Insert: Omit<Experience, 'id'>;
                Update: Partial<Experience>;
            };
            media_videos: {
                Row: MediaVideo;
                Insert: Omit<MediaVideo, 'id' | 'created_at'>;
                Update: Partial<MediaVideo>;
            };
        };
    };
}

export interface SiteSettings {
    id: string;
    background_video_url: string | null;
    hero_title: string | null;
    hero_subtitle: string | null;
    demo_reel_url: string | null;
    linkedin_url: string | null;
    email: string | null;
    youtube_url: string | null;
}

export interface StoryChapter {
    time: string;
    title: string;
    content: string;
}

export interface Experience {
    id: string;
    slug: string;
    title: string;
    subtitle: string | null;
    description: string | null;
    tags: string[];
    duration: string | null;
    difficulty: string | null;
    notebook_title: string | null;
    notebook_url: string | null;
    story_intro: string | null;
    story_chapters: StoryChapter[];
    placeholder_image_url: string | null;
    background_image_url: string | null; // NEW: Background image for experience
    app_mode: 'embed' | 'link' | null;
    app_url: string | null;
    required_api_key_name: string | null;
    is_published: boolean;
}

export interface MediaVideo {
    id: string;
    filename: string;
    storage_path: string;
    public_url: string;
    duration_seconds: number | null;
    thumbnail_url: string | null;
    position: number;
    linked_experience_id: string | null;
    created_at: string;
    category?: 'hero_background' | 'experience' | 'other';
}

// Client-side display types
export interface ProjectDisplay {
    id: string;
    title: string;
    subtitle: string;
    tags: string[];
    description: string;
    duration: string;
    difficulty: string;
    appConfig: {
        mode: 'embed' | 'link';
        url: string;
        requiredKey: string;
        placeholderImage: string;
    };
    story: {
        intro: string;
        chapters: StoryChapter[];
    };
}

// Utility function to convert Experience to ProjectDisplay
export function experienceToProject(exp: Experience): ProjectDisplay {
    return {
        id: exp.slug,
        title: exp.title,
        subtitle: exp.subtitle || '',
        tags: exp.tags,
        description: exp.description || '',
        duration: exp.duration || '',
        difficulty: exp.difficulty || '',
        appConfig: {
            mode: exp.app_mode || 'link',
            url: exp.app_url || '',
            requiredKey: exp.required_api_key_name || '',
            placeholderImage: exp.background_image_url || exp.placeholder_image_url || '',
        },
        story: {
            intro: exp.story_intro || '',
            chapters: exp.story_chapters || [],
        },
    };
}
