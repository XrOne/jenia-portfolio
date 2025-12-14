import React from 'react';
import { ShieldCheck, Cpu, GitMerge } from 'lucide-react';
import type { SiteSettings } from '../lib/types';

interface WhyUsProps {
    settings: SiteSettings | null;
}

export const WhyUs: React.FC<WhyUsProps> = ({ settings }) => {
    const data = settings?.values_section || {
        title: "Pourquoi Studio JenIAL ?",
        subtitle: "L'IA sans la boîte noire.",
        cards: [
            { title: "Transparence Totale", text: "Nous livrons des pipelines, pas de la magie noire." },
            { title: "Production Hybride", text: "Le meilleur des deux mondes : vision artistique et code." },
            { title: "Sur-Mesure", text: "Des workflows adaptés à votre charte." }
        ]
    };

    const icons = [ShieldCheck, GitMerge, Cpu];

    return (
        <div className="py-24 bg-black relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-900/10 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        {data.title}
                    </h2>
                    <p className="text-xl text-cyan-400 font-medium">
                        {data.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {data.cards.map((card, idx) => {
                        const Icon = icons[idx % icons.length];
                        return (
                            <div
                                key={idx}
                                className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-cyan-500/50 transition-all duration-500"
                            >
                                <div className="absolute inset-0 bg-neutral-900/90 rounded-2xl" />
                                <div className="relative h-full p-8 flex flex-col items-center text-center space-y-4 rounded-2xl bg-transparent">
                                    <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:scale-110 group-hover:border-cyan-500/50 transition-all duration-300">
                                        <Icon size={32} className="text-gray-300 group-hover:text-cyan-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                                        {card.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
                                        {card.text}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
