'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';
import { login, cadastro } from '../lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'login' | 'cadastro'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const [loginData, setLoginData] = useState({
    email: '',
    senha: '',
  });
  const [cadastroData, setCadastroData] = useState({
    nome: '',
    email: '',
    telefone: '',
    senha: '',
    confirmarSenha: '',
  });

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await login({
        email: loginData.email,
        senha: loginData.senha,
      });

      if (response.success) {
        setSuccess('Login realizado com sucesso!');
        setLoginData({ email: '', senha: '' });
        
        // Redirecionar após 1 segundo
        setTimeout(() => {
          router.push('/');
        }, 1000);
      } else {
        setError(response.message || 'Erro ao fazer login');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer login. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleCadastroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // Validação de senha
    if (cadastroData.senha !== cadastroData.confirmarSenha) {
      setError('As senhas não coincidem!');
      setLoading(false);
      return;
    }

    if (cadastroData.senha.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres!');
      setLoading(false);
      return;
    }

    try {
      const response = await cadastro({
        nome: cadastroData.nome,
        email: cadastroData.email,
        telefone: cadastroData.telefone,
        senha: cadastroData.senha,
      });

      if (response.success) {
        setSuccess('Cadastro realizado com sucesso! Você pode fazer login agora.');
        setCadastroData({
          nome: '',
          email: '',
          telefone: '',
          senha: '',
          confirmarSenha: '',
        });
        
        // Mudar para aba de login após 2 segundos
        setTimeout(() => {
          setActiveTab('login');
          setSuccess(null);
        }, 2000);
      } else {
        setError(response.message || 'Erro ao fazer cadastro');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer cadastro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCadastroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCadastroData({
      ...cadastroData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Acesso à Conta</h1>
          <p className="text-xl text-blue-100">Faça login ou crie sua conta</p>
        </div>
      </section>

      {/* Login/Cadastro Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('login')}
                  className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                    activeTab === 'login'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setActiveTab('cadastro')}
                  className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                    activeTab === 'cadastro'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Cadastro
                </button>
              </div>

              <div className="p-8">
                {/* Error Message */}
                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                {/* Success Message */}
                {success && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-600 text-sm">{success}</p>
                  </div>
                )}

                {/* Login Form */}
                {activeTab === 'login' && (
                  <form onSubmit={handleLoginSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="login-email" className="block text-gray-700 font-semibold mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="login-email"
                        name="email"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="seu@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="login-senha" className="block text-gray-700 font-semibold mb-2">
                        Senha
                      </label>
                      <input
                        type="password"
                        id="login-senha"
                        name="senha"
                        value={loginData.senha}
                        onChange={handleLoginChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="Sua senha"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-gray-600 text-sm">Lembrar-me</span>
                      </label>
                      <Link href="/recuperar-senha" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        Esqueceu a senha?
                      </Link>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                  </form>
                )}

                {/* Cadastro Form */}
                {activeTab === 'cadastro' && (
                  <form onSubmit={handleCadastroSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="cadastro-nome" className="block text-gray-700 font-semibold mb-2">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        id="cadastro-nome"
                        name="nome"
                        value={cadastroData.nome}
                        onChange={handleCadastroChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="Seu nome completo"
                      />
                    </div>

                    <div>
                      <label htmlFor="cadastro-email" className="block text-gray-700 font-semibold mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="cadastro-email"
                        name="email"
                        value={cadastroData.email}
                        onChange={handleCadastroChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="seu@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="cadastro-telefone" className="block text-gray-700 font-semibold mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        id="cadastro-telefone"
                        name="telefone"
                        value={cadastroData.telefone}
                        onChange={handleCadastroChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="(11) 99999-9999"
                      />
                    </div>

                    <div>
                      <label htmlFor="cadastro-senha" className="block text-gray-700 font-semibold mb-2">
                        Senha
                      </label>
                      <input
                        type="password"
                        id="cadastro-senha"
                        name="senha"
                        value={cadastroData.senha}
                        onChange={handleCadastroChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="Mínimo 6 caracteres"
                      />
                    </div>

                    <div>
                      <label htmlFor="cadastro-confirmar-senha" className="block text-gray-700 font-semibold mb-2">
                        Confirmar Senha
                      </label>
                      <input
                        type="password"
                        id="cadastro-confirmar-senha"
                        name="confirmarSenha"
                        value={cadastroData.confirmarSenha}
                        onChange={handleCadastroChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="Digite a senha novamente"
                      />
                    </div>

                    <div className="flex items-start">
                      <input type="checkbox" id="termos" required className="mt-1 mr-2" />
                      <label htmlFor="termos" className="text-gray-600 text-sm">
                        Eu concordo com os{' '}
                        <Link href="/termos" className="text-blue-600 hover:text-blue-700 font-medium">
                          termos e condições
                        </Link>
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Criando conta...' : 'Criar Conta'}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Ao continuar, você concorda com nossos{' '}
                <Link href="/termos" className="text-blue-600 hover:text-blue-700 font-medium">
                  Termos de Uso
                </Link>{' '}
                e{' '}
                <Link href="/privacidade" className="text-blue-600 hover:text-blue-700 font-medium">
                  Política de Privacidade
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

