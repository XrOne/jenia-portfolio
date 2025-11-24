-- ============================================
-- JENIA - Media Management Schema Update
-- ============================================

-- 1. Create media_videos table
CREATE TABLE IF NOT EXISTS public.media_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  filename TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  public_url TEXT NOT NULL,
  duration_seconds INT,
  thumbnail_url TEXT,
  position INT DEFAULT 0,
  linked_experience_id UUID REFERENCES public.experiences(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Add background_image_url to experiences
ALTER TABLE public.experiences 
ADD COLUMN IF NOT EXISTS background_image_url TEXT;

-- 3. RLS for media_videos
ALTER TABLE public.media_videos ENABLE ROW LEVEL SECURITY;

-- Public can read all videos
DROP POLICY IF EXISTS "Public read media_videos" ON public.media_videos;
CREATE POLICY "Public read media_videos" 
  ON public.media_videos 
  FOR SELECT 
  USING (true);

-- Authenticated users can manage
DROP POLICY IF EXISTS "Auth users manage media_videos" ON public.media_videos;
CREATE POLICY "Auth users manage media_videos" 
  ON public.media_videos 
  FOR ALL 
  USING (auth.role() = 'authenticated');

-- 4. Index for performance
CREATE INDEX IF NOT EXISTS idx_media_videos_position ON public.media_videos(position);
CREATE INDEX IF NOT EXISTS idx_media_videos_linked_exp ON public.media_videos(linked_experience_id);

-- Verification
SELECT 'media_videos count:' as info, COUNT(*) FROM public.media_videos;
