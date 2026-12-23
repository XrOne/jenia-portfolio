import React from 'react';
import { Link } from 'react-router-dom';
import { BlogNavbar } from '../components/blog/BlogNavbar';
import { BlogFooter } from '../components/blog/BlogFooter';
import { useDocumentHead } from '../hooks/useDocumentHead';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'À propos de JENIAL — Studio de production IA',
  description:
    'JENIAL est un studio de production audiovisuelle spécialisé dans l\'intégration de l\'IA générative. Découvrez notre mission et notre approche.',
  url: 'https://www.jenial.fr/about',
  publisher: {
    '@type': 'Organization',
    name: 'JENIAL Studio',
    url: 'https://www.jenial.fr',
  },
};

export const About: React.FC = () => {
  useDocumentHead({
    title: 'À propos — JENIAL Studio IA & Cinéma',
    description:
      'JENIAL est un studio de création audiovisuelle spécialisé dans l\'IA générative appliquée au cinéma et à la vidéo. Découvrez notre mission, notre approche et notre équipe.',
    canonicalUrl: 'https://www.jenial.fr/about',
    schema,
  });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      <main className="max-w-3xl mx-auto px-4 py-16">
        <p className="text-cyan-500 font-mono text-sm mb-2 uppercase tracking-widest">À propos</p>
        <h1 className="text-4xl font-black mb-8 text-gray-900">JENIAL Studio</h1>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 text-gray-900">Notre mission</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            JENIAL est un studio de création audiovisuelle fondé par Charly, réalisateur et expert
            en production cinématographique. Notre mission est d'explorer et de documenter l'intégration
            de l'IA générative dans les workflows professionnels de production vidéo et cinéma.
          </p>
          <p className="text-gray-700 leading-relaxed">
            À travers notre blog, nous partageons nos expériences terrain, nos comparatifs d'outils
            et nos analyses critiques pour aider les cinéastes et vidéastes à naviguer dans l'écosystème
            IA en constante évolution.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 text-gray-900">Ce que nous faisons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Production IA',
                desc: 'Réalisation de contenus vidéo intégrant des workflows IA : storyboards animatiques, B-roll IA, effets visuels.',
              },
              {
                title: 'Recherche & Tests',
                desc: 'Évaluation systématique des nouveaux outils IA (Runway, Kling, Veo, Midjourney) pour la production professionnelle.',
              },
              {
                title: 'Formation',
                desc: 'Transmission des workflows IA aux équipes de production via des ateliers pratiques et du contenu éducatif en ligne.',
              },
              {
                title: 'Conseil',
                desc: 'Accompagnement des studios et producteurs dans l\'intégration stratégique de l\'IA dans leurs pipelines créatifs.',
              },
            ].map(item => (
              <div key={item.title} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 text-gray-900">Notre approche éditoriale</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Chaque article publié sur jenial.fr est basé sur des expériences réelles, des tests concrets
            et une utilisation professionnelle des outils. Nous ne reproduisons pas de communiqués de
            presse ou de démos marketing — nous testons, nous documentons, nous partageons.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Notre ligne éditoriale est celle du praticien honnête : nous disons ce qui fonctionne,
            ce qui ne fonctionne pas, et dans quels contextes ces outils apportent une vraie valeur.
          </p>
          <div className="mt-4">
            <Link
              to="/editorial-policy"
              className="text-cyan-600 hover:text-cyan-700 font-medium text-sm"
            >
              Lire notre politique éditoriale →
            </Link>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 text-gray-900">L'auteur principal</h2>
          <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-6 border border-gray-200">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-gray-800 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              C
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Charly</h3>
              <p className="text-sm text-cyan-600 mb-2">Réalisateur & Expert en production IA</p>
              <p className="text-sm text-gray-600 mb-3">
                10+ ans d'expérience en production audiovisuelle, spécialisé depuis 2022 dans
                l'intégration de l'IA générative dans les workflows cinématographiques professionnels.
              </p>
              <Link
                to="/author/charly"
                className="text-cyan-600 hover:text-cyan-700 font-medium text-sm"
              >
                Voir le profil complet →
              </Link>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 text-gray-900">Contact</h2>
          <p className="text-gray-700 mb-4">
            Pour toute question, collaboration ou demande de conseil, contactez-nous via la page contact.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-5 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-cyan-600 transition-colors text-sm"
          >
            Nous contacter
          </Link>
        </section>
      </main>

      <BlogFooter />
    </div>
  );
};
