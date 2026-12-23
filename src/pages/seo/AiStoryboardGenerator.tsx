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
  name: 'AI Storyboard Generator — Guide complet pour cinéastes',
  description:
    'Tout savoir sur les générateurs de storyboard IA : outils, workflows, comparatifs et tutoriels pour créer des storyboards professionnels avec l\'IA.',
  url: 'https://www.jenial.fr/seo/ai-storyboard-generator',
  inLanguage: 'fr',
  about: {
    '@type': 'Thing',
    name: 'AI Storyboard Generator',
  },
};

const RELATED_SLUGS = ['structurer-storyboard-midjourney', 'workflow-image-to-video-storyboard'];

export const AiStoryboardGenerator: React.FC = () => {
  useDocumentHead({
    title: 'AI Storyboard Generator : guide complet pour cinéastes | JENIAL',
    description:
      'Comment utiliser un générateur de storyboard IA ? Midjourney, Stable Diffusion, Krea : comparatif des meilleurs outils et workflows pour créer des storyboards professionnels.',
    canonicalUrl: 'https://www.jenial.fr/seo/ai-storyboard-generator',
    keywords: 'AI storyboard generator, générateur storyboard IA, storyboard intelligence artificielle, Midjourney storyboard, storyboard cinéma IA',
    schema,
  });

  const relatedArticles = RELATED_SLUGS.map(s => getArticleBySlug(s)).filter(Boolean) as NonNullable<ReturnType<typeof getArticleBySlug>>[];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      <main className="max-w-4xl mx-auto px-4 py-16">
        <p className="text-cyan-500 font-mono text-sm mb-2 uppercase tracking-widest">Guide ressource</p>
        <h1 className="text-4xl font-black mb-4 text-gray-900">AI Storyboard Generator</h1>
        <p className="text-xl text-gray-600 mb-10">
          Tout savoir sur les générateurs de storyboard IA pour la pré-production cinématographique.
        </p>

        {/* Intro */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Qu'est-ce qu'un AI Storyboard Generator ?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Un générateur de storyboard IA est un outil qui utilise l'intelligence artificielle — principalement
            des modèles de diffusion comme Stable Diffusion ou Midjourney — pour créer automatiquement des
            illustrations de storyboard à partir de descriptions textuelles.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Pour les cinéastes, cela révolutionne la pré-production : au lieu de passer des jours à dessiner
            ou à payer un illustrateur, on génère des références visuelles de qualité professionnelle en quelques
            heures et pour quelques euros.
          </p>
        </section>

        {/* Tools */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-6">Les meilleurs outils de storyboard IA en 2025</h2>
          <div className="space-y-4">
            {[
              {
                name: 'Midjourney v6',
                use: 'Références visuelles cinématographiques',
                price: 'À partir de 10$/mois',
                note: 'Le plus utilisé par les professionnels du cinéma. Excellent rendu de scènes complexes.',
                link: '/blog/structurer-storyboard-midjourney',
              },
              {
                name: 'Stable Diffusion (ComfyUI)',
                use: 'Storyboard personnalisé et contrôlé',
                price: 'Gratuit (hébergement propre)',
                note: 'Plus de contrôle, mais courbe d\'apprentissage plus élevée. Idéal pour les utilisateurs avancés.',
              },
              {
                name: 'Krea.ai',
                use: 'Storyboard illustratif et artistique',
                price: 'À partir de 10$/mois',
                note: 'Excellent pour les styles illustratifs. Interface intuitive.',
              },
              {
                name: 'Adobe Firefly',
                use: 'Intégration dans les workflows Adobe',
                price: 'Inclus avec Creative Cloud',
                note: 'Pratique pour les utilisateurs Adobe. Moins puissant que Midjourney sur les scènes complexes.',
              },
            ].map(tool => (
              <div key={tool.name} className="border border-gray-200 rounded-xl p-5 hover:border-cyan-200 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-bold text-gray-900">{tool.name}</h3>
                  <span className="text-xs font-mono text-gray-400 whitespace-nowrap">{tool.price}</span>
                </div>
                <p className="text-sm text-cyan-600 mb-1">{tool.use}</p>
                <p className="text-sm text-gray-600 mb-3">{tool.note}</p>
                {tool.link && (
                  <Link to={tool.link} className="text-xs text-cyan-600 hover:underline">
                    Guide complet →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Workflow */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Workflow recommandé : du script au storyboard IA</h2>
          <ol className="space-y-4">
            {[
              { step: '1', title: 'Découpage technique', desc: 'Listez chaque plan avec son type (WS, MS, CU), son angle et son action.' },
              { step: '2', title: 'Prompt engineering', desc: 'Traduisez chaque plan en prompt cinématographique précis pour Midjourney.' },
              { step: '3', title: 'Génération et sélection', desc: 'Générez 4 variantes par plan, sélectionnez la meilleure ou faites une variation.' },
              { step: '4', title: 'Cohérence stylistique', desc: 'Utilisez --sref et --cref pour maintenir l\'unité visuelle de tout le storyboard.' },
              { step: '5', title: 'Mise en forme', desc: 'Assemblez dans Notion, Google Slides ou Figma avec annotations techniques.' },
            ].map(item => (
              <li key={item.step} className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {item.step}
                </span>
                <div>
                  <p className="font-semibold text-gray-900">{item.title}</p>
                  <p className="text-sm text-gray-600 mt-0.5">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Related articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">
              Articles liés
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map(article => (
                <ArticleCard key={article.slug} article={article} featured />
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <div className="mt-12 p-6 bg-gray-900 text-white rounded-xl text-center">
          <h2 className="font-bold text-lg mb-2">Découvrez tous nos guides sur les workflows IA</h2>
          <p className="text-gray-300 text-sm mb-4">Workflows, comparatifs d'outils et études de cas par des praticiens.</p>
          <Link
            to="/workflows"
            className="inline-flex items-center px-5 py-2.5 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-400 transition-colors text-sm"
          >
            Explorer les workflows →
          </Link>
        </div>
      </main>

      <BlogFooter />
    </div>
  );
};
