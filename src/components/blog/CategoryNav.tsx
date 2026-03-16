import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES, type Category } from '../../lib/blog-data';

const CATEGORY_LIST: Category[] = ['ia-cinema', 'workflows', 'case-studies', 'tools', 'opinions'];

export const CategoryNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav aria-label="Catégories" className="flex flex-wrap gap-2">
      <Link
        to="/blog"
        className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-colors ${
          location.pathname === '/blog'
            ? 'bg-gray-900 text-white border-gray-900'
            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
        }`}
      >
        Tous
      </Link>
      {CATEGORY_LIST.map(cat => (
        <Link
          key={cat}
          to={`/${cat}`}
          className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-colors ${
            location.pathname === `/${cat}`
              ? 'bg-gray-900 text-white border-gray-900'
              : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
          }`}
        >
          {CATEGORIES[cat].label}
        </Link>
      ))}
    </nav>
  );
};
