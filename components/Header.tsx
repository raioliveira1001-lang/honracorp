
import React from 'react';
import { ArrowRightIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="/" aria-label="HonraCorp Home" className="text-2xl font-bold text-white tracking-tight">
              HonraCorp
            </a>
          </div>
          <div className="hidden md:block">
            <a
              href="https://wa.me/5551993603481"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-transparent text-sm font-semibold rounded-md text-gray-900 bg-gray-100 hover:bg-white transition-colors"
            >
              Falar com um estrategista
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
