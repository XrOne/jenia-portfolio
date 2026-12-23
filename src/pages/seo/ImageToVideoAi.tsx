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
  name: 'Image to Video IA — Guide complet 2025',
  description:
    'Guide complet sur l\'image-to-video IA : meilleurs outils, workflows, prompts et cas d\'usage pour animer vos images avec l\'intelligence artificielle.',
  url: 'https://www.jenial.fr/seo/image-to-video-ai',
  inLanguage: 'fr',
};

const RELATED_SLUGS = ['workflow-image-to-video-storyboard', 'runway-gen3-vs-kling-comparatif'];

export const ImageToVideoAi: React.FC = () => {
  useDocumentHead({
    title: 'Image to Video IA : guide complet des meilleurs outils 2025 | JENIAL',
    description:
      'Comment transformer une image en vidéo avec l\'IA ? Runway, Kling, Pika, Veo : comparatif complet des outils image-to-video et workflows pour la production cinéma.',
    canonicalUrl: 'https://www.jenial.fr/seo/image-to-video-ai',
    keywords: 'image to video AI, image to video IA, animer image IA, Runway image to video, Kling image to video, générateur vidéo IA',
    schema,
  });

  const relatedArticles = RELATED_SLUGS.map(s => getArticleBySlug(s)).filter(Boolean) as NonNullable<ReturnType<typeof getArticleBySlug>>[];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      <main className="max-w-4xl mx-auto px-4 py-16">
        <p className="text-cyan-500 font-mono text-sm mb-2 uppercase tracking-widest">Guide ressource</p>
        <h1 className="text-4xl font-black mb-4 text-gray-900">Image to Video IA</h1>
        <p className="text-xl text-gray-600 mb-10">
          Le guide complet pour transformer vos images en vidéos avec l'intelligence artificielle.
        </p>

        {/* What is it */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Qu'est-ce que l'image-to-video IA ?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            L'image-to-video (I2V) est une technique d'IA générative qui prend une image fixe comme point
            de départ et génère une séquence vidéo cohérente de quelques secondes. Le modèle "anime" l'image
            en créant un mouvement plausible basé sur le contenu visuel et un prompt de mouvement.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Pour la production cinématographique, c'est un outil révolutionnaire : on peut créer des animatiques,
            animer des storyboards, ou générer du B-roll à partir d'images de référence sans jamais tourner une
            seule seconde de vidéo réelle.
          </p>
        </section>

        {/* Comparison table */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-6">Comparatif des meilleurs outils I2V en 2025</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="text-left px-4 py-3 rounded-tl-lg">Outil</th>
                  <th className="text-left px-4 py-3">Qualité</th>
                  <th className="text-left px-4 py-3">Prix/mois</th>
                  <th className="text-left px-4 py-3">Durée max</th>
                  <th className="text-left px-4 py-3 rounded-tr-lg">Meilleur pour</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { name: 'Runway Gen-3', quality: '★★★★★', price: '12-76$', duration: '10s', best: 'Contrôle cinématographique' },
                  { name: 'Kling 1.6', quality: '★★★★★', price: '0-66$', duration: '10s', best: 'Rapport qualité/prix' },
                  { name: 'Pika 2.0', quality: '★★★★☆', price: '8-28$', duration: '5s', best: 'Style et effets créatifs' },
                  { name: 'Veo (Google)', quality: '★★★★★', price: 'Accès limité', duration: '8s', best: 'Qualité visuelle brute' },
                  { name: 'Stable Video', quality: '★★★☆☆', price: 'Gratuit', duration: '4s', best: 'Usage local, open-source' },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-semibold">{row.name}</td>
                    <td className="px-4 py-3 text-yellow-500">{row.quality}</td>
                    <td className="px-4 py-3 text-gray-500">{row.price}</td>
                    <td className="px-4 py-3">{row.duration}</td>
                    <td className="px-4 py-3 text-gray-600">{row.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Best practices */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Bonnes pratiques pour l'image-to-video</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Images sources de qualité', desc: 'Plus votre image source est nette et détaillée, meilleur sera le résultat vidéo.' },
              { title: 'Prompts de mouvement précis', desc: '"Slow dolly forward" ou "gentle wind in trees" plutôt que "move".' },
              { title: 'Motion amount modéré', desc: 'Réglez le mouvement à 30-50% pour des résultats naturels. Au-delà : déformations.' },
              { title: 'Évitez les textures complexes', desc: 'L\'eau turbulente, les foules et les textes génèrent souvent des artefacts.' },
            ].map(tip => (
              <div key={tip.title} className="bg-cyan-50 border border-cyan-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-1 text-sm">{tip.title}</h3>
                <p className="text-sm text-gray-600">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Use cases */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Cas d'usage en production cinéma</h2>
          <ul className="space-y-3">
            {[
              'Animatiques de pré-production à partir de storyboards Midjourney',
              'B-roll et plans d\'ambiance sans équipe de tournage',
              'Visualisation de décors impossibles ou coûteux à filmer',
              'Extension de plans existants (outpainting temporel)',
              'Création de transitions et effets visuels originaux',
              'Prototypage rapide d\'idées visuelles avant tournage',
            ].map((item, i) => (
              <li key={i} className="flex gap-2 text-gray-700 text-sm">
                <span className="text-cyan-500 font-bold flex-shrink-0">›</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Related */}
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
          <h2 className="font-bold text-lg mb-2">Comparez Runway et Kling en détail</h2>
          <p className="text-gray-300 text-sm mb-4">Notre comparatif complet des deux leaders du marché I2V.</p>
          <Link
            to="/blog/runway-gen3-vs-kling-comparatif"
            className="inline-flex items-center px-5 py-2.5 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-400 transition-colors text-sm"
          >
            Lire le comparatif →
          </Link>
        </div>
      </main>

      <BlogFooter />
    </div>
  );
};
