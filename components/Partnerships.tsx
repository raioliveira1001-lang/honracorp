
import React from 'react';
import { MetaLogo, GooglePartnerPremierLogo, KommoLogo } from './icons';

const partners = [
  {
    name: 'Meta Business Partner',
    Logo: MetaLogo,
    description: 'Um selo de qualidade que garante que somos especialistas em marketing digital da Meta, altamente capacitados para ajudar as empresas a alcançar seus objetivos.',
  },
  {
    name: 'Google Partner',
    Logo: GooglePartnerPremierLogo,
    description: 'O nível mais alto de parceria com o Google. Demonstramos excelência no uso das ferramentas de marketing e publicidade do Google para gerar resultados superiores.',
  },
  {
    name: 'Kommo Certified Partner',
    Logo: KommoLogo,
    description: 'Somos parceiros certificados da Kommo, a melhor plataforma de CRM conversacional para impulsionar suas vendas e automações via WhatsApp, Instagram e outros canais.',
  },
];

const Partnerships: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-purple-500 tracking-wider uppercase">
            Parceiros Certificados
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Qualidade e Expertise Validadas pelo Mercado
          </p>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-400">
            Nossas parcerias estratégicas com as maiores plataformas do mundo garantem que sua empresa tenha acesso às melhores práticas e tecnologias de crescimento.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="bg-[#0a0a0a] border border-gray-700/50 rounded-lg p-8 shadow-lg flex flex-col items-center text-center transition-all duration-300 hover:border-purple-500/50 hover:shadow-purple-500/10"
            >
              <partner.Logo className="h-14 mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">{partner.name}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
