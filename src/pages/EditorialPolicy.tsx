import React from 'react';
import { BlogNavbar } from '../components/blog/BlogNavbar';
import { BlogFooter } from '../components/blog/BlogFooter';
import { useDocumentHead } from '../hooks/useDocumentHead';

export const EditorialPolicy: React.FC = () => {
  useDocumentHead({
    title: 'Politique éditoriale — JENIAL',
    description:
      'Politique éditoriale de JENIAL : nos critères de publication, d\'indépendance, de vérification des informations et d\'éthique dans le traitement des sujets IA & Cinéma.',
    canonicalUrl: 'https://www.jenial.fr/editorial-policy',
  });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      <main className="max-w-3xl mx-auto px-4 py-16">
        <p className="text-cyan-500 font-mono text-sm mb-2 uppercase tracking-widest">Transparence</p>
        <h1 className="text-4xl font-black mb-4 text-gray-900">Politique éditoriale</h1>
        <p className="text-gray-500 text-sm mb-12">Dernière mise à jour : janvier 2025</p>

        <div className="space-y-10 text-gray-700">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Notre ligne éditoriale</h2>
            <p className="leading-relaxed mb-3">
              JENIAL est un blog indépendant consacré à la production cinématographique assistée par IA.
              Tous les contenus publiés sont basés sur des expériences pratiques et documentées.
              Nous ne publions pas de communiqués de presse sans test préalable.
            </p>
            <p className="leading-relaxed">
              Notre objectif est de fournir des informations utiles, honnêtes et actionnables aux
              cinéastes, vidéastes et créateurs qui cherchent à intégrer l'IA dans leurs workflows.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Critères de publication</h2>
            <ul className="space-y-2">
              {[
                'Les articles sont basés sur des tests ou expériences réels, pas sur de la spéculation.',
                'Chaque affirmation technique est vérifiée par l\'auteur avant publication.',
                'Les limitations et points négatifs sont mentionnés avec la même honnêteté que les points positifs.',
                'Les articles sont mis à jour lorsque des informations deviennent obsolètes.',
                'Les sources sont citées lorsqu\'elles sont disponibles publiquement.',
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-cyan-500 mt-1 flex-shrink-0">✓</span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Indépendance et conflits d'intérêts</h2>
            <p className="leading-relaxed mb-3">
              JENIAL est un média indépendant. Nous n'acceptons pas de rémunération en échange de
              critiques positives. Si un outil ou service est offert gratuitement pour test, cela
              est mentionné explicitement dans l'article.
            </p>
            <p className="leading-relaxed">
              Les liens d'affiliation, s'ils existent, sont clairement identifiés. Nos évaluations
              restent indépendantes de toute relation commerciale.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Corrections et mises à jour</h2>
            <p className="leading-relaxed mb-3">
              En cas d'erreur factuelle, nous corrigeons l'article et indiquons la date de correction.
              Compte tenu de la rapidité d'évolution des outils IA, certains articles peuvent devenir
              partiellement obsolètes — la date de publication est toujours visible.
            </p>
            <p className="leading-relaxed">
              Pour signaler une erreur : <a href="mailto:charles.desgrottes@studioxr.one" className="text-cyan-600 hover:underline">charles.desgrottes@studioxr.one</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Utilisation de l'IA dans la rédaction</h2>
            <p className="leading-relaxed">
              Certains articles peuvent être rédigés ou assistés par des outils d'IA. Dans tous les cas,
              le contenu est relu, validé et enrichi par l'auteur humain sur la base de son expérience
              pratique. Nous ne publions pas de contenu purement généré par IA sans valeur ajoutée
              humaine significative.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Droits sur les images et contenus</h2>
            <p className="leading-relaxed">
              Les captures d'écran sont utilisées à des fins d'illustration et de critique dans le cadre
              du droit de citation. Les images générées par IA sont produites par nos soins avec les outils
              mentionnés. Tout contenu tiers est clairement attribué.
            </p>
          </section>
        </div>
      </main>

      <BlogFooter />
    </div>
  );
};
