import React from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import { BlogNavbar } from '../../components/blog/BlogNavbar';
import { BlogFooter } from '../../components/blog/BlogFooter';
import { ArticleCard } from '../../components/blog/ArticleCard';
import { CategoryNav } from '../../components/blog/CategoryNav';
import { useDocumentHead } from '../../hooks/useDocumentHead';
import { CATEGORIES, getArticlesByCategory, type Category } from '../../lib/blog-data';

const VALID_CATEGORIES: Category[] = ['ia-cinema', 'workflows', 'case-studies', 'tools', 'opinions'];

export const CategoryPage: React.FC = () => {
  const location = useLocation();
  // Derive category from the URL path (e.g. "/ia-cinema" → "ia-cinema")
  const pathSegment = location.pathname.replace(/^\//, '').split('/')[0] as Category;
  const isValid = VALID_CATEGORIES.includes(pathSegment);

  const info = isValid ? CATEGORIES[pathSegment] : CATEGORIES['ia-cinema'];
  const articles = isValid
    ? getArticlesByCategory(pathSegment).sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
    : [];

  // Hooks must be called unconditionally — before any early return
  useDocumentHead({
    title: `${info.label} — Articles IA Cinéma | JENIAL`,
    description: info.description,
    canonicalUrl: `https://www.jenial.fr/${pathSegment}`,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${info.label} — JENIAL Blog`,
      description: info.description,
      url: `https://www.jenial.fr/${pathSegment}`,
      inLanguage: 'fr',
    },
  });

  if (!isValid) return <Navigate to="/blog" replace />;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-950 to-gray-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-cyan-400 font-mono text-sm mb-2 uppercase tracking-widest">Catégorie</p>
          <h1 className="text-3xl md:text-4xl font-black mb-3">{info.label}</h1>
          <p className="text-gray-300 text-lg max-w-2xl mb-8">{info.description}</p>
          <CategoryNav />
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {articles.length === 0 ? (
          <p className="text-gray-500 text-center py-12">Aucun article dans cette catégorie pour l'instant.</p>
        ) : (
          <>
            <p className="text-sm text-gray-400 mb-6">
              {articles.length} article{articles.length > 1 ? 's' : ''} dans cette catégorie
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {articles.slice(0, 2).map(article => (
                <ArticleCard key={article.slug} article={article} featured />
              ))}
            </div>
            {articles.slice(2).map(article => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </>
        )}
      </main>

      <BlogFooter />
    </div>
  );
};
