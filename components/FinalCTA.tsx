
import React from 'react';
import { ArrowRightIcon } from './icons';

const FinalCTA: React.FC = () => {
  return (
    <section id="cta" className="bg-[#0a0a0a] py-20 sm:py-24">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Se você quer crescimento real, com estrutura e previsibilidade, vamos conversar.
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
          Sem pressão, sem promessas vazias. Apenas uma conversa estratégica para avaliar se podemos, de fato, ajudar sua empresa a atingir o próximo nível.
        </p>
        <div className="mt-10">
          <a
            href="https://wa.me/5551993603481"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-transparent text-base font-bold rounded-md text-white bg-purple-500 hover:bg-purple-600 transition-transform transform hover:scale-105"
          >
            Falar com um estrategista
            <ArrowRightIcon className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
