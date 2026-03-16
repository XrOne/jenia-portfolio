import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Tag } from 'lucide-react';
import type { Article } from '../../lib/blog-data';
import { CATEGORIES, getAuthorBySlug, formatDate } from '../../lib/blog-data';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured = false }) => {
  const author = getAuthorBySlug(article.authorSlug);
  const category = CATEGORIES[article.category];

  if (featured) {
    return (
      <article className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group">
        <div className="bg-gradient-to-br from-gray-900 to-gray-700 h-56 flex items-end p-6">
          <span className={`text-xs font-mono font-semibold px-2 py-1 rounded ${category.color}`}>
            {category.label}
          </span>
        </div>
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors leading-snug">
            <Link to={`/blog/${article.slug}`}>{article.title}</Link>
          </h2>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.intro}</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <User size={12} />
              {author?.name}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {formatDate(article.publishedAt)}
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex gap-4 py-5 border-b border-gray-100 last:border-0 group">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded ${category.color}`}>
            {category.label}
          </span>
        </div>
        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-cyan-600 transition-colors leading-snug">
          <Link to={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-2">{article.intro}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <User size={11} />
            {author?.name}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {formatDate(article.publishedAt)}
          </span>
          {article.tags.slice(0, 2).map(tag => (
            <span key={tag} className="flex items-center gap-1">
              <Tag size={11} />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
