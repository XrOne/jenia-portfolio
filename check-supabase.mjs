import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://dmqffcyiclqxqzfkdijy.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcWZmY3lpY2xxeHF6ZmtkaWp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3Nzk0MzgsImV4cCI6MjA3ODM1NTQzOH0.2uKcOJvaF12VXVT-1yXG6bgFkgm3TQCjT5Ze9VBlNnM';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log('🔍 Vérification Supabase...\n');

async function checkSupabase() {
    try {
        // Vérifier site_settings
        const { data: settings, error: settingsError } = await supabase
            .from('site_settings')
            .select('*')
            .limit(1);

        console.log('📋 site_settings:');
        if (settingsError) {
            console.log('   ❌ Erreur:', settingsError.message);
        } else {
            console.log('   ✅ Table existe');
            console.log('   📝 Données:', settings?.length || 0, 'ligne(s)');
        }

        // Vérifier experiences
        const { data: experiences, error: expError } = await supabase
            .from('experiences')
            .select('*');

        console.log('\n📚 experiences:');
        if (expError) {
            console.log('   ❌ Erreur:', expError.message);
        } else {
            console.log('   ✅ Table existe');
            console.log('   📝 Données:', experiences?.length || 0, 'expérience(s)');
            if (experiences && experiences.length > 0) {
                experiences.forEach(exp => {
                    console.log(`      - ${exp.title} (${exp.slug}) ${exp.is_published ? '✅ Publié' : '❌ Draft'}`);
                });
            }
        }

        // Vérifier bucket videos
        const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();

        console.log('\n🗄️ Storage buckets:');
        if (bucketError) {
            console.log('   ❌ Erreur:', bucketError.message);
        } else {
            const videosBucket = buckets?.find(b => b.name === 'videos');
            if (videosBucket) {
                console.log('   ✅ Bucket "videos" existe');
                console.log('   📝 Public:', videosBucket.public);
            } else {
                console.log('   ⚠️ Bucket "videos" n\'existe pas');
            }
        }

        console.log('\n✅ Vérification terminée\n');
        console.log('URL Projet: https://supabase.com/dashboard/project/dmqffcyiclqxqzfkdijy');

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    }
}

checkSupabase();
