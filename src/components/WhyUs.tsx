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

    const iconMap: Record<number, any> = {
        0: ShieldCheck,
        1: Cpu,
        2: GitMerge,
    };

    return (
        <section className="py-24 px-4 bg-gradient-to-br from-gray-50 to-white text-gray-900">
            <div className="max-w-6xl mx-auto text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                    {data.title}
                </h2>
                {data.subtitle && (
                    <p className="text-xl text-cyan-600 font-medium mt-4">
                        {data.subtitle}
                    </p>
                )}
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {data.cards.map((card, idx) => {
                    const Icon = iconMap[idx] || ShieldCheck;
                    return (
                        <div
                            key={idx}
                            className="p-8 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                        >
                            <Icon className="w-12 h-12 text-cyan-600 mb-4 mx-auto" />
                            <h3 className="text-xl font-bold mb-3 text-gray-900">{card.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {card.text}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
