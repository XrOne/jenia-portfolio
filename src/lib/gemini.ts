import { supabase } from "./supabaseClient";

export class GeminiService {
    constructor() { }

    private async callApi(body: any): Promise<string> {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session?.access_token) {
            throw new Error("Vous devez être connecté pour utiliser l'assistant IA.");
        }

        const response = await fetch('/api/gemini', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${session.access_token}`
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || `Erreur serveur: ${response.status}`);
        }

        const data = await response.json();
        return data.result;
    }

    async reformulate(text: string, tone: 'professional' | 'creative' | 'concise' = 'professional'): Promise<string> {
        return this.callApi({
            mode: 'reformulate',
            initialText: text,
            tone
        });
    }

    async generateFromContext(context: string, type: 'description' | 'story'): Promise<string> {
        return this.callApi({
            mode: type,
            context
        });
    }
}
