import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://dmqffcyiclqxqzfkdijy.supabase.co';
const SUPABASE_SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcWZmY3lpY2xxeHF6ZmtkaWp5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Mjc3OTQzOCwiZXhwIjoyMDc4MzU1NDM4fQ.KC29K7yzFP_2lPGjqIednSXGM4-GkXOr-zmYZi5w7aw';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function runMigration() {
    console.log('Running migration...');
    const sql = `
    ALTER TABLE site_settings 
    ADD COLUMN IF NOT EXISTS values_section JSONB DEFAULT '{
      "title": "Pourquoi Studio JenIAL ?",
      "subtitle": "L''IA sans la boîte noire.",
      "cards": [
        { "title": "Transparence Totale", "text": "Nous livrons des pipelines, pas de la magie noire. Vous gardez le contrôle total sur vos assets et vos workflows." },
        { "title": "Production Hybride", "text": "Le meilleur des deux mondes : la vision artistique humaine sublimée par la puissance du code et de l''IA." },
        { "title": "Sur-Mesure", "text": "Pas de solutions toutes faites. Des workflows adaptés à votre charte, vos délais et vos contraintes de production." }
      ]
    }';
    `;

    const { error } = await supabase.rpc('exec_sql', { query: sql });

    if (error) {
        console.error('Migration failed:', error);
    } else {
        console.log('Migration successful!');
    }
}

runMigration();
