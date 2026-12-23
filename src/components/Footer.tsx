import { localize as t } from '../lib/locale';
import { ArrowUpRight, Download } from 'lucide-react';
import type { SiteSettings } from '../lib/types';

interface FooterProps {
    settings?: SiteSettings | null;
}

export function Footer({ settings }: FooterProps) {
    return (
        <footer className="portfolio-footer" id="contact">
            <div className="page-frame footer-grid">
                <div>
                    <p className="section-index">{t('Missions freelance et postes à distance depuis la France', 'Open to full-time remote roles and contract work')}</p>
                    <h2>{t('Parlons de votre prochain film.', 'Let’s build the next production system.')}</h2>
                </div>
                <div className="footer-links">
                    <a href={`mailto:${settings?.email || 'charles@jenial.app'}`}>
                        Email <ArrowUpRight size={16} />
                    </a>
                    <a href={settings?.linkedin_url || 'https://www.linkedin.com/in/charleshenrimarrauddesgrottes/'} target="_blank" rel="noreferrer">
                        LinkedIn <ArrowUpRight size={16} />
                    </a>
                    <a href="https://github.com/XrOne" target="_blank" rel="noreferrer">
                        GitHub <ArrowUpRight size={16} />
                    </a>
                    <a href="/downloads/Charles-Henri_Marraud_des_Grottes_CV.pdf" download>
                        {t('CV', 'Résumé')} <Download size={16} />
                    </a>
                </div>
            </div>
            <div className="page-frame footer-meta">
                <span>JENIAL · Charles-Henri Marraud des Grottes</span>
                <span>{t('Paris / À distance / International', 'Paris / Remote / International')}</span>
            </div>
        </footer>
    );
}
