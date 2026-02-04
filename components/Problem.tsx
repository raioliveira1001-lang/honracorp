
import React from 'react';
import { XIcon } from './icons';

const problems = [
  'Leads sem qualidade',
  'Vendas instáveis',
  'Dependência de indicação',
  'Marketing desconectado de vendas',
  'Falta de processo',
  'Falta de previsibilidade',
  'Falta de estrutura comercial',
  'Orçamento sem retorno claro',
];

const Problem: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-purple-500 tracking-wider uppercase">
            O Fim da Incerteza
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Sua empresa enfrenta algum destes desafios?
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Se o crescimento parece aleatório e o marketing é uma caixa preta, você não está sozinho. A maioria das empresas opera sem um sistema de aquisição real.
          </p>
        </div>
        <div className="mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {problems.map((problem) => (
              <div
                key={problem}
                className="bg-[#0a0a0a] border border-gray-700/50 rounded-lg p-6 text-center flex flex-col items-center justify-center"
              >
                <XIcon className="w-8 h-8 text-red-500 mb-4" />
                <p className="font-semibold text-white">{problem}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
