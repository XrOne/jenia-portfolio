// Both language links load a full document with its own search metadata.
export const english = /^\/en\/?$/.test(window.location.pathname);
export const localize = (fr: string, en: string) => english ? en : fr;

export function rememberLanguage(language: 'fr' | 'en') {
    try {
        localStorage.setItem('portfolio-language', language);
    } catch {
        // Explicit links still work when storage is disabled.
    }
}

if (window.location.pathname === '/') {
    try {
        if (localStorage.getItem('portfolio-language') === 'en') {
            window.location.replace('/en' + window.location.search + window.location.hash);
        }
    } catch {
        // French is the default.
    }
}
