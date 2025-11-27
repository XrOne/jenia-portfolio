import { createClient } from '@supabase/supabase-js';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Supabase Client (for auth verification)
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl!, supabaseAnonKey!);

// Initialize Gemini Client
const geminiApiKey = process.env.GEMINI_API_KEY;

export default async function handler(req: any, res: any) {
    // 1. CORS Headers
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // 2. Auth Verification
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: 'Missing authorization header' });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
        return res.status(401).json({ error: 'Unauthorized', details: authError });
    }

    // 3. Validate Gemini Key
    if (!geminiApiKey) {
        return res.status(500).json({ error: 'Server misconfiguration: Missing GEMINI_API_KEY' });
    }

    // 4. Process Request
    try {
        const { mode, context, initialText, tone } = req.body;
        const genAI = new GoogleGenerativeAI(geminiApiKey);

        // Try Gemini 3.0 Pro first, fallback to 2.0 Flash
        let modelName = 'gemini-3.0-pro-preview'; // Or correct ID if different
        // Note: As of late 2024/2025, check if 3.0 is available. If not, use 2.0 Flash.
        // User requested 3.0 Pro.

        // Fallback logic could be implemented here if 3.0 fails with 404
        // For now, let's try to use a model that we know exists or the one requested.
        // If 3.0 is not public, we might need to stick to 2.0 Flash or handle the error.
        // Let's assume 3.0 is what we want, but catch errors.

        let model = genAI.getGenerativeModel({ model: modelName });

        let prompt = "";

        const jsonFormat = `\n\nRéponds UNIQUEMENT avec un tableau JSON valide contenant 3 options distinctes. Format : [{"title": "Titre option", "text": "Texte généré"}, ...]`;

        if (mode === 'description') {
            prompt = `Génère 3 descriptions de projet portfolio attrayantes basées sur : "${context}".\n1. Professionnelle\n2. Créative\n3. Concise${jsonFormat}`;
        } else if (mode === 'story') {
            prompt = `Raconte 3 courtes histoires (intro) sur la genèse de ce projet basé sur : "${context}".\n1. Anecdotique\n2. Inspirante\n3. Technique${jsonFormat}`;
        } else if (mode === 'reformulate') {
            const prompts: any = {
                professional: "Reformule ce texte de 3 manières professionnelles et élégantes :",
                creative: "Réécris ce texte de 3 manières créatives et dynamiques :",
                concise: "Résume ce texte de 3 manières concises :"
            };
            prompt = `${prompts[tone || 'professional']}\n\n"${initialText || context}"${jsonFormat}`;
        } else {
            return res.status(400).json({ error: 'Invalid mode' });
        }

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            let text = response.text().trim();

            // Clean up markdown code blocks if present
            text = text.replace(/^```json\n|\n```$/g, '');

            try {
                const json = JSON.parse(text);
                return res.status(200).json({ result: json });
            } catch (e) {
                console.error("Failed to parse JSON from Gemini:", text);
                // Fallback: wrap text in a single option
                return res.status(200).json({ result: [{ title: "Résultat", text: text }] });
            }
        } catch (geminiError: any) {
            // Fallback to Gemini 2.0 Flash if 3.0 fails (e.g. 404 or quota)
            console.warn(`Gemini 3.0 failed, trying 2.0 Flash. Error: ${geminiError.message}`);

            modelName = 'gemini-2.0-flash-exp';
            model = genAI.getGenerativeModel({ model: modelName });

            const result = await model.generateContent(prompt);
            const response = await result.response;
            let text = response.text().trim();
            text = text.replace(/^```json\n|\n```$/g, '');

            try {
                const json = JSON.parse(text);
                return res.status(200).json({ result: json, model: modelName });
            } catch (e) {
                return res.status(200).json({ result: [{ title: "Résultat", text: text }], model: modelName });
            }
        }

    } catch (error: any) {
        console.error('Gemini API Error:', error);
        return res.status(500).json({
            error: 'Error generating content',
            details: error.message
        });
    }
}
