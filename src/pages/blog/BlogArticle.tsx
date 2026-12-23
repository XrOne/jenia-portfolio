import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, Tag, ChevronRight } from 'lucide-react';
import { BlogNavbar } from '../../components/blog/BlogNavbar';
import { BlogFooter } from '../../components/blog/BlogFooter';
import { ArticleCard } from '../../components/blog/ArticleCard';
import { AuthorBio } from '../../components/blog/AuthorBio';
import { useDocumentHead } from '../../hooks/useDocumentHead';
import {
  getArticleBySlug,
  getAuthorBySlug,
  getRelatedArticles,
  CATEGORIES,
  formatDate,
} from '../../lib/blog-data';

export const BlogArticle: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;
  const author = article ? getAuthorBySlug(article.authorSlug) : undefined;
  const related = article ? getRelatedArticles(article) : [];

  const schema = article && author
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        url: `https://www.jenial.fr/blog/${article.slug}`,
        inLanguage: 'fr',
        author: {
          '@type': 'Person',
          name: author.name,
          url: `https://www.jenial.fr/author/${author.slug}`,
          jobTitle: author.title,
          sameAs: author.linkedin ? [author.linkedin] : [],
        },
        publisher: {
          '@type': 'Organization',
          name: 'JENIAL Studio',
          url: 'https://www.jenial.fr',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.jenial.fr/jenial-logo-v4.png',
          },
        },
        articleSection: CATEGORIES[article.category].label,
        keywords: article.tags.join(', '),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://www.jenial.fr/blog/${article.slug}`,
        },
      }
    : undefined;

  useDocumentHead({
    title: article?.metaTitle || article?.title || 'Article',
    description: article?.metaDescription || '',
    canonicalUrl: article ? `https://www.jenial.fr/blog/${article.slug}` : undefined,
    ogType: 'article',
    keywords: article?.tags.join(', '),
    author: author?.name,
    publishedTime: article?.publishedAt,
    modifiedTime: article?.updatedAt,
    schema: schema || undefined,
  });

  if (!article) return <Navigate to="/blog" replace />;

  const category = CATEGORIES[article.category];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100 px-4 py-3">
        <nav className="max-w-4xl mx-auto flex items-center gap-1 text-xs text-gray-500" aria-label="Fil d'Ariane">
          <Link to="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
          <ChevronRight size={12} />
          <Link to={`/${article.category}`} className="hover:text-gray-900 transition-colors">
            {category.label}
          </Link>
          <ChevronRight size={12} />
          <span className="text-gray-700 truncate max-w-[200px]">{article.title}</span>
        </nav>
      </div>

      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Link
              to={`/${article.category}`}
              className={`text-xs font-mono font-semibold px-2.5 py-1 rounded ${category.color}`}
            >
              {category.label}
            </Link>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6">
            {article.title}
          </h1>

          <div className="flex items-center gap-6 text-sm text-gray-500 pb-6 border-b border-gray-100">
            {author && (
              <Link
                to={`/author/${author.slug}`}
                className="flex items-center gap-2 hover:text-cyan-600 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-gray-800 flex items-center justify-center text-white font-bold text-xs">
                  {author.name[0]}
                </div>
                <span>{author.name}</span>
              </Link>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {formatDate(article.publishedAt)}
            </span>
          </div>
        </header>

        {/* Intro */}
        <div className="mb-10">
          <p className="text-xl text-gray-700 leading-relaxed font-medium border-l-4 border-cyan-500 pl-5">
            {article.intro}
          </p>
        </div>

        {/* Article body */}
        <div className="prose prose-gray max-w-none">
          {article.sections.map((section, i) => (
            <section key={i} className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">{section.heading}</h2>
              {section.image && (
                <figure className="my-6">
                  <img
                    src={section.image}
                    alt={section.imageAlt || section.heading}
                    loading="lazy"
                    className="w-full rounded-xl border border-gray-200"
                  />
                  {section.imageAlt && (
                    <figcaption className="text-xs text-gray-400 mt-2 text-center">
                      {section.imageAlt}
                    </figcaption>
                  )}
                </figure>
              )}
              <div
                className="text-gray-700 leading-relaxed space-y-3"
                dangerouslySetInnerHTML={{
                  __html: section.content
                    .replace(/\n\n/g, '</p><p>')
                    .replace(/\n/g, '<br/>')
                    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                    .replace(/^<\/p><p>/g, '')
                    .replace(/^/, '<p>')
                    .replace(/$/, '</p>'),
                }}
              />
            </section>
          ))}
        </div>

        {/* Conclusion */}
        <div className="mt-10 p-6 bg-gray-900 text-white rounded-xl">
          <h2 className="text-lg font-bold mb-3 text-cyan-400">Conclusion</h2>
          <p className="text-gray-300 leading-relaxed">{article.conclusion}</p>
        </div>

        {/* Tags */}
        <div className="mt-8 flex flex-wrap gap-2">
          {article.tags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              <Tag size={10} />
              {tag}
            </span>
          ))}
        </div>

        {/* Author */}
        {author && (
          <div className="mt-10">
            <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">
              L'auteur
            </h2>
            <AuthorBio author={author} />
          </div>
        )}

        {/* Related articles */}
        {related.length > 0 && (
          <section className="mt-14" aria-label="Articles liés">
            <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">
              Articles liés
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.slice(0, 2).map(rel => (
                <ArticleCard key={rel.slug} article={rel} featured />
              ))}
            </div>
          </section>
        )}
      </article>

      <BlogFooter />
    </div>
  );
};
