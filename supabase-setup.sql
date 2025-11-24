-- ============================================
-- JENIA - Supabase Database Setup
-- ============================================
-- Exécuter ce script dans Supabase SQL Editor

-- ============================================
-- 1. TABLE: site_settings
-- ============================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  background_video_url TEXT,
  hero_title TEXT DEFAULT 'JENIA',
  hero_subtitle TEXT,
  demo_reel_url TEXT,
  linkedin_url TEXT,
  email TEXT,
  youtube_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insérer une ligne par défaut
INSERT INTO public.site_settings (hero_title, hero_subtitle, email)
VALUES (
  'JENIA',
  'Exploration créative et workflows automatisés. L''intelligence artificielle au service de la narration.',
  'hello@jenia.ai'
)
ON CONFLICT DO NOTHING;

-- ============================================
-- 2. TABLE: experiences
-- ============================================
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  tags TEXT[] DEFAULT '{}',
  duration TEXT,
  difficulty TEXT,
  notebook_title TEXT,
  notebook_url TEXT,
  story_intro TEXT,
  story_chapters JSONB DEFAULT '[]',
  placeholder_image_url TEXT,
  app_mode TEXT CHECK (app_mode IN ('embed', 'link')),
  app_url TEXT,
  required_api_key_name TEXT,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insérer des exemples (optionnel)
INSERT INTO public.experiences (
  slug, title, subtitle, description, tags, duration, difficulty,
  placeholder_image_url, app_mode, is_published, story_intro
) VALUES (
  'declics',
  'Série Déclics',
  'Générateur de B-Rolls Autonome',
  'L''outil que j''ai créé pour sauver la deadline : un générateur de vidéo autonome.',
  ARRAY['AI Studio', 'Veo', 'Supabase'],
  '6 mois',
  'Extrême',
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop',
  'link',
  true,
  'Retour d''expérience sur la mission Déclics.'
)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- 3. ROW LEVEL SECURITY (RLS)
-- ============================================

-- Activer RLS sur site_settings
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Policy: Lecture publique pour site_settings
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings" 
  ON public.site_settings 
  FOR SELECT 
  USING (true);

-- Policy: Écriture admin seulement (authentifié)
DROP POLICY IF EXISTS "Authenticated users can update site_settings" ON public.site_settings;
CREATE POLICY "Authenticated users can update site_settings" 
  ON public.site_settings 
  FOR ALL 
  USING (auth.role() = 'authenticated');

-- Activer RLS sur experiences
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;

-- Policy: Lecture publique pour experiences publiées
DROP POLICY IF EXISTS "Public read published experiences" ON public.experiences;
CREATE POLICY "Public read published experiences" 
  ON public.experiences 
  FOR SELECT 
  USING (is_published = true);

-- Policy: Admin peut tout voir/modifier
DROP POLICY IF EXISTS "Authenticated users can manage experiences" ON public.experiences;
CREATE POLICY "Authenticated users can manage experiences" 
  ON public.experiences 
  FOR ALL 
  USING (auth.role() = 'authenticated');

-- ============================================
-- 4. STORAGE BUCKET (à faire dans l'interface)
-- ============================================
-- Aller dans Storage → Create bucket
-- Nom: videos
-- Public: Yes
-- Allowed MIME types: video/*

-- ============================================
-- 5. FONCTIONS UTILITAIRES
-- ============================================

-- Auto-update timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers pour updated_at
DROP TRIGGER IF EXISTS set_updated_at ON public.site_settings;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS set_updated_at ON public.experiences;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.experiences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- ============================================
-- VÉRIFICATION
-- ============================================
SELECT 'site_settings count:' as info, COUNT(*) FROM public.site_settings;
SELECT 'experiences count:' as info, COUNT(*) FROM public.experiences;
