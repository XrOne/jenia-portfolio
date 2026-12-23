import { localize as t } from '../lib/locale';
import { useCallback, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Footer } from '../components/Footer';
import { ImageLightbox, LightboxTrigger, type LightboxImage } from '../components/ImageLightbox';
import { mediaUrl } from '../lib/media';

const work = [
    {
        index: '01',
        title: 'Déclics',
        label: t('Direction IA générative et R&D', 'Generative AI direction & workflow R&D'),
        description: t('Pour la saison 2 de la série diffusée sur ARTE, j’ai conçu de zéro une chaîne de production fidèle à l’esthétique du théâtre d’ombres.', 'A production system developed from scratch for Season 2 of the ARTE series, built around a demanding shadow-theater visual language.'),
        meta: [t('R&D IA', 'AI R&D'), t('Production 2025', '2025 production'), t('Livraison TV', 'Broadcast delivery')],
        image: 'portfolio/declics-night.jpg',
        alt: t('Scène de nuit dans Déclics avec des rouleaux compresseurs en silhouette', 'Night exterior from Déclics showing silhouetted road rollers'),
        href: 'https://www.arte.tv/fr/videos/RC-021902/declics/',
    },
    {
        index: '02',
        title: 'Jenial',
        label: t('Studio de réalisation IA · en développement', 'AI filmmaking studio · in development'),
        description: t('Un espace de travail pour analyser le brief, créer les images clés, prolonger un plan, le corriger et le monter.', 'An operator-facing environment for brief interpretation, keyframes, video continuation, targeted retakes and editing.'),
        meta: [t('Conception produit', 'Product design'), t('Architecture de production', 'Workflow architecture'), t('Outils de création', 'Creative tooling')],
        image: 'portfolio/jenial-studio.jpg',
        alt: t('Espace de génération et de prolongement de plans dans Jenial Studio', 'Jenial Studio generation and video continuation workspace'),
        href: 'https://jenial.app',
    },
    {
        index: '03',
        title: t('XR / Immersion', 'XR / Immersive'),
        label: t('Réalisation en réalité virtuelle et expériences en temps réel', 'VR filmmaking & real-time experiences'),
        description: t('Films institutionnels à 360°, dispositifs de captation sur mesure, expériences collectives en casque et création de MIZIK, un concept de divertissement multijoueur.', 'Institutional 360° films, bespoke capture rigs, shared-headset experiences and the MIZIK multiplayer entertainment concept.'),
        meta: [t('Cofondateur de XR-One', 'Co-founder XR-One'), 'INRA / MIZIK', '360° / Unity'],
        image: 'portfolio/inra-drone-rig.png',
        alt: t('Drone et dispositif de captation panoramique sur mesure pour un film immersif de l’INRA', 'Custom drone and panoramic capture rig used for an INRA immersive film'),
    },
];

const pipeline = [
    t('Extraction des vignettes du storyboard PDF', 'Storyboard PDF extraction'),
    t('Indexation et classement des plans', 'Shot tagging and classification'),
    t('Modèles de prompts et sélection des LoRA', 'Prompt templates and LoRA routing'),
    t('Reprise du cadrage avec ControlNet', 'ControlNet composition recovery'),
    t('Génération par lots avec Python et sélection des images', 'Python batch generation and selection'),
    t('Retouches, agrandissement, étalonnage et livraison', 'Retakes, upscaling, color grading, and delivery'),
];

const gallerySources = [
    ...work.map((project) => ({ path: project.image, alt: project.alt, caption: project.title })),
    { path: 'portfolio/declics-storyboard-family.jpg', alt: t('Storyboard en noir et blanc montrant une famille à table', 'Black and white storyboard reference showing a family at a table'), caption: t('Déclics / Storyboard d’origine', 'Déclics / Storyboard source') },
    { path: 'portfolio/declics-family-final.jpg', alt: t('Image finale de Déclics reprenant la composition du storyboard', 'Completed Déclics frame preserving the storyboard composition'), caption: t('Déclics / Image finale', 'Déclics / Final art-direction pass') },
    { path: 'portfolio/declics-controlnet.jpg', alt: t('Détail du dispositif ControlNet dans ComfyUI pour Déclics', 'Readable ComfyUI ControlNet workflow crop used for Déclics'), caption: t('Déclics / Cadrage avec ControlNet', 'Déclics / Composition ControlNet workflow') },
    { path: 'portfolio/declics-comfyui-full.png', alt: t('Graphe de production ComfyUI de Déclics en haute définition', 'Complete high-resolution ComfyUI production workflow developed for Déclics'), caption: t('Déclics / Graphe complet de production dans ComfyUI', 'Déclics / Full ComfyUI production graph') },
    { path: 'portfolio/jenial-editing.png', alt: t('Interface de montage assisté par IA dans Jenial Studio', 'Jenial Studio AI-assisted editing interface'), caption: t('Jenial / Table de montage', 'Jenial / Editing workspace') },
    { path: 'portfolio/cinemia-suite.jpg', alt: t('Découpage et suivi des raccords dans Cinémia', 'Cinémia shot breakdown and continuity workspace'), caption: t('Cinémia / Préproduction', 'Cinémia / Pre-production workspace') },
    { path: 'portfolio/mizik-xr.jpg', alt: t('Scène musicale XR de MIZIK sous Unity', 'MIZIK Unity music XR stage'), caption: t('MIZIK / Scène musicale XR sous Unity', 'MIZIK / Unity music XR stage') },
    { path: 'portfolio/inra-vr.jpg', alt: t('Tournage en réalité virtuelle pour l’INRA', 'INRA institutional VR production shoot'), caption: t('INRA / Tournage institutionnel en réalité virtuelle', 'INRA / Institutional VR shoot') },
    { path: 'portfolio/showreel-360.jpg', alt: t('Image équirectangulaire tirée d’un film à 360°', 'Equirectangular source from a 360 degree film'), caption: t('Film à 360° / Source équirectangulaire', '360° film / Equirectangular source') },
];

const galleryImages: LightboxImage[] = gallerySources.map(({ path, alt, caption }) => ({
    src: mediaUrl(path),
    alt,
    caption,
}));

const galleryIndexByPath = new Map(gallerySources.map((image, index) => [image.path, index]));

export function Home() {
    const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
    const closeLightbox = useCallback(() => setActiveImageIndex(null), []);
    const navigateLightbox = useCallback((index: number) => setActiveImageIndex(index), []);
    const openImage = (path: string) => {
        const index = galleryIndexByPath.get(path);
        if (index !== undefined) setActiveImageIndex(index);
    };

    return (
        <div className="portfolio-shell">
            <Navbar />
            <main>
                <Hero />

                <section className="work-section" id="work">
                    <div className="page-frame">
                        <header className="section-heading">
                            <div>
                                <p className="section-index">{t('01 / Projets choisis', '01 / Selected work')}</p>
                                <h2>{t('Films, outils et méthodes de production.', 'Images, products and production systems.')}</h2>
                            </div>
                        </header>

                        <div className="work-list">
                            {work.map((project) => (
                                <article className="work-row" key={project.index}>
                                    <figure className="work-media">
                                        <LightboxTrigger src={mediaUrl(project.image)} alt={project.alt} onOpen={() => openImage(project.image)} />
                                    </figure>
                                    <div className="work-copy">
                                        <span className="work-index">{project.index}</span>
                                        <p className="work-label">{project.label}</p>
                                        <h3>{project.title}</h3>
                                        <p className="work-description">{project.description}</p>
                                        <ul className="work-meta" aria-label={t(`Détails du projet ${project.title}`, `${project.title} project details`)}>
                                            {project.meta.map((item) => <li key={item}>{item}</li>)}
                                        </ul>
                                        {project.href && (
                                            <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                                                {t('Voir le projet', 'Open project')} <ArrowUpRight size={16} />
                                            </a>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="process-section" id="process">
                    <div className="page-frame">
                        <header className="section-heading process-heading">
                            <div>
                                <p className="section-index">{t('02 / Dans les coulisses de Déclics', '02 / Déclics production system')}</p>
                                <h2>{t('Comment j’ai construit la chaîne de production IA de Déclics.', 'How I built the AI production pipeline for Déclics.')}</h2>
                            </div>
                            <p>{t('Pour Déclics, série diffusée sur ARTE, j’ai conçu et piloté toute la R&D IA pendant plus de six mois et réalisé 70 % des plans générés par IA. Après mes premiers essais sur Kling en mars 2025, j’ai combiné ComfyUI, des scripts Python et des LoRA sur mesure pour retrouver le même théâtre d’ombres d’un plan à l’autre.', 'For Déclics on ARTE, I designed and led the entire AI R&D effort for over six months and created 70% of the AI-generated shots. I started with Kling tests in March 2025, then used ComfyUI, Python batch automation and custom LoRAs to preserve the show’s shadow-theater look across shots.')}</p>
                        </header>

                        <div className="comparison">
                            <figure>
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/declics-storyboard-family.jpg')}
                                    alt={t('Storyboard en noir et blanc montrant une famille à table', 'Black and white storyboard reference showing a family at a table')}
                                    onOpen={() => openImage('portfolio/declics-storyboard-family.jpg')}
                                />
                                <figcaption>{t('01 / Storyboard d’origine', '01 / Storyboard source')}</figcaption>
                            </figure>
                            <figure>
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/declics-family-final.jpg')}
                                    alt={t('Image finale de Déclics reprenant la composition du storyboard', 'Completed Déclics frame preserving the storyboard composition')}
                                    onOpen={() => openImage('portfolio/declics-family-final.jpg')}
                                />
                                <figcaption>{t('02 / Image finale', '02 / Final art-direction pass')}</figcaption>
                            </figure>
                        </div>

                        <ol className="pipeline-rail">
                            {pipeline.map((step, index) => (
                                <li key={step}>
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                    {step}
                                </li>
                            ))}
                        </ol>

                        <figure className="workflow-figure">
                            <LightboxTrigger
                                src={mediaUrl('portfolio/declics-controlnet.jpg')}
                                alt={t('Détail du dispositif ControlNet dans ComfyUI pour Déclics', 'Readable ComfyUI ControlNet workflow crop used for Déclics')}
                                onOpen={() => openImage('portfolio/declics-controlnet.jpg')}
                            />
                            <figcaption>
                                <strong>{t('Maîtriser le cadrage.', 'Composition control.')}</strong>
                                {t('Grâce aux contours Canny et aux cartes de profondeur, j’ai repris le cadrage du storyboard en noir et blanc sans éclaircir les silhouettes.', 'Canny and depth paths helped recover framing from monochrome storyboard references without lighting the black silhouettes.')}
                            </figcaption>
                        </figure>

                        <figure className="workflow-full-figure">
                            <LightboxTrigger
                                src={mediaUrl('portfolio/declics-comfyui-full.png')}
                                alt={t('Graphe de production ComfyUI de Déclics en haute définition', 'Complete high-resolution ComfyUI production workflow developed for Déclics')}
                                onOpen={() => openImage('portfolio/declics-comfyui-full.png')}
                            />
                            <figcaption>
                                <strong>{t('La chaîne de production complète.', 'Full production graph.')}</strong>
                                {t('Le même graphe orchestre les prompts et les LoRA, le guidage ControlNet, l’échantillonnage, la recomposition des images et la sortie par lots.', 'Prompt and LoRA routing, ControlNet conditioning, sampling, image recomposition and batch output in one operational workflow.')}
                            </figcaption>
                        </figure>
                    </div>
                </section>

                <section className="products-section" id="products">
                    <div className="page-frame">
                        <header className="section-heading section-heading-dark">
                            <div>
                                <p className="section-index">{t('03 / Outils', '03 / Products')}</p>
                                <h2>{t('Des outils conçus en production.', 'Tools designed around actual production decisions.')}</h2>
                            </div>
                            <p>{t('Jenial et Cinémia couvrent ensemble les étapes du film, du découpage du scénario au montage, en passant par la génération et le prolongement des plans.', 'Jenial and Cinémia form one filmmaking suite, from screenplay structure to image generation, continuation and edit.')}</p>
                        </header>

                        <article className="product-story">
                            <div className="product-copy">
                                <p>{t('Jenial / Génération et prolongement de plans', 'Jenial / Generation & continuation')}</p>
                                <h3>{t('Créer, comparer et reprendre un plan en gardant ses références.', 'Build, compare and retake a shot without losing its production context.')}</h3>
                                <a className="text-link text-link-light" href="https://jenial.app" target="_blank" rel="noreferrer">
                                    {t('Découvrir Jenial', 'Visit Jenial')} <ArrowUpRight size={16} />
                                </a>
                            </div>
                            <LightboxTrigger
                                src={mediaUrl('portfolio/jenial-editing.png')}
                                alt={t('Interface de montage assisté par IA dans Jenial Studio', 'Jenial Studio AI-assisted editing interface')}
                                onOpen={() => openImage('portfolio/jenial-editing.png')}
                            />
                        </article>

                        <article className="product-story product-story-reverse">
                            <div className="product-copy">
                                <p>{t('Cinémia / Préproduction · en développement', 'Cinémia / Pre-production · in development')}</p>
                                <h3>{t('Découper le scénario en scènes et en plans, préparer les références et les prompts, suivre les raccords.', 'Turn screenplay structure into scenes, shots, references, continuity and operational prompts.')}</h3>
                                <a className="text-link text-link-light" href="https://jenial.app/cinemia" target="_blank" rel="noreferrer">
                                    {t('Découvrir Cinémia', 'View Cinémia')} <ArrowUpRight size={16} />
                                </a>
                            </div>
                            <LightboxTrigger
                                src={mediaUrl('portfolio/cinemia-suite.jpg')}
                                alt={t('Découpage et suivi des raccords dans Cinémia', 'Cinémia shot breakdown and continuity workspace')}
                                onOpen={() => openImage('portfolio/cinemia-suite.jpg')}
                            />
                        </article>
                    </div>
                </section>

                <section className="xr-section" id="xr">
                    <div className="page-frame">
                        <header className="section-heading">
                            <div>
                                <p className="section-index">{t('04 / XR et production immersive', '04 / XR and immersive production')}</p>
                                <h2>{t('Avant l’IA générative, le temps réel et le cinéma à 360°.', 'Before generative production, real-time and 360° work.')}</h2>
                            </div>
                            <p>{t('Spectacles interactifs, films institutionnels en réalité virtuelle, mise en scène dans l’espace et expériences collectives en casque.', 'Interactive entertainment, institutional VR films, spatial staging and shared-headset experiences.')}</p>
                        </header>
                        <div className="xr-mosaic">
                            <figure className="xr-wide">
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/mizik-xr.jpg')}
                                    alt={t('Scène musicale XR de MIZIK sous Unity', 'MIZIK Unity music XR stage')}
                                    onOpen={() => openImage('portfolio/mizik-xr.jpg')}
                                />
                                <figcaption>{t('MIZIK / Scène musicale XR sous Unity et avatars en direct', 'MIZIK / Unity music XR and live avatar performance')}</figcaption>
                            </figure>
                            <figure>
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/inra-vr.jpg')}
                                    alt={t('Tournage en réalité virtuelle pour l’INRA', 'INRA institutional VR production shoot')}
                                    onOpen={() => openImage('portfolio/inra-vr.jpg')}
                                />
                                <figcaption>{t('INRA / Tournage institutionnel en réalité virtuelle', 'INRA / Institutional VR shoot')}</figcaption>
                            </figure>
                            <figure>
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/showreel-360.jpg')}
                                    alt={t('Image équirectangulaire tirée d’un film à 360°', 'Equirectangular source from a 360 degree film')}
                                    onOpen={() => openImage('portfolio/showreel-360.jpg')}
                                />
                                <figcaption>{t('Film à 360° / Source équirectangulaire', '360° film / Equirectangular source')}</figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                <section className="about-section" id="about">
                    <div className="page-frame about-grid">
                        <div>
                            <p className="section-index">{t('05 / À propos', '05 / Practice')}</p>
                            <h2>{t('De la réalisation à la livraison.', 'Direction, systems, delivery.')}</h2>
                        </div>
                        <div className="about-copy">
                            <p className="about-lead">
                                {t('Je réalise les plans, je construis les outils et je suis chaque image jusqu’à la livraison. Avec Jenial et Cinémia, je transforme les difficultés rencontrées en production en outils pour les cinéastes.', 'I direct the work, build the tools, and stay with the shots through delivery. At Jenial and Cinémia, I turn real production problems into tools for filmmakers.')}
                            </p>
                            <div className="practice-list">
                                <p><span>{t('Conférences', 'Public speaking')}</span>{t('Au SATIS et au SATIS+, j’ai présenté mes méthodes de production et de postproduction audiovisuelle avec l’IA.', 'SATIS and SATIS+ talks on AI workflows for audiovisual production and post-production.')}</p>
                                <p><span>{t('Formation', 'Training')}</span>{t('En 2025 et 2026, j’ai animé des ateliers pratiques sur l’IA avec We Are et le MédiaClub, notamment pour des équipes d’Éléphant et de France Télévisions.', 'In 2025 and 2026, I led hands-on AI workshops through We Are and MédiaClub, including teams from Éléphant and France Télévisions.')}</p>
                                <p><span>{t('Développement', 'Development')}</span>{t('Je développe Jenial, Cinémia et Studio XR. Je partage aussi mes expérimentations sur GitHub.', 'Jenial, Cinémia, Studio XR and public experiments available on GitHub.')}</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            {activeImageIndex !== null && (
                <ImageLightbox
                    key={activeImageIndex}
                    images={galleryImages}
                    activeIndex={activeImageIndex}
                    onClose={closeLightbox}
                    onNavigate={navigateLightbox}
                />
            )}
        </div>
    );
}
