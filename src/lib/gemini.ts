import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiService {
    private genAI: GoogleGenerativeAI;

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
    }

    async reformulate(text: string, tone: 'professional' | 'creative' | 'concise' = 'professional'): Promise<string> {
        const model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash-001" });

        const prompts = {
            professional: "Reformule ce texte de manière professionnelle et élégante pour un portfolio de studio créatif :",
            creative: "Réécris ce texte de manière créative, inspirante et dynamique :",
            concise: "Résume ce texte de manière concise et percutante :"
        };

        const prompt = `${prompts[tone]}\n\n"${text}"`;

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text().trim();
        } catch (error) {
            console.error("Gemini API Error:", error);
            throw error;
        }
    }

    async generateFromContext(context: string, type: 'description' | 'story'): Promise<string> {
        const model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash-001" });

        let prompt = "";
        if (type === 'description') {
            prompt = `Génère une description de projet portfolio attrayante basée sur ces mots-clés ou ce titre : "${context}". La description doit être professionnelle, mettre en avant la valeur technique et créative.`;
        } else {
            prompt = `Raconte une courte histoire (intro) sur la genèse de ce projet basé sur : "${context}". Ton : storytelling, "Behind the scenes".`;
        }

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text().trim();
        } catch (error) {
            console.error("Gemini API Error:", error);
            throw error;
        }
    }
}
