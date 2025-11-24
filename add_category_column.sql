-- Add category column to media_videos table
ALTER TABLE media_videos 
ADD COLUMN IF NOT EXISTS category text DEFAULT 'hero_background';

-- Update existing records to have a default category if needed (though DEFAULT handles new ones)
UPDATE media_videos SET category = 'hero_background' WHERE category IS NULL;
