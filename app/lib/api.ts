// Configuração da API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// Tipos
export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: {
    id: string;
    nome: string;
    email: string;
  };
}

export interface CadastroRequest {
  nome: string;
  email: string;
  telefone: string;
  senha: string;
}

export interface CadastroResponse {
  success: boolean;
  message?: string;
  user?: {
    id: string;
    nome: string;
    email: string;
  };
}

// Função para fazer requisições
async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // Adicionar token se existir
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Erro ao processar requisição');
    }

    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Erro desconhecido ao fazer requisição');
  }
}

// Função de Login
export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  try {
    const response = await fetchAPI<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    // Salvar token se existir
    if (response.token && typeof window !== 'undefined') {
      localStorage.setItem('token', response.token);
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
      }
    }

    return response;
  } catch (error) {
    throw error;
  }
}

// Função de Cadastro
export async function cadastro(data: CadastroRequest): Promise<CadastroResponse> {
  try {
    const response = await fetchAPI<CadastroResponse>('/auth/cadastro', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    return response;
  } catch (error) {
    throw error;
  }
}

// Função para fazer logout
export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

// Função para verificar se está autenticado
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('token');
}

// Função para obter usuário atual
export function getCurrentUser() {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

