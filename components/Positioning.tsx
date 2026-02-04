
import React from 'react';
import { XIcon, CheckIcon } from './icons';

const weDontDo = [
  'Não vendemos tráfego',
  'Não vendemos posts',
  'Não vendemos promessas',
  'Não vendemos hype',
];

const weDo = [
  'Vendemos estrutura',
  'Vendemos processo',
  'Vendemos crescimento previsível',
  'Vendemos performance real',
];

const Positioning: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Nossa filosofia é simples: resultado ou nada.
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
            Abandonamos as métricas de vaidade e as táticas superficiais. Nosso foco é construir um sistema de crescimento robusto e integrado ao seu comercial.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-gray-800/20 border border-red-500/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-6">O que não fazemos</h3>
            <ul className="space-y-4">
              {weDontDo.map((item) => (
                <li key={item} className="flex items-start">
                  <div className="flex-shrink-0">
                    <XIcon className="w-6 h-6 text-red-400" />
                  </div>
                  <p className="ml-3 text-base text-gray-300">{item}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-800/20 border border-purple-500/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-6">O que entregamos</h3>
            <ul className="space-y-4">
              {weDo.map((item) => (
                <li key={item} className="flex items-start">
                  <div className="flex-shrink-0">
                    <CheckIcon className="w-6 h-6 text-purple-500" />
                  </div>
                  <p className="ml-3 text-base text-gray-300">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Positioning;
