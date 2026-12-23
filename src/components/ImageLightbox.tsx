import { localize as t } from '../lib/locale';
import {
    useEffect,
    useEffectEvent,
    useRef,
    useState,
    type PointerEvent as ReactPointerEvent,
    type WheelEvent as ReactWheelEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

export interface LightboxImage {
    src: string;
    alt: string;
    caption?: string;
}

interface LightboxTriggerProps {
    src: string;
    alt: string;
    onOpen: () => void;
    loading?: 'eager' | 'lazy';
}

interface ImageLightboxProps {
    images: LightboxImage[];
    activeIndex: number;
    onClose: () => void;
    onNavigate: (index: number) => void;
}

interface Position {
    x: number;
    y: number;
}

const MIN_SCALE = 1;
const DEFAULT_MAX_SCALE = 8;
const ABSOLUTE_MAX_SCALE = 32;

function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value));
}

export function LightboxTrigger({ src, alt, onOpen, loading = 'lazy' }: LightboxTriggerProps) {
    return (
        <button
            type="button"
            className="lightbox-trigger"
            onClick={onOpen}
            aria-label={t(`Agrandir l’image — ${alt}`, `Open ${alt} full screen`)}
            aria-haspopup="dialog"
            title={t('Agrandir l’image', 'Open image full screen')}
        >
            <img src={src} alt={alt} loading={loading} />
            <span className="lightbox-trigger-icon" aria-hidden="true">
                <Maximize2 size={18} />
            </span>
        </button>
    );
}

export function ImageLightbox({ images, activeIndex, onClose, onNavigate }: ImageLightboxProps) {
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const dragRef = useRef<{
        pointerId: number;
        startX: number;
        startY: number;
        origin: Position;
    } | null>(null);
    const [scale, setScale] = useState(MIN_SCALE);
    const [maxScale, setMaxScale] = useState(DEFAULT_MAX_SCALE);
    const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const activeImage = images[activeIndex];

    const constrainPosition = (nextScale: number, x: number, y: number): Position => {
        const stage = stageRef.current;
        const image = imageRef.current;

        if (!stage || !image || nextScale <= MIN_SCALE) return { x: 0, y: 0 };

        const maxX = Math.max(0, (image.offsetWidth * nextScale - stage.clientWidth) / 2);
        const maxY = Math.max(0, (image.offsetHeight * nextScale - stage.clientHeight) / 2);

        return {
            x: clamp(x, -maxX, maxX),
            y: clamp(y, -maxY, maxY),
        };
    };

    const resetZoom = () => {
        setScale(MIN_SCALE);
        setPosition({ x: 0, y: 0 });
    };

    const applyZoom = (requestedScale: number, anchor: Position = { x: 0, y: 0 }) => {
        const nextScale = clamp(requestedScale, MIN_SCALE, maxScale);
        if (nextScale === scale) return;

        const ratio = nextScale / scale;
        const anchoredX = anchor.x + (position.x - anchor.x) * ratio;
        const anchoredY = anchor.y + (position.y - anchor.y) * ratio;

        setScale(nextScale);
        setPosition(constrainPosition(nextScale, anchoredX, anchoredY));
    };

    const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
        event.preventDefault();
        const stage = stageRef.current;
        if (!stage) return;

        const bounds = stage.getBoundingClientRect();
        const anchor = {
            x: event.clientX - bounds.left - bounds.width / 2,
            y: event.clientY - bounds.top - bounds.height / 2,
        };
        applyZoom(scale * (event.deltaY < 0 ? 1.25 : 0.8), anchor);
    };

    const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (scale <= MIN_SCALE) return;

        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            origin: position,
        };
        setIsDragging(true);
    };

    const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;

        setPosition(constrainPosition(
            scale,
            drag.origin.x + event.clientX - drag.startX,
            drag.origin.y + event.clientY - drag.startY,
        ));
    };

    const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (dragRef.current?.pointerId !== event.pointerId) return;

        dragRef.current = null;
        setIsDragging(false);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    };

    const handleImageLoad = () => {
        const image = imageRef.current;
        if (!image || !image.offsetWidth || !image.offsetHeight) return;

        const nativeScale = Math.max(
            image.naturalWidth / image.offsetWidth,
            image.naturalHeight / image.offsetHeight,
        );
        setMaxScale(clamp(nativeScale, DEFAULT_MAX_SCALE, ABSOLUTE_MAX_SCALE));
    };

    const handleZoomKey = useEffectEvent((action: 'in' | 'out' | 'reset') => {
        if (action === 'in') applyZoom(scale * 1.5);
        if (action === 'out') applyZoom(scale / 1.5);
        if (action === 'reset') resetZoom();
    });

    useEffect(() => {
        const previousActiveElement = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            previousActiveElement?.focus();
        };
    }, [onClose]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
            if (event.key === 'ArrowLeft') onNavigate((activeIndex - 1 + images.length) % images.length);
            if (event.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length);
            if (event.key === '+' || event.key === '=') {
                event.preventDefault();
                handleZoomKey('in');
            }
            if (event.key === '-') {
                event.preventDefault();
                handleZoomKey('out');
            }
            if (event.key === '0') {
                event.preventDefault();
                handleZoomKey('reset');
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeIndex, images.length, onClose, onNavigate]);

    if (!activeImage) return null;

    const scalePercent = Math.round(scale * 100);

    return createPortal(
        <div
            className="image-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={t('Visionneuse plein écran', 'Full-screen image viewer')}
            onPointerDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="image-lightbox-toolbar">
                <div className="image-lightbox-zoom-controls" aria-label={t('Commandes de zoom', 'Image zoom controls')}>
                    <button
                        type="button"
                        onClick={() => applyZoom(scale / 1.5)}
                        disabled={scale <= MIN_SCALE}
                        aria-label={t('Zoom arrière', 'Zoom out')}
                        title={t('Zoom arrière', 'Zoom out')}
                    >
                        <ZoomOut size={20} />
                    </button>
                    <span className="image-lightbox-scale" aria-live="polite">{scalePercent}%</span>
                    <button
                        type="button"
                        onClick={() => applyZoom(scale * 1.5)}
                        disabled={scale >= maxScale}
                        aria-label={t('Zoom avant', 'Zoom in')}
                        title={t('Zoom avant', 'Zoom in')}
                    >
                        <ZoomIn size={20} />
                    </button>
                    <button
                        type="button"
                        onClick={resetZoom}
                        disabled={scale <= MIN_SCALE}
                        aria-label={t('Réinitialiser le zoom', 'Reset zoom')}
                        title={t('Réinitialiser le zoom', 'Reset zoom')}
                    >
                        <RotateCcw size={19} />
                    </button>
                </div>
                <div className="image-lightbox-meta">
                    <span>{String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
                    <button ref={closeButtonRef} type="button" onClick={onClose} aria-label={t('Fermer l’image', 'Close full-screen image')} title={t('Fermer', 'Close')}>
                        <X size={24} />
                    </button>
                </div>
            </div>

            {images.length > 1 && (
                <button
                    type="button"
                    className="image-lightbox-nav image-lightbox-nav-prev"
                    onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
                    aria-label={t('Image précédente', 'Previous image')}
                    title={t('Image précédente', 'Previous image')}
                >
                    <ChevronLeft size={30} />
                </button>
            )}

            <figure className="image-lightbox-figure">
                <div
                    ref={stageRef}
                    className={`image-lightbox-stage${scale > MIN_SCALE ? ' is-zoomed' : ''}${isDragging ? ' is-dragging' : ''}`}
                    onWheel={handleWheel}
                    onDoubleClick={(event) => {
                        if (scale > MIN_SCALE) {
                            resetZoom();
                            return;
                        }

                        const bounds = event.currentTarget.getBoundingClientRect();
                        applyZoom(Math.min(2.5, maxScale), {
                            x: event.clientX - bounds.left - bounds.width / 2,
                            y: event.clientY - bounds.top - bounds.height / 2,
                        });
                    }}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerEnd}
                    onPointerCancel={handlePointerEnd}
                >
                    <img
                        ref={imageRef}
                        src={activeImage.src}
                        alt={activeImage.alt}
                        draggable="false"
                        onLoad={handleImageLoad}
                        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})` }}
                    />
                </div>
                {activeImage.caption && <figcaption>{activeImage.caption}</figcaption>}
            </figure>

            {images.length > 1 && (
                <button
                    type="button"
                    className="image-lightbox-nav image-lightbox-nav-next"
                    onClick={() => onNavigate((activeIndex + 1) % images.length)}
                    aria-label={t('Image suivante', 'Next image')}
                    title={t('Image suivante', 'Next image')}
                >
                    <ChevronRight size={30} />
                </button>
            )}
        </div>,
        document.body,
    );
}
