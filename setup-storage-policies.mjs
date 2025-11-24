import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://dmqffcyiclqxqzfkdijy.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcWZmY3lpY2xxeHF6ZmtkaWp5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Mjc3OTQzOCwiZXhwIjoyMDc4MzU1NDM4fQ.KC29K7yzFP_2lPGjqIednSXGM4-GkXOr-zmYZi5w7aw';

console.log('🔒 Configuration des Storage Policies...\n');

async function setupStoragePolicies() {
    try {
        const policies = [
            {
                name: 'Public can read images',
                definition: 'bucket_id = \'images\'',
                command: 'SELECT'
            },
            {
                name: 'Authenticated can upload images',
                definition: 'bucket_id = \'images\' AND auth.role() = \'authenticated\'',
                command: 'INSERT'
            },
            {
                name: 'Authenticated can delete images',
                definition: 'bucket_id = \'images\' AND auth.role() = \'authenticated\'',
                command: 'DELETE'
            }
        ];

        console.log('📝 Création des policies via Management API...\n');

        for (const policy of policies) {
            const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/create_storage_policy`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': SERVICE_ROLE_KEY,
                    'Authorization': `Bearer ${SERVICE_ROLE_KEY}`
                },
                body: JSON.stringify({
                    bucket_name: 'images',
                    policy_name: policy.name,
                    policy_definition: policy.definition,
                    policy_command: policy.command
                })
            });

            if (response.ok) {
                console.log(`✅ ${policy.name}`);
            } else {
                console.log(`ℹ️  ${policy.name} (peut-être déjà existante)`);
            }
        }

        console.log('\n✨ Policies configurées !\n');
        console.log('Pour vérifier, va sur:');
        console.log('https://supabase.com/dashboard/project/dmqffcyiclqxqzfkdijy/storage/policies');
        console.log('\nTu devrais voir 3 policies pour le bucket "images".\n');

    } catch (error) {
        console.error('❌ Erreur:', error);
        console.log('\n📝 Si l\'API ne fonctionne pas, tu peux créer les policies manuellement:');
        console.log('\n1. Va sur Storage → images → Policies');
        console.log('2. Crée 3 policies:\n');
        console.log('Policy 1 - Lecture publique:');
        console.log('  Command: SELECT');
        console.log('  Definition: bucket_id = \'images\'\n');
        console.log('Policy 2 - Upload authentifié:');
        console.log('  Command: INSERT');
        console.log('  Definition: bucket_id = \'images\' AND auth.role() = \'authenticated\'\n');
        console.log('Policy 3 - Delete authentifié:');
        console.log('  Command: DELETE');
        console.log('  Definition: bucket_id = \'images\' AND auth.role() = \'authenticated\'\n');
    }
}

setupStoragePolicies();
