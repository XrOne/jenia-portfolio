/**
 * article-registry.ts
 *
 * Single source of truth for ALL articles on the site.
 * Merges:
 *   1. Markdown articles from /articles/*.md  (highest priority — shadows same slug)
 *   2. Hardcoded TypeScript articles from blog-data.ts (fallback)
 *
 * Usage:
 *   import { getAllArticles, getArticleBySlug, ... } from '../lib/article-registry';
 */

import { ARTICLES, CATEGORIES, AUTHORS, formatDate, type Article, type Category, type Author } from './blog-data';
import { getMarkdownArticles } from './markdown-loader';

export { CATEGORIES, AUTHORS, formatDate };
export type { Article, Category, Author };

let _cache: Article[] | null = null;

function buildRegistry(): Article[] {
  if (_cache) return _cache;

  const mdArticles = getMarkdownArticles();
  const mdSlugs = new Set(mdArticles.map(a => a.slug));

  // Markdown articles override hardcoded ones with the same slug
  const merged = [
    ...mdArticles,
    ...ARTICLES.filter(a => !mdSlugs.has(a.slug)),
  ].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  _cache = merged;
  return merged;
}

export function getAllArticles(): Article[] {
  return buildRegistry();
}

export function getArticleBySlug(slug: string): Article | undefined {
  return buildRegistry().find(a => a.slug === slug);
}

export function getArticlesByCategory(category: Category): Article[] {
  return buildRegistry().filter(a => a.category === category);
}

export function getLatestArticles(count = 6): Article[] {
  return buildRegistry().slice(0, count);
}

export function getRelatedArticles(article: Article): Article[] {
  if (!article.relatedSlugs) return [];
  return article.relatedSlugs
    .map(slug => getArticleBySlug(slug))
    .filter((a): a is Article => a !== undefined);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find(a => a.slug === slug);
}
