import Header from '../components/Header';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';

const propertiesForSale = [
  {
    id: 1,
    title: 'Casa Moderna com Piscina',
    address: 'Jardim das Flores, São Paulo - SP',
    price: 'R$ 850.000',
    area: '280',
    bedrooms: 4,
    bathrooms: 3,
    image: '/property1.jpg',
    type: 'casa' as const,
  },
  {
    id: 2,
    title: 'Apartamento Luxo Centro',
    address: 'Centro, Rio de Janeiro - RJ',
    price: 'R$ 1.200.000',
    area: '150',
    bedrooms: 3,
    bathrooms: 2,
    image: '/property2.jpg',
    type: 'apartamento' as const,
  },
  {
    id: 3,
    title: 'Casa de Campo',
    address: 'Zona Rural, Belo Horizonte - MG',
    price: 'R$ 650.000',
    area: '350',
    bedrooms: 5,
    bathrooms: 4,
    image: '/property3.jpg',
    type: 'casa' as const,
  },
  {
    id: 4,
    title: 'Apartamento Vista Mar',
    address: 'Orla, Florianópolis - SC',
    price: 'R$ 2.100.000',
    area: '180',
    bedrooms: 3,
    bathrooms: 3,
    image: '/property4.jpg',
    type: 'apartamento' as const,
  },
  {
    id: 5,
    title: 'Terreno Comercial',
    address: 'Avenida Principal, Brasília - DF',
    price: 'R$ 1.500.000',
    area: '500',
    bedrooms: 0,
    bathrooms: 0,
    image: '/property5.jpg',
    type: 'terreno' as const,
  },
  {
    id: 6,
    title: 'Casa Térrea Acabamento Premium',
    address: 'Alphaville, São Paulo - SP',
    price: 'R$ 1.800.000',
    area: '320',
    bedrooms: 4,
    bathrooms: 4,
    image: '/property6.jpg',
    type: 'casa' as const,
  },
];

export default function ComprarPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Comprar Imóvel</h1>
          <p className="text-xl text-blue-100">Encontre o imóvel perfeito para compra</p>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-white border-b shadow-sm py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Buscar Imóveis para Compra</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Cidade, bairro ou endereço"
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                  <option>Tipo de Imóvel</option>
                  <option>Casa</option>
                  <option>Apartamento</option>
                  <option>Terreno</option>
                  <option>Comercial</option>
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
              <span className="font-semibold text-gray-800">{propertiesForSale.length}</span> imóveis disponíveis para compra
            </p>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>Ordenar por: Relevância</option>
              <option>Menor Preço</option>
              <option>Maior Preço</option>
              <option>Maior Área</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {propertiesForSale.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Por que Comprar com a Gente?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Segurança Total</h3>
                <p className="text-gray-600">Documentação verificada e processo 100% seguro</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Melhor Preço</h3>
                <p className="text-gray-600">Negociação transparente e avaliação precisa</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Processo Rápido</h3>
                <p className="text-gray-600">Agilidade na documentação e fechamento</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

