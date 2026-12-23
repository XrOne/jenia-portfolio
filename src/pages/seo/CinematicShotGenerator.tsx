import React from 'react';
import { Link } from 'react-router-dom';
import { BlogNavbar } from '../../components/blog/BlogNavbar';
import { BlogFooter } from '../../components/blog/BlogFooter';
import { ArticleCard } from '../../components/blog/ArticleCard';
import { useDocumentHead } from '../../hooks/useDocumentHead';
import { getArticleBySlug } from '../../lib/blog-data';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Cinematic Shot Generator IA — Guide complet',
  description:
    'Générez des plans cinématographiques avec l\'IA : guide des meilleurs outils, prompts et workflows pour créer des visuels cinéma de qualité professionnelle.',
  url: 'https://www.jenial.fr/seo/cinematic-shot-generator',
  inLanguage: 'fr',
};

const RELATED_SLUGS = ['test-veo-48h-plan-cinema', 'structurer-storyboard-midjourney'];

export const CinematicShotGenerator: React.FC = () => {
  useDocumentHead({
    title: 'Cinematic Shot Generator IA : créer des plans cinéma avec l\'IA | JENIAL',
    description:
      'Comment générer des plans cinématographiques avec l\'IA ? Veo, Runway, Midjourney : outils, prompts et workflows pour créer des visuels cinéma professionnels.',
    canonicalUrl: 'https://www.jenial.fr/seo/cinematic-shot-generator',
    keywords: 'cinematic shot generator, générateur plans cinéma IA, AI cinematic, Runway cinematic, Veo cinematic, plans cinéma intelligence artificielle',
    schema,
  });

  const relatedArticles = RELATED_SLUGS.map(s => getArticleBySlug(s)).filter(Boolean) as NonNullable<ReturnType<typeof getArticleBySlug>>[];

  const SHOT_TYPES = [
    { type: 'Wide Shot (WS)', desc: 'Plans larges d\'établissement, paysages, décors.', best: 'Veo, Runway, Kling', prompt: '"wide establishing shot, [location], [time of day], [atmosphere]"' },
    { type: 'Medium Shot (MS)', desc: 'Plans demi-corps, conversations, actions.', best: 'Kling (meilleur pour personnages)', prompt: '"medium shot, [subject] [action], [location], [lighting]"' },
    { type: 'Close Up (CU)', desc: 'Gros plans, émotions, détails.', best: 'Runway Gen-3', prompt: '"extreme close up, [subject detail], [dramatic lighting], [mood]"' },
    { type: 'Over The Shoulder (OTS)', desc: 'Plans par-dessus l\'épaule, dialogues.', best: 'Midjourney (image) + I2V', prompt: '"over the shoulder shot, [character A] facing [character B]"' },
    { type: 'Aerial / Bird\'s Eye', desc: 'Plans aériens, drones, survols.', best: 'Veo, Runway', prompt: '"aerial shot, bird\'s eye view, [location], [movement description]"' },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      <main className="max-w-4xl mx-auto px-4 py-16">
        <p className="text-cyan-500 font-mono text-sm mb-2 uppercase tracking-widest">Guide ressource</p>
        <h1 className="text-4xl font-black mb-4 text-gray-900">Cinematic Shot Generator</h1>
        <p className="text-xl text-gray-600 mb-10">
          Générez des plans cinématographiques de qualité professionnelle avec les modèles IA actuels.
        </p>

        {/* Intro */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Pourquoi générer des plans cinéma avec l'IA ?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Les modèles d'IA générative actuels (Veo, Runway, Kling, Midjourney) ont atteint un niveau de
            qualité qui permet de créer des plans cinématographiques visuellement convaincants sans caméra,
            sans lumières et sans équipe.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Pour les cinéastes, cela ouvre des possibilités concrètes : pré-visualisation à moindre coût,
            création de B-roll original, génération de plans impossibles ou trop coûteux à tourner, et
            expérimentation créative sans contrainte de budget.
          </p>
        </section>

        {/* Shot types */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-6">Types de plans et outils recommandés</h2>
          <div className="space-y-4">
            {SHOT_TYPES.map(shot => (
              <div key={shot.type} className="border border-gray-200 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-1">{shot.type}</h3>
                <p className="text-sm text-gray-600 mb-3">{shot.desc}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-cyan-50 rounded-lg p-3">
                    <p className="text-xs font-mono text-cyan-600 mb-1">MEILLEUR OUTIL</p>
                    <p className="text-sm font-semibold text-gray-900">{shot.best}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs font-mono text-gray-400 mb-1">PROMPT TEMPLATE</p>
                    <p className="text-xs text-gray-600 font-mono">{shot.prompt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cinematic prompt guide */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Guide de prompts cinématographiques</h2>
          <p className="text-gray-700 mb-5">
            La clé pour générer de vrais plans cinéma (et non des "photos sympas") est d'utiliser
            la terminologie technique du cinéma dans vos prompts. Voici les termes les plus efficaces :
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { cat: 'Mouvements caméra', terms: ['dolly in/out', 'pan left/right', 'tilt up/down', 'crane shot', 'whip pan', 'rack focus'] },
              { cat: 'Éclairage', terms: ['golden hour', 'blue hour', 'backlit', 'rim light', 'chiaroscuro', 'motivated lighting'] },
              { cat: 'Style visuel', terms: ['anamorphic lens flare', 'film grain', 'shallow depth of field', 'teal and orange', 'desaturated', 'high contrast'] },
            ].map(group => (
              <div key={group.cat} className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-mono text-gray-400 uppercase mb-3">{group.cat}</p>
                <ul className="space-y-1">
                  {group.terms.map(term => (
                    <li key={term} className="text-xs font-mono text-gray-700 bg-white rounded px-2 py-1 border border-gray-100">
                      {term}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Related articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">Articles liés</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map(article => (
                <ArticleCard key={article.slug} article={article} featured />
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 p-6 bg-gray-900 text-white rounded-xl text-center">
          <h2 className="font-bold text-lg mb-2">Test complet de Veo pour la production cinéma</h2>
          <p className="text-gray-300 text-sm mb-4">48h de test intensif : résultats, limites et verdict honnête.</p>
          <Link
            to="/blog/test-veo-48h-plan-cinema"
            className="inline-flex items-center px-5 py-2.5 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-400 transition-colors text-sm"
          >
            Lire le test complet →
          </Link>
        </div>
      </main>

      <BlogFooter />
    </div>
  );
};
