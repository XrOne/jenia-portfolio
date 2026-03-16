import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import { BlogNavbar } from '../../components/blog/BlogNavbar';
import { BlogFooter } from '../../components/blog/BlogFooter';
import { ArticleCard } from '../../components/blog/ArticleCard';
import { useDocumentHead } from '../../hooks/useDocumentHead';
import { getAuthorBySlug, getAllArticles } from '../../lib/article-registry';

export const AuthorPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const author = slug ? getAuthorBySlug(slug) : undefined;

  const authorArticles = author
    ? getAllArticles().filter(a => a.authorSlug === author.slug).sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
    : [];

  const schema = author
    ? {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: author.name,
        jobTitle: author.title,
        description: author.shortBio,
        url: `https://jenial.fr/author/${author.slug}`,
        sameAs: author.linkedin ? [author.linkedin] : [],
        worksFor: {
          '@type': 'Organization',
          name: 'JENIAL Studio',
          url: 'https://jenial.fr',
        },
      }
    : undefined;

  useDocumentHead({
    title: author ? `${author.name} — Auteur | JENIAL Blog` : 'Auteur',
    description: author?.shortBio || '',
    canonicalUrl: author ? `https://jenial.fr/author/${author.slug}` : undefined,
    schema: schema || undefined,
  });

  if (!author) return <Navigate to="/blog" replace />;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <BlogNavbar />

      {/* Author hero */}
      <section className="bg-gradient-to-b from-gray-950 to-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-gray-600 flex items-center justify-center text-white font-black text-4xl flex-shrink-0">
            {author.name[0]}
          </div>
          <div>
            <p className="text-cyan-400 font-mono text-sm mb-2 uppercase tracking-widest">Auteur</p>
            <h1 className="text-3xl md:text-4xl font-black mb-2">{author.name}</h1>
            <p className="text-cyan-300 font-medium mb-4">{author.title}</p>
            <p className="text-gray-300 text-sm max-w-xl">{author.shortBio}</p>
            {author.linkedin && (
              <a
                href={author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Full bio */}
        <section className="mb-12">
          <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">Biographie</h2>
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            {author.bio.split('\n\n').map((paragraph, i) => (
              <p key={i} className="text-gray-700 leading-relaxed mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Articles by author */}
        <section>
          <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-6">
            Articles publiés ({authorArticles.length})
          </h2>
          {authorArticles.length === 0 ? (
            <p className="text-gray-500">Aucun article publié pour l'instant.</p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {authorArticles.slice(0, 2).map(article => (
                  <ArticleCard key={article.slug} article={article} featured />
                ))}
              </div>
              {authorArticles.slice(2).map(article => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </>
          )}
        </section>
      </main>

      <BlogFooter />
    </div>
  );
};
