import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CATEGORIES, type Category } from '../../lib/blog-data';

const NAV_CATEGORIES: Category[] = ['ia-cinema', 'workflows', 'case-studies', 'tools', 'opinions'];

export const BlogNavbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-black text-xl tracking-tighter text-gray-900 hover:text-cyan-600 transition-colors">
            JENIAL<span className="text-cyan-500">.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/blog"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                location.pathname === '/blog'
                  ? 'text-cyan-600 bg-cyan-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Blog
            </Link>
            {NAV_CATEGORIES.map(cat => (
              <Link
                key={cat}
                to={`/${cat}`}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  location.pathname === `/${cat}`
                    ? 'text-cyan-600 bg-cyan-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {CATEGORIES[cat].label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <Link
              to="/about"
              className="hidden md:inline-flex text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              À propos
            </Link>
            <Link
              to="/"
              className="hidden md:inline-flex items-center px-3 py-1.5 text-xs font-mono font-semibold bg-gray-900 text-white rounded hover:bg-cyan-600 transition-colors"
            >
              ← Portfolio
            </Link>
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100 mt-1">
            <nav className="flex flex-col gap-1 pt-3">
              <Link
                to="/blog"
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-md"
                onClick={() => setMobileOpen(false)}
              >
                Tous les articles
              </Link>
              {NAV_CATEGORIES.map(cat => (
                <Link
                  key={cat}
                  to={`/${cat}`}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-md"
                  onClick={() => setMobileOpen(false)}
                >
                  {CATEGORIES[cat].label}
                </Link>
              ))}
              <Link
                to="/about"
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-md"
                onClick={() => setMobileOpen(false)}
              >
                À propos
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
