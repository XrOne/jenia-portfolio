-- 1. Create the 'public' bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('public', 'public', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Enable RLS on storage.objects (just in case)
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- 3. Policy: Public Read Access for Audio (podcasts folder)
-- Allows anyone to read files in the 'podcasts' folder of the 'public' bucket
DROP POLICY IF EXISTS "Public audio read access" ON storage.objects;
CREATE POLICY "Public audio read access"
ON storage.objects FOR SELECT
USING (bucket_id = 'public' AND (storage.foldername(name))[1] = 'podcasts');

-- 4. Policy: Authenticated Upload for Audio
-- Allows authenticated users to upload files to the 'podcasts' folder
DROP POLICY IF EXISTS "Authenticated audio upload" ON storage.objects;
CREATE POLICY "Authenticated audio upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'public' 
  AND (storage.foldername(name))[1] = 'podcasts'
  AND auth.role() = 'authenticated'
);

-- 5. Policy: Authenticated Delete for Audio
-- Allows authenticated users to delete files in the 'podcasts' folder
DROP POLICY IF EXISTS "Authenticated audio delete" ON storage.objects;
CREATE POLICY "Authenticated audio delete"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'public' 
  AND (storage.foldername(name))[1] = 'podcasts'
  AND auth.role() = 'authenticated'
);

-- 6. Policy: Authenticated Update for Audio (optional, but good for overwrites)
DROP POLICY IF EXISTS "Authenticated audio update" ON storage.objects;
CREATE POLICY "Authenticated audio update"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'public' 
  AND (storage.foldername(name))[1] = 'podcasts'
  AND auth.role() = 'authenticated'
);
