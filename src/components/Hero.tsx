import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, Volume2, VolumeX, X } from 'lucide-react';
import { mediaUrl } from '../lib/media';

const heroFilm = mediaUrl('portfolio/hero-film-web.mp4');
const heroPoster = mediaUrl('portfolio/hero-poster.png');

export function Hero() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const expandedVideoRef = useRef<HTMLVideoElement>(null);
    const resumeTimeRef = useRef(0);
    const [muted, setMuted] = useState(true);
    const [expanded, setExpanded] = useState(false);

    const openExpanded = useCallback(() => {
        const video = videoRef.current;
        if (video) {
            resumeTimeRef.current = video.currentTime;
            video.pause();
        }
        setExpanded(true);
    }, []);

    const closeExpanded = useCallback(() => {
        const expandedVideo = expandedVideoRef.current;
        if (expandedVideo) resumeTimeRef.current = expandedVideo.currentTime;

        setExpanded(false);

        const video = videoRef.current;
        if (video) {
            video.currentTime = resumeTimeRef.current;
            void video.play().catch(() => undefined);
        }
    }, []);

    const toggleSound = async () => {
        const nextMuted = !muted;
        const activeVideo = expanded ? expandedVideoRef.current : videoRef.current;

        if (videoRef.current) videoRef.current.muted = nextMuted;
        if (expandedVideoRef.current) expandedVideoRef.current.muted = nextMuted;
        setMuted(nextMuted);

        if (!nextMuted && activeVideo?.paused) {
            await activeVideo.play();
        }
    };

    useEffect(() => {
        if (!expanded) return;

        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') closeExpanded();
        };

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [closeExpanded, expanded]);

    return (
        <>
            <section className="hero" id="top" aria-label="Portfolio introduction">
                <button
                    type="button"
                    className="hero-film-trigger"
                    onClick={openExpanded}
                    aria-label="Watch hero film full screen"
                    aria-haspopup="dialog"
                    title="View film full screen"
                >
                    <video
                        ref={videoRef}
                        className="hero-video"
                        src={heroFilm}
                        poster={heroPoster}
                        autoPlay
                        loop
                        muted={muted}
                        playsInline
                        preload="auto"
                        aria-label="Thirty-second cinematic hero film"
                    />
                </button>
                <div className="hero-shade" aria-hidden="true" />
                <div className="hero-content page-frame">
                    <p className="hero-kicker">AI Filmmaker &amp; Creative Technologist</p>
                    <h1>Charles-Henri<br />Marraud des Grottes</h1>
                    <p className="hero-summary">
                        I direct AI-assisted shots and build the workflows that get them to the screen.
                    </p>
                    <div className="hero-links">
                        <a href="#process">See the Déclics case study</a>
                        <a href="/downloads/Charles-Henri_Marraud_des_Grottes_CV.pdf" download>Download résumé</a>
                        <a href="/downloads/Charles-Henri_Marraud_des_Grottes_Portfolio.pdf" download>
                            Download portfolio
                        </a>
                    </div>
                </div>
                <div className="hero-status">
                    <span>Hero film · 00:30 · loop</span>
                    <button
                        type="button"
                        className="hero-icon-control"
                        onClick={openExpanded}
                        aria-label="Watch hero film full screen"
                        title="View film full screen"
                    >
                        <Maximize2 size={19} />
                    </button>
                    <button
                        type="button"
                        className="hero-icon-control"
                        onClick={toggleSound}
                        aria-label={muted ? 'Enable hero film sound' : 'Mute hero film sound'}
                        title={muted ? 'Enable sound' : 'Mute sound'}
                    >
                        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </button>
                </div>
            </section>

            {expanded && createPortal(
                <div className="hero-film-viewer" role="dialog" aria-modal="true" aria-label="Hero film full screen">
                    <video
                        ref={expandedVideoRef}
                        className="hero-film-viewer-video"
                        src={heroFilm}
                        poster={heroPoster}
                        autoPlay
                        loop
                        muted={muted}
                        playsInline
                        preload="auto"
                        onLoadedMetadata={(event) => {
                            event.currentTarget.currentTime = resumeTimeRef.current;
                            void event.currentTarget.play().catch(() => undefined);
                        }}
                    />
                    <div className="hero-film-viewer-controls">
                        <button
                            type="button"
                            onClick={toggleSound}
                            aria-label={muted ? 'Enable full-screen film sound' : 'Mute full-screen film sound'}
                            title={muted ? 'Enable sound' : 'Mute sound'}
                        >
                            {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
                        </button>
                        <button type="button" onClick={closeExpanded} aria-label="Close full-screen film" title="Close">
                            <X size={25} />
                        </button>
                    </div>
                </div>,
                document.body,
            )}
        </>
    );
}
