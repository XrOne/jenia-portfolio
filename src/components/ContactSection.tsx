import React from 'react';
import { Calendar, MessageCircle, Users, Mail } from 'lucide-react';

export const ContactSection: React.FC = () => {
    const contactLinks = [
        {
            title: "Réserver un RDV",
            icon: <Calendar size={28} />,
            url: "https://calendly.com/-Jenial",
            hoverColor: "group-hover:text-violet-400",
            borderColor: "border-gray-800 group-hover:border-violet-500/50",
            shadowColor: "hover:shadow-violet-900/20"
        },
        {
            title: "Me contacter sur WhatsApp",
            icon: <MessageCircle size={28} />,
            url: "https://wa.me/+33768336849",
            hoverColor: "group-hover:text-cyan-400",
            borderColor: "border-gray-800 group-hover:border-cyan-500/50",
            shadowColor: "hover:shadow-cyan-900/20"
        },
        {
            title: "Rejoindre Le Bistro de l'IA",
            icon: <Users size={28} />,
            url: "https://chat.whatsapp.com/GVPzL7Vu1x80mv0Fhn1wSN",
            hoverColor: "group-hover:text-violet-400",
            borderColor: "border-gray-800 group-hover:border-violet-500/50",
            shadowColor: "hover:shadow-violet-900/20"
        },
        {
            title: "Envoyer un email",
            icon: <Mail size={28} />,
            url: "mailto:bch.film@gmail.com",
            hoverColor: "group-hover:text-cyan-400",
            borderColor: "border-gray-800 group-hover:border-cyan-500/50",
            shadowColor: "hover:shadow-cyan-900/20"
        }
    ];

    return (
        <div className="py-24 bg-gray-900 border-t border-gray-800 relative shadow-inner overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-900/10 rounded-full blur-3xl pointer-events-none transition-opacity duration-1000"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-900/10 rounded-full blur-3xl pointer-events-none transition-opacity duration-1000"></div>

            <div className="max-w-6xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Travaillons ensemble</h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Choisissez le moyen qui vous convient le mieux pour échanger sur vos projets ou rejoindre notre communauté.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contactLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group flex flex-col items-center justify-center p-8 bg-gray-800/40 backdrop-blur-sm rounded-2xl border transition-all duration-300 hover:bg-gray-800 hover:-translate-y-1 hover:shadow-2xl ${link.borderColor} ${link.shadowColor}`}
                        >
                            <div className={`mb-5 text-gray-400 transition-colors duration-300 drop-shadow-md ${link.hoverColor}`}>
                                {link.icon}
                            </div>
                            <h3 className="text-lg font-medium text-gray-200 text-center transition-colors duration-300 group-hover:text-white">
                                {link.title}
                            </h3>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};
