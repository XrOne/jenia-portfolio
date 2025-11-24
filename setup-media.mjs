import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://dmqffcyiclqxqzfkdijy.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcWZmY3lpY2xxeHF6ZmtkaWp5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Mjc3OTQzOCwiZXhwIjoyMDc4MzU1NDM4fQ.KC29K7yzFP_2lPGjqIednSXGM4-GkXOr-zmYZi5w7aw';

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

console.log('🚀 Configuration Media Management...\n');

async function setupMediaManagement() {
    try {
        // 1. Créer le bucket images
        console.log('📦 Création du bucket "images"...');
        const { data: buckets } = await supabase.storage.listBuckets();
        const imagesBucket = buckets?.find(b => b.name === 'images');

        if (!imagesBucket) {
            const { error: bucketError } = await supabase.storage.createBucket('images', {
                public: true,
                fileSizeLimit: 52428800, // 50MB
                allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
            });

            if (bucketError) {
                console.error('❌ Erreur bucket:', bucketError.message);
            } else {
                console.log('✅ Bucket "images" créé');
            }
        } else {
            console.log('ℹ️  Bucket "images" existe déjà');
        }

        // 2. Exécuter le SQL via REST API
        console.log('\n📋 Exécution du SQL...');

        const sqlCommands = `
      -- Créer media_videos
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

      -- Ajouter background_image_url
      ALTER TABLE public.experiences 
      ADD COLUMN IF NOT EXISTS background_image_url TEXT;

      -- RLS pour media_videos
      ALTER TABLE public.media_videos ENABLE ROW LEVEL SECURITY;
      
      DROP POLICY IF EXISTS "Public read media_videos" ON public.media_videos;
      CREATE POLICY "Public read media_videos" 
        ON public.media_videos FOR SELECT USING (true);

      DROP POLICY IF EXISTS "Auth users manage media_videos" ON public.media_videos;
      CREATE POLICY "Auth users manage media_videos" 
        ON public.media_videos FOR ALL 
        USING (auth.role() = 'authenticated');

      -- Indexes
      CREATE INDEX IF NOT EXISTS idx_media_videos_position ON public.media_videos(position);
      CREATE INDEX IF NOT EXISTS idx_media_videos_linked_exp ON public.media_videos(linked_experience_id);
    `;

        // Note: L'API Supabase standard ne permet pas d'exécuter du SQL directement
        // On doit utiliser l'endpoint PostgreSQL REST API
        const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': SERVICE_ROLE_KEY,
                'Authorization': `Bearer ${SERVICE_ROLE_KEY}`
            },
            body: JSON.stringify({ query: sqlCommands })
        });

        if (!response.ok) {
            // Fallback: essayer via l'API de gestion
            console.log('⚠️  exec_sql non disponible, tentative alternative...');

            // Vérifier si la table existe déjà
            const { data: testData, error: testError } = await supabase
                .from('media_videos')
                .select('id')
                .limit(1);

            if (testError && testError.code === '42P01') {
                console.log('\n❌ La table media_videos n\'existe pas encore');
                console.log('\n📝 Tu dois exécuter manuellement le SQL dans Supabase Dashboard:');
                console.log('   1. Va sur: https://supabase.com/dashboard/project/dmqffcyiclqxqzfkdijy/sql/new');
                console.log('   2. Copie le contenu de media-schema.sql');
                console.log('   3. Clique sur "Run"');
                console.log('\n   ⚠️  Clique sur "Run this query" quand le warning apparaît (c\'est normal)');
                return;
            } else {
                console.log('✅ Table media_videos existe déjà');
            }
        } else {
            console.log('✅ SQL exécuté avec succès');
        }

        // 3. Vérifier la colonne background_image_url
        const { data: exp } = await supabase
            .from('experiences')
            .select('background_image_url')
            .limit(1);

        if (exp !== null) {
            console.log('✅ Colonne background_image_url ajoutée');
        }

        console.log('\n✨ Configuration terminée !\n');
        console.log('Prochaines étapes:');
        console.log('1. Relance le serveur: npm run dev');
        console.log('2. Va sur /admin');
        console.log('3. Teste l\'upload de vidéos\n');

    } catch (error) {
        console.error('❌ Erreur:', error);
    }
}

setupMediaManagement();
