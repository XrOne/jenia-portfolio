const configuredBaseUrl = (import.meta.env.VITE_MEDIA_BASE_URL as string | undefined)?.trim();
const mediaBaseUrl = configuredBaseUrl?.replace(/\/$/, '');

export function mediaUrl(path: string) {
    const cleanPath = path.replace(/^\//, '');
    return mediaBaseUrl ? `${mediaBaseUrl}/${cleanPath}` : `/${cleanPath}`;
}
