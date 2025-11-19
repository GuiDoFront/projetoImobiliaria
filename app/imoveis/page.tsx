import Header from '../components/Header';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';

const allProperties = [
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
  {
    id: 7,
    title: 'Apartamento Compacto',
    address: 'Vila Nova, São Paulo - SP',
    price: 'R$ 450.000',
    area: '65',
    bedrooms: 2,
    bathrooms: 1,
    image: '/property7.jpg',
    type: 'apartamento' as const,
  },
  {
    id: 8,
    title: 'Casa Geminada',
    address: 'Jardim América, Campinas - SP',
    price: 'R$ 720.000',
    area: '200',
    bedrooms: 3,
    bathrooms: 2,
    image: '/property8.jpg',
    type: 'casa' as const,
  },
  {
    id: 9,
    title: 'Loja Comercial',
    address: 'Centro Comercial, Curitiba - PR',
    price: 'R$ 980.000',
    area: '120',
    bedrooms: 0,
    bathrooms: 1,
    image: '/property9.jpg',
    type: 'comercial' as const,
  },
];

export default function ImoveisPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Todos os Imóveis</h1>
          <p className="text-xl text-blue-100">Encontre o imóvel perfeito para você</p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b shadow-sm py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>Tipo de Imóvel</option>
              <option>Casa</option>
              <option>Apartamento</option>
              <option>Terreno</option>
              <option>Comercial</option>
            </select>
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>Preço</option>
              <option>Até R$ 500.000</option>
              <option>R$ 500.000 - R$ 1.000.000</option>
              <option>R$ 1.000.000 - R$ 2.000.000</option>
              <option>Acima de R$ 2.000.000</option>
            </select>
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>Localização</option>
              <option>São Paulo - SP</option>
              <option>Rio de Janeiro - RJ</option>
              <option>Belo Horizonte - MG</option>
              <option>Brasília - DF</option>
            </select>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Aplicar Filtros
            </button>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-600">
              <span className="font-semibold text-gray-800">{allProperties.length}</span> imóveis encontrados
            </p>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>Ordenar por: Relevância</option>
              <option>Menor Preço</option>
              <option>Maior Preço</option>
              <option>Maior Área</option>
              <option>Menor Área</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center space-x-2 mt-12">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              Anterior
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">1</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              2
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              3
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              Próxima
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

