'use client';

import { useState } from 'react';

export default function Hero() {
  const [searchType, setSearchType] = useState('comprar');

  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 md:py-32">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Encontre o Imóvel dos Seus Sonhos
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-blue-100">
            Milhares de propriedades disponíveis. Sua nova casa está a um clique de distância.
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
            {/* Tabs */}
            <div className="flex space-x-2 mb-6">
              <button
                onClick={() => setSearchType('comprar')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  searchType === 'comprar'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Comprar
              </button>
              <button
                onClick={() => setSearchType('alugar')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  searchType === 'alugar'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Alugar
              </button>
            </div>

            {/* Search Form */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <input
                  type="text"
                  placeholder="Cidade, bairro ou endereço"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-800"
                />
              </div>
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-800">
                <option>Tipo de Imóvel</option>
                <option>Casa</option>
                <option>Apartamento</option>
                <option>Terreno</option>
                <option>Comercial</option>
              </select>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg">
                Buscar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

