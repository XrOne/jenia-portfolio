export type Language = 'fr' | 'en';

export const translations = {
    fr: {
        nav: {
            about: "À PROPOS",
            lab: "LE LAB",
        },
        hero: {
            subtitle: "Gen IA Lab",
            explore: "Explorer le Lab",
        },
        sections: {
            experiences: "Nos Événements", // Renaming "Expériences" to "Événements" as requested
            about: "À propos",
            whyUs: "Pourquoi Studio JenIAL ?",
            noExperiences: "Aucun événement disponible pour le moment.",
        },
        experience: {
            viewVideo: "Voir la vidéo",
            viewProject: "Voir le projet",
            loading: "Chargement...",
            notFound: "Événement non trouvé",
            back: "Retour",
            technicalStack: "Stack Technique",
            duration: "Durée",
            difficulty: "Difficulté",
            makingOf: "Making-of",
        },
        whyUs: {
            defaultSubtitle: "L'IA sans la boîte noire.",
            transparencyTitle: "Transparence Totale",
            transparencyText: "Nous livrons des pipelines, pas de la magie noire.",
            hybridTitle: "Production Hybride",
            hybridText: "Le meilleur des deux mondes : vision artistique et code.",
            customTitle: "Sur-Mesure",
            customText: "Des workflows adaptés à votre charte.",
        },
        footer: {
            rights: "TOUS DROITS RÉSERVÉS.",
        }
    },
    en: {
        nav: {
            about: "ABOUT",
            lab: "THE LAB",
        },
        hero: {
            subtitle: "Gen AI Lab",
            explore: "Explore the Lab",
        },
        sections: {
            experiences: "Our Events",
            about: "About",
            whyUs: "Why Studio JenIAL?",
            noExperiences: "No events available at the moment.",
        },
        experience: {
            viewVideo: "Watch Video",
            viewProject: "View Project",
            loading: "Loading...",
            notFound: "Event not found",
            back: "Back",
            technicalStack: "Technical Stack",
            duration: "Duration",
            difficulty: "Difficulty",
            makingOf: "Making-of",
        },
        whyUs: {
            defaultSubtitle: "AI without the black box.",
            transparencyTitle: "Total Transparency",
            transparencyText: "We deliver pipelines, not black magic.",
            hybridTitle: "Hybrid Production",
            hybridText: "The best of both worlds: artistic vision and code.",
            customTitle: "Bespoke",
            customText: "Workflows tailored to your brand.",
        },
        footer: {
            rights: "ALL RIGHTS RESERVED.",
        }
    }
};

export type TranslationKey = typeof translations.en;
