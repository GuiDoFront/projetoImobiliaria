import PropertyCard from './PropertyCard';

const properties = [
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

export default function FeaturedProperties() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Imóveis em Destaque
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Descubra as melhores oportunidades do mercado imobiliário
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg">
            Ver Todos os Imóveis
          </button>
        </div>
      </div>
    </section>
  );
}

