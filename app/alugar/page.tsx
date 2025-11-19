import Header from '../components/Header';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';

const propertiesForRent = [
  {
    id: 1,
    title: 'Apartamento 2 Quartos',
    address: 'Vila Nova, São Paulo - SP',
    price: 'R$ 2.500/mês',
    area: '65',
    bedrooms: 2,
    bathrooms: 1,
    image: '/rent1.jpg',
    type: 'apartamento' as const,
  },
  {
    id: 2,
    title: 'Casa 3 Quartos com Garagem',
    address: 'Jardim das Flores, São Paulo - SP',
    price: 'R$ 3.800/mês',
    area: '150',
    bedrooms: 3,
    bathrooms: 2,
    image: '/rent2.jpg',
    type: 'casa' as const,
  },
  {
    id: 3,
    title: 'Apartamento Studio Mobiliado',
    address: 'Centro, Rio de Janeiro - RJ',
    price: 'R$ 1.800/mês',
    area: '35',
    bedrooms: 1,
    bathrooms: 1,
    image: '/rent3.jpg',
    type: 'apartamento' as const,
  },
  {
    id: 4,
    title: 'Casa 4 Quartos com Piscina',
    address: 'Alphaville, São Paulo - SP',
    price: 'R$ 8.500/mês',
    area: '280',
    bedrooms: 4,
    bathrooms: 3,
    image: '/rent4.jpg',
    type: 'casa' as const,
  },
  {
    id: 5,
    title: 'Apartamento 3 Quartos Vista Mar',
    address: 'Orla, Florianópolis - SC',
    price: 'R$ 4.200/mês',
    area: '120',
    bedrooms: 3,
    bathrooms: 2,
    image: '/rent5.jpg',
    type: 'apartamento' as const,
  },
  {
    id: 6,
    title: 'Loja Comercial Centro',
    address: 'Centro, Belo Horizonte - MG',
    price: 'R$ 5.000/mês',
    area: '80',
    bedrooms: 0,
    bathrooms: 1,
    image: '/rent6.jpg',
    type: 'comercial' as const,
  },
];

export default function AlugarPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Alugar Imóvel</h1>
          <p className="text-xl text-blue-100">Encontre o imóvel ideal para locação</p>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-white border-b shadow-sm py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Buscar Imóveis para Locação</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Cidade, bairro ou endereço"
                  className="md:col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                  <option>Valor Mensal</option>
                  <option>Até R$ 2.000</option>
                  <option>R$ 2.000 - R$ 4.000</option>
                  <option>R$ 4.000 - R$ 6.000</option>
                  <option>Acima de R$ 6.000</option>
                </select>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Buscar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-600">
              <span className="font-semibold text-gray-800">{propertiesForRent.length}</span> imóveis disponíveis para locação
            </p>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>Ordenar por: Relevância</option>
              <option>Menor Valor</option>
              <option>Maior Valor</option>
              <option>Maior Área</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {propertiesForRent.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Vantagens de Alugar com a Gente</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Documentação Simplificada</h3>
                  <p className="text-gray-600">Processo rápido e descomplicado para locação</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Atendimento Rápido</h3>
                  <p className="text-gray-600">Resposta em até 24 horas para suas solicitações</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Administração Profissional</h3>
                  <p className="text-gray-600">Suporte completo durante toda a locação</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Preços Competitivos</h3>
                  <p className="text-gray-600">Melhor custo-benefício do mercado</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

