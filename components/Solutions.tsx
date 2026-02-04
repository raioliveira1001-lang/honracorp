
import React from 'react';
import {
  ChartBarIcon,
  UserGroupIcon,
  FunnelIcon,
  CursorArrowRaysIcon,
  PuzzlePieceIcon,
  RocketLaunchIcon,
  BoltIcon,
  ArrowPathIcon,
  Squares2X2Icon
} from './icons';

const solutions = [
  { name: 'Estruturação de Crescimento', Icon: ChartBarIcon },
  { name: 'Geração de Demanda Qualificada', Icon: UserGroupIcon },
  { name: 'Sistemas de Aquisição de Clientes', Icon: FunnelIcon },
  { name: 'Prospecção Ativa B2B', Icon: CursorArrowRaysIcon },
  { name: 'Growth Marketing Integrado', Icon: PuzzlePieceIcon },
  { name: 'Performance Comercial e Vendas', Icon: RocketLaunchIcon },
  { name: 'Automação de Marketing e Vendas', Icon: BoltIcon },
  { name: 'Recuperação e Retenção de Clientes', Icon: ArrowPathIcon },
  { name: 'Estruturação de Funil Completo', Icon: Squares2X2Icon },
];

const Solutions: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-purple-500 tracking-wider uppercase">
            Soluções Estratégicas
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Construímos os ativos que sua empresa precisa para crescer
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Cada solução é uma peça fundamental no seu sistema de crescimento, projetada para gerar valor real e mensurável.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution) => (
              <div
                key={solution.name}
                className="bg-gray-900 border border-gray-700/50 rounded-lg p-8 shadow-lg transform transition-transform hover:-translate-y-1 flex flex-col items-center text-center"
              >
                <div className="text-purple-500 mb-4">
                  <solution.Icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-white">{solution.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
