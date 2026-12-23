import React from 'react';
import { Mail, Linkedin, MessageSquare } from 'lucide-react';
import { BlogNavbar } from '../components/blog/BlogNavbar';
import { BlogFooter } from '../components/blog/BlogFooter';
import { useDocumentHead } from '../hooks/useDocumentHead';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Charles-Henri Marraud des Grottes',
  url: 'https://www.jenial.fr/contact',
};

export const Contact: React.FC = () => {
  useDocumentHead({
    title: 'Contact freelance — Charles-Henri Marraud des Grottes',
    description:
      'Contactez Charles-Henri Marraud des Grottes pour une mission freelance en réalisation IA, prévisualisation ou R&D audiovisuelle, à distance depuis la France.',
    canonicalUrl: 'https://www.jenial.fr/contact',
    schema,
  });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      <main className="max-w-3xl mx-auto px-4 py-16">
        <p className="text-cyan-500 font-mono text-sm mb-2 uppercase tracking-widest">Contact</p>
        <h1 className="text-4xl font-black mb-4 text-gray-900">Parlons de votre projet</h1>
        <p className="text-gray-600 mb-12 text-lg">
          Pour une mission freelance à distance depuis la France, indiquez-moi le type de
          plans, le calendrier et les livrables attendus. Pour une production avec une équipe,
          <a className="underline" href="https://studio.jenial.fr/brief"> envoyez un brief au studio</a>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <a
            href="mailto:charles@jenial.app"
            className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-cyan-300 hover:bg-cyan-50 transition-colors text-center group"
          >
            <Mail size={24} className="text-gray-400 group-hover:text-cyan-600 transition-colors" />
            <div>
              <p className="font-semibold text-gray-900 mb-1">Email</p>
              <p className="text-xs text-gray-500">charles@jenial.app</p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/charleshenrimarrauddesgrottes/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-cyan-300 hover:bg-cyan-50 transition-colors text-center group"
          >
            <Linkedin size={24} className="text-gray-400 group-hover:text-cyan-600 transition-colors" />
            <div>
              <p className="font-semibold text-gray-900 mb-1">LinkedIn</p>
              <p className="text-xs text-gray-500">Charly Marraud<br />des Grottes</p>
            </div>
          </a>

          <div className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-xl border border-gray-200 text-center">
            <MessageSquare size={24} className="text-gray-400" />
            <div>
              <p className="font-semibold text-gray-900 mb-1">Réponse</p>
              <p className="text-xs text-gray-500">Sous 48h<br />en semaine</p>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-xl font-bold mb-4">Sujets de contact</h2>
          <ul className="space-y-3">
            {[
              { title: 'Collaboration éditoriale', desc: 'Vous souhaitez contribuer au blog ou partager une étude de cas.' },
              { title: 'Conseil en production IA', desc: 'Intégrer l\'IA dans votre pipeline de production vidéo.' },
              { title: 'Formation & ateliers', desc: 'Former votre équipe aux workflows IA pour la vidéo.' },
              { title: 'Partenariat commercial', desc: 'Partnerships avec des outils ou plateformes IA.' },
              { title: 'Relations presse', desc: 'Demandes d\'interview, citations ou participation à des événements.' },
            ].map(item => (
              <li key={item.title} className="flex gap-3 py-3 border-b border-gray-100 last:border-0">
                <span className="text-cyan-500 font-bold">›</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <BlogFooter />
    </div>
  );
};
