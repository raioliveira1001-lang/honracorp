
import React from 'react';
import { ArrowRightIcon } from './icons';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#0a0a0a] overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550745165-9bc0b252726a?q=80&w=2070&auto=format&fit=crop')" }}
      ></div>
      <div className="relative z-10 py-24 sm:py-32 lg:py-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Não fazemos marketing. <br />
            <span className="text-purple-500">Criamos crescimento previsível.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg lg:text-xl text-gray-300">
            Estruturamos aquisição, vendas e retenção para empresas que querem resultado real — não likes, não métricas vazias, não promessas.
          </p>
          <div className="mt-10">
            <a
              href="https://wa.me/5551993603481"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-transparent text-base font-bold rounded-md text-white bg-purple-500 hover:bg-purple-600 transition-transform transform hover:scale-105"
            >
              Quero estruturar meu crescimento
              <ArrowRightIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
