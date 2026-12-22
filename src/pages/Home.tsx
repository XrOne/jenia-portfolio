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
        label: 'Generative AI direction & workflow R&D',
        description: 'A production system developed from scratch for Season 2 of the ARTE series, built around a demanding shadow-theater visual language.',
        meta: ['13 × 26 min', '2025 production', 'Broadcast delivery'],
        image: 'portfolio/declics-night.jpg',
        alt: 'Night exterior from Déclics showing silhouetted road rollers',
        href: 'https://www.arte.tv/fr/videos/RC-021902/declics/',
    },
    {
        index: '02',
        title: 'Jenial',
        label: 'AI filmmaking studio · in development',
        description: 'An operator-facing environment for brief interpretation, keyframes, video continuation, targeted retakes and editing.',
        meta: ['Product design', 'Workflow architecture', 'Creative tooling'],
        image: 'portfolio/jenial-studio.jpg',
        alt: 'Jenial Studio generation and video continuation workspace',
        href: 'https://jenial.app',
    },
    {
        index: '03',
        title: 'XR / Immersive',
        label: 'VR filmmaking & real-time experiences',
        description: 'Institutional 360° films, bespoke capture rigs, shared-headset experiences and the MIZIK multiplayer entertainment concept.',
        meta: ['Co-founder XR-One', 'INRA / MIZIK', '360° / Unity'],
        image: 'portfolio/inra-drone-rig.png',
        alt: 'Custom drone and panoramic capture rig used for an INRA immersive film',
    },
];

const pipeline = [
    'Storyboard PDF extraction',
    'Shot tagging and classification',
    'Prompt templates and LoRA routing',
    'ControlNet composition recovery',
    'Python batch generation and selection',
    'Retakes, upscaling, color grading, and delivery',
];

const gallerySources = [
    ...work.map((project) => ({ path: project.image, alt: project.alt, caption: project.title })),
    { path: 'portfolio/declics-storyboard-family.jpg', alt: 'Black and white storyboard reference showing a family at a table', caption: 'Déclics / Storyboard source' },
    { path: 'portfolio/declics-family-final.jpg', alt: 'Completed Déclics frame preserving the storyboard composition', caption: 'Déclics / Final art-direction pass' },
    { path: 'portfolio/declics-controlnet.jpg', alt: 'Readable ComfyUI ControlNet workflow crop used for Déclics', caption: 'Déclics / Composition ControlNet workflow' },
    { path: 'portfolio/declics-comfyui-full.png', alt: 'Complete high-resolution ComfyUI production workflow developed for Déclics', caption: 'Déclics / Full ComfyUI production graph' },
    { path: 'portfolio/jenial-editing.png', alt: 'Jenial Studio AI-assisted editing interface', caption: 'Jenial / Editing workspace' },
    { path: 'portfolio/cinemia-suite.jpg', alt: 'Cinémia shot breakdown and continuity workspace', caption: 'Cinémia / Pre-production workspace' },
    { path: 'portfolio/mizik-xr.jpg', alt: 'MIZIK Unity music XR stage', caption: 'MIZIK / Unity music XR stage' },
    { path: 'portfolio/inra-vr.jpg', alt: 'INRA institutional VR production shoot', caption: 'INRA / Institutional VR shoot' },
    { path: 'portfolio/showreel-360.jpg', alt: 'Equirectangular source from a 360 degree film', caption: '360° film / Equirectangular source' },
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
                                <p className="section-index">01 / Selected work</p>
                                <h2>Images, products and production systems.</h2>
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
                                        <ul className="work-meta" aria-label={`${project.title} project details`}>
                                            {project.meta.map((item) => <li key={item}>{item}</li>)}
                                        </ul>
                                        {project.href && (
                                            <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                                                Open project <ArrowUpRight size={16} />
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
                                <p className="section-index">02 / Déclics production system</p>
                                <h2>How I built the AI production pipeline for Déclics.</h2>
                            </div>
                            <p>I led the AI work on Season 2 of Déclics (13 episodes), broadcast on ARTE. R&D started in March 2025 with Kling tests, then moved to ComfyUI, Python batch automation, and LoRAs trained on material from about 20 earlier episodes. I worked on nearly 300 shots, with roughly 40 iterations per shot, while preserving the show’s shadow-theater look.</p>
                        </header>

                        <div className="comparison">
                            <figure>
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/declics-storyboard-family.jpg')}
                                    alt="Black and white storyboard reference showing a family at a table"
                                    onOpen={() => openImage('portfolio/declics-storyboard-family.jpg')}
                                />
                                <figcaption>01 / Storyboard source</figcaption>
                            </figure>
                            <figure>
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/declics-family-final.jpg')}
                                    alt="Completed Déclics frame preserving the storyboard composition"
                                    onOpen={() => openImage('portfolio/declics-family-final.jpg')}
                                />
                                <figcaption>02 / Final art-direction pass</figcaption>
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
                                alt="Readable ComfyUI ControlNet workflow crop used for Déclics"
                                onOpen={() => openImage('portfolio/declics-controlnet.jpg')}
                            />
                            <figcaption>
                                <strong>Composition control.</strong>
                                Canny and depth paths helped recover framing from monochrome storyboard references without lighting the black silhouettes.
                            </figcaption>
                        </figure>

                        <figure className="workflow-full-figure">
                            <LightboxTrigger
                                src={mediaUrl('portfolio/declics-comfyui-full.png')}
                                alt="Complete high-resolution ComfyUI production workflow developed for Déclics"
                                onOpen={() => openImage('portfolio/declics-comfyui-full.png')}
                            />
                            <figcaption>
                                <strong>Full production graph.</strong>
                                Prompt and LoRA routing, ControlNet conditioning, sampling, image recomposition and batch output in one operational workflow.
                            </figcaption>
                        </figure>
                    </div>
                </section>

                <section className="products-section" id="products">
                    <div className="page-frame">
                        <header className="section-heading section-heading-dark">
                            <div>
                                <p className="section-index">03 / Products</p>
                                <h2>Tools designed around actual production decisions.</h2>
                            </div>
                            <p>Jenial and Cinémia form one filmmaking suite, from screenplay structure to image generation, continuation and edit.</p>
                        </header>

                        <article className="product-story">
                            <div className="product-copy">
                                <p>Jenial / Generation & continuation</p>
                                <h3>Build, compare and retake a shot without losing its production context.</h3>
                                <a className="text-link text-link-light" href="https://jenial.app" target="_blank" rel="noreferrer">
                                    Visit Jenial <ArrowUpRight size={16} />
                                </a>
                            </div>
                            <LightboxTrigger
                                src={mediaUrl('portfolio/jenial-editing.png')}
                                alt="Jenial Studio AI-assisted editing interface"
                                onOpen={() => openImage('portfolio/jenial-editing.png')}
                            />
                        </article>

                        <article className="product-story product-story-reverse">
                            <div className="product-copy">
                                <p>Cinémia / Pre-production · in development</p>
                                <h3>Turn screenplay structure into scenes, shots, references, continuity and operational prompts.</h3>
                                <a className="text-link text-link-light" href="https://jenial.app/cinemia" target="_blank" rel="noreferrer">
                                    View Cinémia <ArrowUpRight size={16} />
                                </a>
                            </div>
                            <LightboxTrigger
                                src={mediaUrl('portfolio/cinemia-suite.jpg')}
                                alt="Cinémia shot breakdown and continuity workspace"
                                onOpen={() => openImage('portfolio/cinemia-suite.jpg')}
                            />
                        </article>
                    </div>
                </section>

                <section className="xr-section" id="xr">
                    <div className="page-frame">
                        <header className="section-heading">
                            <div>
                                <p className="section-index">04 / XR and immersive production</p>
                                <h2>Before generative production, real-time and 360° work.</h2>
                            </div>
                            <p>Interactive entertainment, institutional VR films, spatial staging and shared-headset experiences.</p>
                        </header>
                        <div className="xr-mosaic">
                            <figure className="xr-wide">
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/mizik-xr.jpg')}
                                    alt="MIZIK Unity music XR stage"
                                    onOpen={() => openImage('portfolio/mizik-xr.jpg')}
                                />
                                <figcaption>MIZIK / Unity music XR and live avatar performance</figcaption>
                            </figure>
                            <figure>
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/inra-vr.jpg')}
                                    alt="INRA institutional VR production shoot"
                                    onOpen={() => openImage('portfolio/inra-vr.jpg')}
                                />
                                <figcaption>INRA / Institutional VR shoot</figcaption>
                            </figure>
                            <figure>
                                <LightboxTrigger
                                    src={mediaUrl('portfolio/showreel-360.jpg')}
                                    alt="Equirectangular source from a 360 degree film"
                                    onOpen={() => openImage('portfolio/showreel-360.jpg')}
                                />
                                <figcaption>360° film / Equirectangular source</figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                <section className="about-section" id="about">
                    <div className="page-frame about-grid">
                        <div>
                            <p className="section-index">05 / Practice</p>
                            <h2>Direction, systems, delivery.</h2>
                        </div>
                        <div className="about-copy">
                            <p className="about-lead">
                                I direct the work, build the tools, and stay with the shots through delivery. At Jenial and Cinémia, I turn real production problems into tools for filmmakers.
                            </p>
                            <div className="practice-list">
                                <p><span>Public speaking</span>SATIS and SATIS+ talks on AI workflows for audiovisual production and post-production.</p>
                                <p><span>Training</span>In 2025 and 2026, I led hands-on AI workshops through We Are and MédiaClub, including teams from Éléphant and France Télévisions.</p>
                                <p><span>Development</span>Jenial, Cinémia, Studio XR and public experiments available on GitHub.</p>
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
