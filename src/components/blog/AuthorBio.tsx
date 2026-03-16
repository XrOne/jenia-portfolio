import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import type { Author } from '../../lib/blog-data';

interface AuthorBioProps {
  author: Author;
  compact?: boolean;
}

export const AuthorBio: React.FC<AuthorBioProps> = ({ author, compact = false }) => {
  if (compact) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-gray-800 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {author.name[0]}
        </div>
        <div>
          <Link
            to={`/author/${author.slug}`}
            className="font-semibold text-gray-900 hover:text-cyan-600 transition-colors text-sm"
          >
            {author.name}
          </Link>
          <p className="text-xs text-gray-500">{author.title}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-gray-800 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
          {author.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap mb-1">
            <Link
              to={`/author/${author.slug}`}
              className="font-bold text-gray-900 hover:text-cyan-600 transition-colors"
            >
              {author.name}
            </Link>
            {author.linkedin && (
              <a
                href={author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-600 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            )}
          </div>
          <p className="text-sm font-medium text-cyan-600 mb-2">{author.title}</p>
          <p className="text-sm text-gray-600">{author.shortBio}</p>
        </div>
      </div>
    </div>
  );
};
