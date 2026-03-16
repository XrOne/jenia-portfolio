import React from 'react';
import { Link } from 'react-router-dom';

export const BlogFooter: React.FC = () => (
  <footer className="bg-gray-900 text-gray-400 py-12 px-4 mt-20">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <Link to="/" className="font-black text-xl text-white tracking-tighter mb-3 block">
            JENIAL<span className="text-cyan-500">.</span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed">
            Le blog de référence sur la production cinématographique assistée par IA.
            Expériences, workflows et analyses par des praticiens.
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Catégories</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/ia-cinema" className="hover:text-white transition-colors">IA &amp; Cinéma</Link></li>
            <li><Link to="/workflows" className="hover:text-white transition-colors">Workflows</Link></li>
            <li><Link to="/case-studies" className="hover:text-white transition-colors">Études de cas</Link></li>
            <li><Link to="/tools" className="hover:text-white transition-colors">Outils</Link></li>
            <li><Link to="/opinions" className="hover:text-white transition-colors">Opinions</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Site</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">À propos</Link></li>
            <li><Link to="/author/charly" className="hover:text-white transition-colors">Auteur : Charly</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link to="/editorial-policy" className="hover:text-white transition-colors">Politique éditoriale</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Confidentialité</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">CGU</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs">
        <p>© 2025 JENIAL Studio. Tous droits réservés.</p>
        <p className="text-gray-500">
          Blog sur la production cinématographique par IA générative
        </p>
      </div>
    </div>
  </footer>
);
