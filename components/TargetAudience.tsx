
import React from 'react';
import { CheckIcon } from './icons';

const whoIsItFor = [
  'Empresas que querem crescer de forma estruturada.',
  'Empresas com orçamento real para investir em crescimento.',
  'Empresas que buscam uma parceria de longo prazo.',
  'Empresas que valorizam processo, dados e estratégia.',
  'Empresas que querem previsibilidade em suas vendas.',
  'Empresas cansadas de marketing superficial e sem resultados.',
];

const TargetAudience: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="order-last lg:order-first">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Para quem é a HonraCorp?
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Não somos para todos. Somos para empresas que levam o crescimento a sério e estão prontas para construir um futuro sólido, baseado em estrutura e performance, não em sorte.
            </p>
             <div className="mt-8 space-y-6">
              {whoIsItFor.map((item) => (
                <div key={item} className="flex items-start">
                  <div className="flex-shrink-0">
                    <CheckIcon className="w-7 h-7 text-purple-500" />
                  </div>
                  <p className="ml-4 text-lg text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img 
              className="w-full h-full object-cover rounded-lg shadow-2xl" 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1784&auto=format&fit=crop" 
              alt="Equipe de negócios colaborando em um ambiente moderno e tecnológico."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
