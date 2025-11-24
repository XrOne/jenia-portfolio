-- ============================================
-- AI Studio Transformation - Milestone 1
-- Extend media_videos for rich video management
-- ============================================

-- Add new columns to media_videos
ALTER TABLE public.media_videos
  ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'hero',
  ADD COLUMN IF NOT EXISTS target_slug TEXT,
  ADD COLUMN IF NOT EXISTS order_index INT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS title TEXT;

-- Migrate existing data
-- Set category='hero_background' videos to role='hero'
UPDATE public.media_videos
SET role = 'hero'
WHERE category = 'hero_background' OR category IS NULL;

-- Set category='experience' videos to role='experience'
UPDATE public.media_videos
SET role = 'experience'
WHERE category = 'experience';

-- Set category='other' videos to role='other'
UPDATE public.media_videos
SET role = 'other'
WHERE category = 'other';

-- Copy position to order_index
UPDATE public.media_videos
SET order_index = position
WHERE order_index = 0 AND position IS NOT NULL;

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_media_videos_role ON public.media_videos(role);
CREATE INDEX IF NOT EXISTS idx_media_videos_target_slug ON public.media_videos(target_slug);
CREATE INDEX IF NOT EXISTS idx_media_videos_order ON public.media_videos(order_index);
CREATE INDEX IF NOT EXISTS idx_media_videos_active ON public.media_videos(is_active);

-- Verification
SELECT 
  'Total videos:' as info, 
  COUNT(*) as count,
  COUNT(*) FILTER (WHERE role = 'hero') as hero_videos,
  COUNT(*) FILTER (WHERE role = 'experience') as experience_videos,
  COUNT(*) FILTER (WHERE is_active = true) as active_videos
FROM public.media_videos;
