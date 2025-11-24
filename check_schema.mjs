import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

// Load .env file
const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, '.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSchema() {
    console.log('Checking for category column in media_videos...');

    // Try to select the category column. 
    // If it doesn't exist, Supabase (Postgrest) usually returns an error.
    const { data, error } = await supabase
        .from('media_videos')
        .select('category')
        .limit(1);

    if (error) {
        console.error('❌ Error (Column likely missing):', error.message);
        console.log('Please run the SQL command in Supabase Dashboard.');
    } else {
        console.log('✅ Column "category" exists!');
    }
}

checkSchema();
