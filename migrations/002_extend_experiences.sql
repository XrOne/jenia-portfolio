-- ============================================
-- AI Studio Transformation - Milestone 2
-- Extend experiences for rich AI studio features
-- ============================================

-- Add new columns to experiences table
ALTER TABLE public.experiences
  ADD COLUMN IF NOT EXISTS cover_image_url TEXT,
  ADD COLUMN IF NOT EXISTS hero_video_id UUID REFERENCES public.media_videos(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS podcast_url TEXT,
  ADD COLUMN IF NOT EXISTS avatar_video_url TEXT,
  ADD COLUMN IF NOT EXISTS makingof_video_id UUID REFERENCES public.media_videos(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS tech_stack TEXT[] DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN IF NOT EXISTS demo_type TEXT DEFAULT 'none' CHECK (demo_type IN ('embed', 'link', 'none')),
  ADD COLUMN IF NOT EXISTS demo_url TEXT,
  ADD COLUMN IF NOT EXISTS demo_required_api_key_name TEXT,
  ADD COLUMN IF NOT EXISTS extra_links JSONB DEFAULT '[]'::jsonb;

-- Note: notebook_title, notebook_url, story_intro, story_chapters already exist

-- Migrate existing data
-- Convert app_mode to demo_type if needed
UPDATE public.experiences
SET demo_type = CASE
  WHEN app_mode = 'embed' THEN 'embed'
  WHEN app_mode = 'link' THEN 'link'
  ELSE 'none'
END
WHERE demo_type = 'none' AND app_mode IS NOT NULL;

-- Copy app_url to demo_url
UPDATE public.experiences
SET demo_url = app_url
WHERE demo_url IS NULL AND app_url IS NOT NULL;

-- Copy required_api_key_name to demo_required_api_key_name
UPDATE public.experiences
SET demo_required_api_key_name = required_api_key_name
WHERE demo_required_api_key_name IS NULL AND required_api_key_name IS NOT NULL;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_experiences_hero_video ON public.experiences(hero_video_id);
CREATE INDEX IF NOT EXISTS idx_experiences_makingof_video ON public.experiences(makingof_video_id);
CREATE INDEX IF NOT EXISTS idx_experiences_tech_stack ON public.experiences USING GIN(tech_stack);

-- Verification
SELECT 
  'Total experiences:' as info, 
  COUNT(*) as count,
  COUNT(*) FILTER (WHERE is_published = true) as published,
  COUNT(*) FILTER (WHERE cover_image_url IS NOT NULL) as with_cover,
  COUNT(*) FILTER (WHERE tech_stack IS NOT NULL AND array_length(tech_stack, 1) > 0) as with_tech_stack
FROM public.experiences;
