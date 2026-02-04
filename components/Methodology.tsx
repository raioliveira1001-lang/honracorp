
import React from 'react';

const methodologySteps = [
  { name: 'Diagnóstico Estratégico', description: 'Mergulho profundo no seu negócio, mercado e clientes para identificar as alavancas de crescimento.' },
  { name: 'Mapeamento da Jornada do Cliente', description: 'Entendemos cada ponto de contato para criar uma experiência de compra coesa e eficaz.' },
  { name: 'Estruturação de Aquisição', description: 'Construção de canais de aquisição de clientes, sejam eles inbound ou outbound.' },
  { name: 'Estruturação Comercial', description: 'Alinhamento fino entre marketing e vendas para garantir que nenhum lead seja desperdiçado.' },
  { name: 'Otimização Contínua', description: 'Testes e melhorias constantes para maximizar o retorno sobre o investimento.' },
  { name: 'Escala com Previsibilidade', description: 'Transformamos o crescimento de uma aposta em uma ciência previsível.' },
];

const Methodology: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
             <div className="text-center">
                <h2 className="text-base font-semibold text-purple-500 tracking-wider uppercase">
                  Nossa Metodologia
                </h2>
                <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  O Sistema de Crescimento Previsível
                </p>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                  Não acreditamos em fórmulas mágicas. Acreditamos em um processo robusto, testado e adaptado à realidade da sua empresa.
                </p>
              </div>
              <div className="mt-12 space-y-10">
                {methodologySteps.map((step, index) => (
                  <div key={step.name} className="flex">
                    <div className="flex-shrink-0">
                      <span className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-500 text-white font-bold text-xl">
                        {index + 1}
                      </span>
                    </div>
                    <div className="ml-4 text-left">
                      <h3 className="text-lg font-bold text-white">{step.name}</h3>
                      <p className="mt-1 text-base text-gray-400">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
