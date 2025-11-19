# API Service

Este arquivo contém as funções para comunicação com a API backend.

## Configuração

1. Crie um arquivo `.env.local` na raiz do projeto
2. Adicione a variável de ambiente:

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

Substitua pela URL real da sua API.

## Endpoints Esperados

### POST /api/auth/login
**Request:**
```json
{
  "email": "usuario@email.com",
  "senha": "senha123"
}
```

**Response (sucesso):**
```json
{
  "success": true,
  "token": "jwt_token_aqui",
  "user": {
    "id": "123",
    "nome": "João Silva",
    "email": "usuario@email.com"
  }
}
```

**Response (erro):**
```json
{
  "success": false,
  "message": "Email ou senha inválidos"
}
```

### POST /api/auth/cadastro
**Request:**
```json
{
  "nome": "João Silva",
  "email": "usuario@email.com",
  "telefone": "(11) 99999-9999",
  "senha": "senha123"
}
```

**Response (sucesso):**
```json
{
  "success": true,
  "message": "Cadastro realizado com sucesso",
  "user": {
    "id": "123",
    "nome": "João Silva",
    "email": "usuario@email.com"
  }
}
```

**Response (erro):**
```json
{
  "success": false,
  "message": "Email já cadastrado"
}
```

## Funções Disponíveis

- `login(credentials)` - Faz login e salva o token no localStorage
- `cadastro(data)` - Cria uma nova conta
- `logout()` - Remove token e dados do usuário
- `isAuthenticated()` - Verifica se o usuário está autenticado
- `getCurrentUser()` - Retorna os dados do usuário atual

