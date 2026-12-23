import { localize as t, english, rememberLanguage } from '../lib/locale';
const navItems = [
    [t('Projets', 'Work'), '#work'],
    [t('Méthode', 'Process'), '#process'],
    [t('Outils', 'Products'), '#products'],
    ['XR', '#xr'],
    [t('À propos', 'About'), '#about'],
];

export function Navbar() {
    return (
        <header className="site-header">
            <a className="site-wordmark" href="#top" aria-label={t('Jenial, retour en haut', 'Jenial, back to top')}>
                JENIAL
            </a>
            <nav className="site-nav" aria-label={t('Navigation du portfolio', 'Portfolio navigation')}>
                {navItems.map(([label, href]) => (
                    <a key={href} href={href}>{label}</a>
                ))}
            </nav>
            <div className="site-actions">
                <nav aria-label={t('Langue', 'Language')}>
                    <a href="/" hrefLang="fr" lang="fr" aria-current={!english ? 'page' : undefined} onClick={() => rememberLanguage('fr')}>FR</a>
                    <span aria-hidden="true"> / </span>
                    <a href="/en" hrefLang="en" lang="en" aria-current={english ? 'page' : undefined} onClick={() => rememberLanguage('en')}>EN</a>
                </nav>
                <a className="site-contact" href="mailto:charles@jenial.app">Contact</a>
            </div>
        </header>
    );
}
