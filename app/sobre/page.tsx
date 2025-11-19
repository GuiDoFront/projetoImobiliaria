import Header from '../components/Header';
import Footer from '../components/Footer';

const values = [
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Confiança',
    description: 'Mais de 15 anos de experiência no mercado imobiliário, construindo relacionamentos duradouros.',
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Equipe Especializada',
    description: 'Profissionais qualificados e dedicados a encontrar a melhor solução para você.',
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Agilidade',
    description: 'Processos otimizados para garantir rapidez na negociação e fechamento de contratos.',
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Melhor Preço',
    description: 'Negociações transparentes e avaliações precisas para garantir o melhor negócio.',
  },
];

const team = [
  {
    name: 'Maria Silva',
    role: 'Diretora Comercial',
    description: '15 anos de experiência em vendas imobiliárias',
  },
  {
    name: 'João Santos',
    role: 'Especialista em Avaliações',
    description: 'Engenheiro civil com MBA em Gestão Imobiliária',
  },
  {
    name: 'Ana Costa',
    role: 'Consultora de Financiamentos',
    description: 'Especialista em crédito imobiliário e financiamentos',
  },
];

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sobre Nós</h1>
          <p className="text-xl text-blue-100">Conheça nossa história e nossa missão</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Nossa História</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Fundada em 2008, nossa imobiliária nasceu com a missão de transformar o sonho de ter um imóvel próprio em realidade. 
                Ao longo dos anos, construímos uma reputação sólida baseada em transparência, ética e excelência no atendimento.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Com mais de 15 anos de experiência no mercado, já ajudamos milhares de famílias a encontrar o lar dos seus sonhos, 
                seja para compra, venda ou locação. Nossa equipe é formada por profissionais altamente qualificados e comprometidos 
                em oferecer o melhor serviço.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Acreditamos que cada imóvel tem uma história e cada cliente merece atenção personalizada. Por isso, trabalhamos 
                com dedicação para entender suas necessidades e encontrar a solução perfeita.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Nossos Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-blue-600 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Nossa Equipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-3xl font-bold">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5.000+</div>
              <div className="text-blue-100">Imóveis Vendidos</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">3.000+</div>
              <div className="text-blue-100">Clientes Satisfeitos</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Profissionais</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

