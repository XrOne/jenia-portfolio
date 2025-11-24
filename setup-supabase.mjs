import { createClient } from '@supabase/supabase-js';

// Charger les variables d'environnement
const SUPABASE_URL = 'https://dmqffcyiclqxqzfkdijy.supabase.co';
const SUPABASE_SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcWZmY3lpY2xxeHF6ZmtkaWp5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Mjc3OTQzOCwiZXhwIjoyMDc4MzU1NDM4fQ.KC29K7yzFP_2lPGjqIednSXGM4-GkXOr-zmYZi5w7aw';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

console.log('🚀 Initialisation de Supabase...\n');

async function setupDatabase() {
    try {
        // 1. Créer les tables via SQL
        console.log('📋 Création des tables...');

        const { error: sqlError } = await supabase.rpc('exec_sql', {
            query: `
        -- Table site_settings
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

        -- Table experiences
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

        -- RLS Policies
        ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
        DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
        CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (true);

        ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
        DROP POLICY IF EXISTS "Public read published experiences" ON public.experiences;
        CREATE POLICY "Public read published experiences" ON public.experiences FOR SELECT USING (is_published = true);
        DROP POLICY IF EXISTS "Authenticated users can manage experiences" ON public.experiences;
        CREATE POLICY "Authenticated users can manage experiences" ON public.experiences FOR ALL USING (auth.role() = 'authenticated');
      `
        });

        if (sqlError) {
            console.error('❌ Erreur SQL:', sqlError);
            // Fallback: créer directement via l'API
            console.log('⚠️ Tentative de création directe...');
        } else {
            console.log('✅ Tables créées avec succès');
        }

        // 2. Insérer site_settings par défaut
        console.log('\n📝 Insertion des données par défaut...');

        const { data: existingSettings } = await supabase
            .from('site_settings')
            .select('*')
            .limit(1);

        if (!existingSettings || existingSettings.length === 0) {
            const { error: settingsError } = await supabase
                .from('site_settings')
                .insert({
                    hero_title: 'JENIA',
                    hero_subtitle: 'Exploration créative et workflows automatisés. L\'intelligence artificielle au service de la narration.',
                    email: 'hello@jenia.ai',
                    linkedin_url: 'https://linkedin.com',
                    youtube_url: 'https://youtube.com'
                });

            if (settingsError) {
                console.error('❌ Erreur site_settings:', settingsError.message);
            } else {
                console.log('✅ Site settings créé');
            }
        } else {
            console.log('ℹ️ Site settings existe déjà');
        }

        // 3. Insérer un exemple d'expérience
        const { data: existingExp } = await supabase
            .from('experiences')
            .select('*')
            .eq('slug', 'declics')
            .limit(1);

        if (!existingExp || existingExp.length === 0) {
            const { error: expError } = await supabase
                .from('experiences')
                .insert({
                    slug: 'declics',
                    title: 'Série Déclics',
                    subtitle: 'Générateur de B-Rolls Autonome',
                    description: 'L\'outil que j\'ai créé pour sauver la deadline : un générateur de vidéo autonome.',
                    tags: ['AI Studio', 'Veo', 'Supabase'],
                    duration: '6 mois',
                    difficulty: 'Extrême',
                    placeholder_image_url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop',
                    app_mode: 'link',
                    app_url: 'https://example.com',
                    is_published: true,
                    story_intro: 'Retour d\'expérience sur la mission Déclics.',
                    story_chapters: [
                        { time: '00:00', title: 'Le Brief Impossible', content: 'Le client voulait du Pixar en 2 semaines...' },
                        { time: '02:15', title: 'Automation', content: 'Création du script Python pour lier les API la nuit.' }
                    ]
                });

            if (expError) {
                console.error('❌ Erreur experience:', expError.message);
            } else {
                console.log('✅ Expérience exemple créée');
            }
        } else {
            console.log('ℹ️ Expérience exemple existe déjà');
        }

        // 4. Vérifier le bucket storage
        console.log('\n🗄️ Vérification du bucket storage...');
        const { data: buckets } = await supabase.storage.listBuckets();
        const videosBucket = buckets?.find(b => b.name === 'videos');

        if (!videosBucket) {
            const { error: bucketError } = await supabase.storage.createBucket('videos', {
                public: true,
                fileSizeLimit: 104857600 // 100MB
            });

            if (bucketError) {
                console.error('❌ Erreur bucket:', bucketError.message);
            } else {
                console.log('✅ Bucket "videos" créé');
            }
        } else {
            console.log('ℹ️ Bucket "videos" existe déjà');
        }

        console.log('\n✨ Configuration Supabase terminée !\n');
        console.log('Prochaines étapes:');
        console.log('1. Lancer le serveur: npm run dev');
        console.log('2. Ouvrir: http://localhost:5173');
        console.log('3. Admin: http://localhost:5173/admin\n');

    } catch (error) {
        console.error('❌ Erreur générale:', error);
    }
}

setupDatabase();
