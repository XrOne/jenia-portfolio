import React from 'react';
import { Link } from 'react-router-dom';
import { BlogNavbar } from '../../components/blog/BlogNavbar';
import { BlogFooter } from '../../components/blog/BlogFooter';
import { ArticleCard } from '../../components/blog/ArticleCard';
import { CategoryNav } from '../../components/blog/CategoryNav';
import { AuthorBio } from '../../components/blog/AuthorBio';
import { useDocumentHead } from '../../hooks/useDocumentHead';
import {
  ARTICLES,
  AUTHORS,
  CATEGORIES,
  getLatestArticles,
  getArticlesByCategory,
  type Category,
} from '../../lib/blog-data';

const FEATURED_COUNT = 3;
const CATEGORY_LIST: Category[] = ['ia-cinema', 'workflows', 'case-studies', 'tools', 'opinions'];

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'JENIAL — Blog IA & Cinéma',
  description:
    'Blog de référence sur la production cinématographique assistée par IA : workflows, outils, études de cas et analyses.',
  url: 'https://www.jenial.fr/blog',
  publisher: {
    '@type': 'Organization',
    name: 'JENIAL Studio',
    url: 'https://www.jenial.fr',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.jenial.fr/jenial-logo-v4.png',
    },
  },
  inLanguage: 'fr',
};

export const BlogIndex: React.FC = () => {
  useDocumentHead({
    title: 'Blog IA & Cinéma — Workflows, outils et analyses | JENIAL',
    description:
      'Le blog de référence sur la production cinématographique assistée par IA. Workflows, comparatifs d\'outils, études de cas et analyses par des praticiens.',
    canonicalUrl: 'https://www.jenial.fr/blog',
    ogType: 'website',
    keywords: 'IA cinéma, production vidéo IA, workflow IA cinéma, outils IA réalisateur, Runway, Kling, Midjourney cinéma',
    schema: blogSchema,
  });

  const latest = getLatestArticles(FEATURED_COUNT);
  const remaining = ARTICLES.filter(a => !latest.includes(a))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  const author = AUTHORS[0];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-950 to-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-cyan-400 font-mono text-sm mb-3 uppercase tracking-widest">Blog</p>
          <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
            IA & Production<br />
            <span className="text-cyan-400">Cinématographique</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mb-8">
            Workflows, outils, études de cas et analyses critiques sur l'utilisation de l'IA
            générative dans la production cinéma et vidéo. Par des praticiens, pour des praticiens.
          </p>
          <CategoryNav />
        </div>
      </section>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Articles column */}
          <div className="lg:col-span-2">
            {/* Featured articles */}
            <section aria-label="Articles récents">
              <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">
                Articles récents
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {latest.slice(0, 2).map(article => (
                  <ArticleCard key={article.slug} article={article} featured />
                ))}
              </div>
              {latest.slice(2).map(article => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </section>

            {/* All articles */}
            {remaining.length > 0 && (
              <section className="mt-8" aria-label="Tous les articles">
                <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">
                  Tous les articles
                </h2>
                {remaining.map(article => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            {/* Author bio */}
            {author && (
              <div>
                <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">
                  L'auteur
                </h2>
                <AuthorBio author={author} compact={false} />
              </div>
            )}

            {/* Categories */}
            <div>
              <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">
                Catégories
              </h2>
              <ul className="space-y-2">
                {CATEGORY_LIST.map(cat => {
                  const count = getArticlesByCategory(cat).length;
                  const info = CATEGORIES[cat];
                  return (
                    <li key={cat}>
                      <Link
                        to={`/${cat}`}
                        className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors group"
                      >
                        <span className="text-sm font-medium text-gray-700 group-hover:text-cyan-600">
                          {info.label}
                        </span>
                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                          {count}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* SEO landing links */}
            <div>
              <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">
                Ressources
              </h2>
              <ul className="space-y-2">
                {[
                  { to: '/seo/ai-storyboard-generator', label: 'AI Storyboard Generator' },
                  { to: '/seo/image-to-video-ai', label: 'Image to Video IA' },
                  { to: '/seo/cinematic-shot-generator', label: 'Cinematic Shot Generator' },
                ].map(link => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-500 hover:text-cyan-600 transition-colors flex items-center gap-1"
                    >
                      <span className="text-cyan-400">›</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <BlogFooter />
    </div>
  );
};
