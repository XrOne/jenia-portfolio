/**
 * Loads and parses markdown articles from /articles/*.md
 *
 * Each file must have YAML front matter between --- delimiters:
 *   ---
 *   title: "Article title"
 *   slug: "article-slug"
 *   author: "Charly"
 *   date: "2026-03-16"
 *   categories:
 *     - ia-cinema
 *   tags:
 *     - AI
 *     - storyboard
 *   description: "SEO meta description."
 *   ---
 *
 *   # H1 — Main article title
 *   ...markdown body...
 */

import { marked } from 'marked';
import type { Article, Category } from './blog-data';

// Import all markdown files as raw strings (Vite eager glob)
// Import all markdown articles (files starting with _ are templates/drafts — excluded)
const rawFiles = import.meta.glob('/articles/[^_]*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// ─── Front matter parser ──────────────────────────────────────────────────────

type FrontMatter = {
  title?: string;
  slug?: string;
  author?: string;
  date?: string;
  categories?: Category[];
  tags?: string[];
  description?: string;
  image?: string;
  imageAlt?: string;
  updatedAt?: string;
  relatedSlugs?: string[];
};

function parseFrontMatter(raw: string): { data: FrontMatter; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };

  const yamlBlock = match[1];
  const body = match[2];
  const data: FrontMatter = {};

  const lines = yamlBlock.split('\n');
  let currentKey: string | null = null;
  let currentArray: string[] = [];

  const commitArray = () => {
    if (!currentKey || currentArray.length === 0) return;
    (data as Record<string, unknown>)[currentKey] = currentArray;
    currentKey = null;
    currentArray = [];
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line) continue;

    // Array item (starts with '  - ')
    if (/^\s+-\s+/.test(line)) {
      const value = line.replace(/^\s+-\s+/, '').trim();
      currentArray.push(value);
      continue;
    }

    // New key: commit any previous array
    commitArray();

    const colonIdx = line.indexOf(':');
    if (colonIdx < 0) continue;

    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();

    // Unquote string values
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (value === '') {
      // Start of an array block
      currentKey = key;
      currentArray = [];
    } else {
      (data as Record<string, unknown>)[key] = value;
    }
  }
  commitArray();

  return { data, body };
}

// ─── Markdown → HTML ──────────────────────────────────────────────────────────

// Configure marked: safe defaults, GitHub-flavored markdown
marked.setOptions({
  gfm: true,
  breaks: false,
});

function markdownToHtml(md: string): string {
  return marked.parse(md) as string;
}

// ─── Derive intro paragraph from H1 section ──────────────────────────────────

/**
 * Extract the first paragraph of the body (after the optional H1) as the intro.
 * Falls back to the first 200 chars of the body.
 */
function extractIntro(body: string): string {
  // Remove the leading H1 line if present
  const withoutH1 = body.replace(/^#[^#][^\n]*\n/, '').trim();
  // First non-empty paragraph
  const firstParagraph = withoutH1.split(/\n\n+/)[0].replace(/[#*>`\-]/g, '').trim();
  return firstParagraph.slice(0, 300);
}

// ─── Convert to Article type ──────────────────────────────────────────────────

const VALID_CATEGORIES: Category[] = [
  'ia-cinema',
  'workflows',
  'case-studies',
  'tools',
  'opinions',
];

function toArticle(filename: string, data: FrontMatter, body: string): Article | null {
  const slug = data.slug || filename.replace(/^.*\//, '').replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
  const title = data.title ?? slug;
  const publishedAt = data.date ?? new Date().toISOString().split('T')[0];

  const rawCats = Array.isArray(data.categories) ? data.categories : [];
  const category: Category = rawCats.find(c => VALID_CATEGORIES.includes(c)) ?? 'ia-cinema';

  const htmlContent = markdownToHtml(body);
  const intro = extractIntro(body);

  return {
    slug,
    title,
    metaTitle: `${title} | JENIAL`,
    metaDescription: data.description ?? intro.slice(0, 160),
    intro,
    category,
    tags: Array.isArray(data.tags) ? data.tags : [],
    authorSlug: (data.author ?? 'charly').toLowerCase(),
    publishedAt,
    updatedAt: data.updatedAt,
    coverImage: data.image,
    coverImageAlt: data.imageAlt,
    sections: [],          // empty — rendering uses htmlContent instead
    conclusion: '',        // empty — conclusion is part of the markdown body
    relatedSlugs: Array.isArray(data.relatedSlugs) ? data.relatedSlugs : [],
    // Non-standard field carrying rendered HTML
    htmlContent,
  } as Article & { htmlContent: string };
}

// ─── Public API ───────────────────────────────────────────────────────────────

let _cache: (Article & { htmlContent?: string })[] | null = null;

export function getMarkdownArticles(): (Article & { htmlContent?: string })[] {
  if (_cache) return _cache;

  const articles: (Article & { htmlContent?: string })[] = [];

  for (const [filename, raw] of Object.entries(rawFiles)) {
    try {
      const { data, body } = parseFrontMatter(raw);
      const article = toArticle(filename, data, body);
      if (article) articles.push(article);
    } catch (e) {
      console.warn(`[markdown-loader] Failed to parse ${filename}:`, e);
    }
  }

  // Sort newest first
  articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  _cache = articles;
  return articles;
}
