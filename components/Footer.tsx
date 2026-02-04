
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-700/50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} HonraCorp. Todos os direitos reservados.</p>
          <p className="mt-1">Estratégia. Processo. Performance.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
