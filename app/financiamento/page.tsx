'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function FinanciamentoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyValue: '',
    downPayment: '',
    financingType: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Solicitação de financiamento enviada! Nossa equipe entrará em contato em breve.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      propertyValue: '',
      downPayment: '',
      financingType: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const financingOptions = [
    {
      title: 'Financiamento Habitacional',
      description: 'SFH - Sistema Financeiro da Habitação com taxas reduzidas',
      features: ['Até 90% do valor do imóvel', 'Prazo de até 35 anos', 'Taxas a partir de 8,5% a.a.'],
    },
    {
      title: 'Financiamento Imobiliário',
      description: 'SFI - Sistema Financeiro Imobiliário para todos os perfis',
      features: ['Até 80% do valor do imóvel', 'Prazo de até 30 anos', 'Taxas competitivas'],
    },
    {
      title: 'FGTS',
      description: 'Utilize seu FGTS para comprar ou construir',
      features: ['Até 80% do saldo do FGTS', 'Sem juros', 'Amortização direta'],
    },
    {
      title: 'Minha Casa Minha Vida',
      description: 'Programa habitacional do governo federal',
      features: ['Subsídio do governo', 'Taxas reduzidas', 'Até 90% do valor'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Financiamento Imobiliário</h1>
          <p className="text-xl text-blue-100">Realize o sonho da casa própria com as melhores condições</p>
        </div>
      </section>

      {/* Financing Options */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Opções de Financiamento</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {financingOptions.map((option, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{option.title}</h3>
                <p className="text-gray-600 mb-4">{option.description}</p>
                <ul className="space-y-2">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Simule seu Financiamento</h2>
              <p className="text-gray-600 mb-8">
                Preencha o formulário abaixo e nossa equipe especializada entrará em contato para apresentar as melhores opções de financiamento para você.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Seu nome"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="propertyValue" className="block text-gray-700 font-semibold mb-2">
                    Valor do Imóvel (R$) *
                  </label>
                  <input
                    type="number"
                    id="propertyValue"
                    name="propertyValue"
                    value={formData.propertyValue}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Ex: 500000"
                  />
                </div>

                <div>
                  <label htmlFor="downPayment" className="block text-gray-700 font-semibold mb-2">
                    Entrada Disponível (R$)
                  </label>
                  <input
                    type="number"
                    id="downPayment"
                    name="downPayment"
                    value={formData.downPayment}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Ex: 100000"
                  />
                </div>

                <div>
                  <label htmlFor="financingType" className="block text-gray-700 font-semibold mb-2">
                    Tipo de Financiamento de Interesse
                  </label>
                  <select
                    id="financingType"
                    name="financingType"
                    value={formData.financingType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  >
                    <option value="">Selecione uma opção</option>
                    <option value="sfh">SFH - Sistema Financeiro da Habitação</option>
                    <option value="sfi">SFI - Sistema Financeiro Imobiliário</option>
                    <option value="fgts">FGTS</option>
                    <option value="mcmv">Minha Casa Minha Vida</option>
                    <option value="nao-sei">Não sei, preciso de orientação</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
                >
                  Solicitar Simulação
                </button>
              </form>
            </div>

            {/* Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Por que Financiar com a Gente?</h2>
              
              <div className="space-y-6 mb-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Parceiros Confiáveis
                  </h3>
                  <p className="text-gray-600">
                    Trabalhamos com os principais bancos e instituições financeiras do país, garantindo as melhores condições.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Taxas Competitivas
                  </h3>
                  <p className="text-gray-600">
                    Negociamos as melhores taxas de juros e condições de pagamento para você.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Processo Simplificado
                  </h3>
                  <p className="text-gray-600">
                    Acompanhamos todo o processo de aprovação e documentação, facilitando sua vida.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Atendimento Personalizado
                  </h3>
                  <p className="text-gray-600">
                    Nossa equipe está sempre disponível para esclarecer dúvidas e orientar você em cada etapa.
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
                <p className="text-gray-700 mb-2">
                  <strong>Dica:</strong> Quanto maior a entrada, menores serão as parcelas e os juros pagos ao longo do financiamento.
                </p>
                <p className="text-gray-700">
                  Nossa equipe pode ajudar você a encontrar a melhor estratégia de financiamento para seu perfil.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

