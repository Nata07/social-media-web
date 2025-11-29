# 🔄 TanStack Query + MSW (Mock Service Worker)

## 🎯 Por que TanStack Query?

### Vantagens:
- ✅ **Cache Inteligente** - Gerencia cache automaticamente
- ✅ **Refetch Automático** - Atualiza dados quando necessário
- ✅ **Loading/Error States** - Estados de carregamento prontos
- ✅ **Mutations** - Gerencia POST/PUT/DELETE facilmente
- ✅ **Optimistic Updates** - UI atualiza antes da resposta
- ✅ **Devtools** - Debug visual de queries
- ✅ **Integração Perfeita** - Funciona perfeitamente com TanStack Router

## 📦 Instalação

```bash
# TanStack Query
npm install @tanstack/react-query
npm install -D @tanstack/react-query-devtools

# MSW (Mock Service Worker) - Para mocks
npm install -D msw
```

## 🎭 MSW - Mock Service Worker

### O que é MSW?
Mock Service Worker intercepta requisições HTTP e retorna dados mockados, **simulando um backend real** sem precisar de servidor!

### Vantagens:
- ✅ Funciona como um backend real
- ✅ Não precisa mudar código quando backend estiver pronto
- ✅ Testa fluxos completos
- ✅ Simula delays, erros, etc.

## 🏗️ Estrutura de Pastas

```
src/
├── api/
│   ├── client.ts              # Axios/Fetch configurado
│   ├── queries/               # React Query hooks
│   │   ├── useAuth.ts
│   │   ├── useUsers.ts
│   │   ├── useProjects.ts
│   │   └── useTasks.ts
│   └── mutations/             # Mutations
│       ├── useCreateProject.ts
│       └── useUpdateTask.ts
│
├── mocks/
│   ├── browser.ts             # MSW browser setup
│   ├── handlers/              # Request handlers
│   │   ├── auth.handlers.ts
│   │   ├── users.handlers.ts
│   │   ├── projects.handlers.ts
│   │   └── tasks.handlers.ts
│   └── data/                  # Dados mockados
│       ├── users.mock.ts
│       ├── projects.mock.ts
│       └── tasks.mock.ts
│
└── types/
    ├── api.types.ts
    └── ...
```

## ⚙️ Configuração do MSW

### 1. Inicializar MSW

```bash
npx msw init public/ --save
```

### 2. Criar Browser Instance

```typescript
// src/mocks/browser.ts
import { setupWorker } from 'msw/browser'
import { authHandlers } from './handlers/auth.handlers'
import { usersHandlers } from './handlers/users.handlers'
import { projectsHandlers } from './handlers/projects.handlers'
import { tasksHandlers } from './handlers/tasks.handlers'

export const worker = setupWorker(
  ...authHandlers,
  ...usersHandlers,
  ...projectsHandlers,
  ...tasksHandlers,
)
```

### 3. Dados Mockados

```typescript
// src/mocks/data/users.mock.ts
import { UserRole } from '../../types/role.types'
import type { User } from '../../types/auth.types'

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@don.com',
    role: UserRole.ADMIN,
    avatar: 'https://i.pravatar.cc/150?img=1',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'João Colaborador',
    email: 'joao@don.com',
    role: UserRole.COLABORADOR,
    avatar: 'https://i.pravatar.cc/150?img=2',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    name: 'Maria Empresa',
    email: 'maria@empresa.com',
    role: UserRole.EMPRESA,
    avatar: 'https://i.pravatar.cc/150?img=3',
    createdAt: new Date('2024-02-01'),
  },
  {
    id: '4',
    name: 'Carlos Cliente',
    email: 'carlos@cliente.com',
    role: UserRole.CLIENTE,
    avatar: 'https://i.pravatar.cc/150?img=4',
    createdAt: new Date('2024-02-15'),
  },
]

// Simular "banco de dados" em memória
let users = [...mockUsers]

export const getUsersDB = () => users
export const addUserDB = (user: User) => users.push(user)
export const updateUserDB = (id: string, data: Partial<User>) => {
  const index = users.findIndex(u => u.id === id)
  if (index !== -1) {
    users[index] = { ...users[index], ...data }
  }
}
export const deleteUserDB = (id: string) => {
  users = users.filter(u => u.id !== id)
}
```

### 4. Handlers de Requisições

```typescript
// src/mocks/handlers/auth.handlers.ts
import { http, HttpResponse, delay } from 'msw'
import { mockUsers } from '../data/users.mock'

export const authHandlers = [
  // POST /api/auth/login
  http.post('/api/auth/login', async ({ request }) => {
    await delay(800) // Simula delay de rede
    
    const { email, password } = await request.json() as { email: string; password: string }
    
    // Simular validação (qualquer senha funciona para demo)
    const user = mockUsers.find(u => u.email === email)
    
    if (!user) {
      return HttpResponse.json(
        { message: 'Usuário não encontrado' },
        { status: 404 }
      )
    }
    
    // Simular erro de senha (se senha for "wrong")
    if (password === 'wrong') {
      return HttpResponse.json(
        { message: 'Senha incorreta' },
        { status: 401 }
      )
    }
    
    // Sucesso
    return HttpResponse.json({
      user,
      token: `mock-jwt-token-${user.id}`,
    })
  }),
  
  // POST /api/auth/logout
  http.post('/api/auth/logout', async () => {
    await delay(300)
    return HttpResponse.json({ message: 'Logout realizado' })
  }),
  
  // GET /api/auth/me
  http.get('/api/auth/me', async ({ request }) => {
    await delay(500)
    
    const token = request.headers.get('Authorization')
    
    if (!token) {
      return HttpResponse.json(
        { message: 'Não autenticado' },
        { status: 401 }
      )
    }
    
    // Extrair ID do token mock
    const userId = token.replace('Bearer mock-jwt-token-', '')
    const user = mockUsers.find(u => u.id === userId)
    
    if (!user) {
      return HttpResponse.json(
        { message: 'Usuário não encontrado' },
        { status: 404 }
      )
    }
    
    return HttpResponse.json({ user })
  }),
]
```

```typescript
// src/mocks/handlers/users.handlers.ts
import { http, HttpResponse, delay } from 'msw'
import { getUsersDB, addUserDB, updateUserDB, deleteUserDB } from '../data/users.mock'

export const usersHandlers = [
  // GET /api/users
  http.get('/api/users', async ({ request }) => {
    await delay(600)
    
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page')) || 1
    const limit = Number(url.searchParams.get('limit')) || 10
    const search = url.searchParams.get('search') || ''
    
    let users = getUsersDB()
    
    // Filtrar por busca
    if (search) {
      users = users.filter(u => 
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
      )
    }
    
    // Paginação
    const start = (page - 1) * limit
    const end = start + limit
    const paginatedUsers = users.slice(start, end)
    
    return HttpResponse.json({
      users: paginatedUsers,
      total: users.length,
      page,
      totalPages: Math.ceil(users.length / limit),
    })
  }),
  
  // GET /api/users/:id
  http.get('/api/users/:id', async ({ params }) => {
    await delay(400)
    
    const user = getUsersDB().find(u => u.id === params.id)
    
    if (!user) {
      return HttpResponse.json(
        { message: 'Usuário não encontrado' },
        { status: 404 }
      )
    }
    
    return HttpResponse.json({ user })
  }),
  
  // POST /api/users
  http.post('/api/users', async ({ request }) => {
    await delay(700)
    
    const userData = await request.json()
    const newUser = {
      ...userData,
      id: String(Date.now()),
      createdAt: new Date(),
    }
    
    addUserDB(newUser)
    
    return HttpResponse.json({ user: newUser }, { status: 201 })
  }),
  
  // PUT /api/users/:id
  http.put('/api/users/:id', async ({ params, request }) => {
    await delay(600)
    
    const userData = await request.json()
    updateUserDB(params.id as string, userData)
    
    const updatedUser = getUsersDB().find(u => u.id === params.id)
    
    return HttpResponse.json({ user: updatedUser })
  }),
  
  // DELETE /api/users/:id
  http.delete('/api/users/:id', async ({ params }) => {
    await delay(500)
    
    deleteUserDB(params.id as string)
    
    return HttpResponse.json({ message: 'Usuário deletado' })
  }),
]
```

## 🔄 React Query Setup

### 1. Query Client

```typescript
// src/api/client.ts
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

// Axios ou Fetch configurado
export const api = {
  get: async (url: string) => {
    const token = localStorage.getItem('token')
    const response = await fetch(url, {
      headers: {
        'Authorization': token ? `Bearer ${token}` : '',
      },
    })
    if (!response.ok) throw new Error('Request failed')
    return response.json()
  },
  
  post: async (url: string, data: any) => {
    const token = localStorage.getItem('token')
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Request failed')
    return response.json()
  },
  
  // put, delete, etc...
}
```

### 2. Custom Hooks

```typescript
// src/api/queries/useUsers.ts
import { useQuery } from '@tanstack/react-query'
import { api } from '../client'

interface UseUsersParams {
  page?: number
  limit?: number
  search?: string
}

export function useUsers(params: UseUsersParams = {}) {
  return useQuery({
    queryKey: ['users', params],
    queryFn: async () => {
      const searchParams = new URLSearchParams({
        page: String(params.page || 1),
        limit: String(params.limit || 10),
        search: params.search || '',
      })
      
      return api.get(`/api/users?${searchParams}`)
    },
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: ['users', id],
    queryFn: () => api.get(`/api/users/${id}`),
    enabled: !!id, // Só executa se tiver ID
  })
}
```

```typescript
// src/api/mutations/useCreateUser.ts
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../client'

export function useCreateUser() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (userData: any) => api.post('/api/users', userData),
    
    onSuccess: () => {
      // Invalida cache para refetch
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}
```

## 🎯 Uso nos Componentes

```typescript
// Exemplo: Página de Usuários
import { useUsers } from '../api/queries/useUsers'
import { useCreateUser } from '../api/mutations/useCreateUser'

function UsersPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  
  // Query
  const { data, isLoading, error } = useUsers({ page, search })
  
  // Mutation
  const createUser = useCreateUser()
  
  const handleCreate = async (userData: any) => {
    try {
      await createUser.mutateAsync(userData)
      alert('Usuário criado!')
    } catch (error) {
      alert('Erro ao criar usuário')
    }
  }
  
  if (isLoading) return <div>Carregando...</div>
  if (error) return <div>Erro ao carregar usuários</div>
  
  return (
    <div>
      <h1>Usuários</h1>
      
      <input 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar..."
      />
      
      {data.users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
      
      <button onClick={() => setPage(p => p - 1)}>Anterior</button>
      <button onClick={() => setPage(p => p + 1)}>Próxima</button>
    </div>
  )
}
```

## 🚀 Setup no Main

```typescript
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { queryClient } from './api/client'
import App from './App'

// Iniciar MSW em desenvolvimento
if (import.meta.env.DEV) {
  const { worker } = await import('./mocks/browser')
  await worker.start({
    onUnhandledRequest: 'bypass', // Ignora requisições não mockadas
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
)
```

## 📊 Fluxo Completo

```
1. Componente chama useUsers()
   ↓
2. React Query verifica cache
   ↓
3. Se não tem cache, faz fetch('/api/users')
   ↓
4. MSW intercepta a requisição
   ↓
5. Handler retorna dados mockados
   ↓
6. React Query armazena no cache
   ↓
7. Componente recebe os dados
```

## 🎭 Simular Cenários

```typescript
// Simular erro de rede
http.get('/api/users', () => {
  return HttpResponse.error()
})

// Simular timeout
http.get('/api/users', async () => {
  await delay(10000) // 10 segundos
  return HttpResponse.json({ users: [] })
})

// Simular erro 500
http.get('/api/users', () => {
  return HttpResponse.json(
    { message: 'Internal Server Error' },
    { status: 500 }
  )
})
```

## ✅ Vantagens dessa Abordagem

1. **Desenvolvimento Independente** - Não precisa de backend
2. **Testes Realistas** - Simula delays, erros, paginação
3. **Fácil Transição** - Quando backend estiver pronto, só trocar a URL
4. **Cache Inteligente** - React Query gerencia tudo
5. **DevTools** - Debug visual de queries e mocks

## 📝 Checklist

- [ ] Instalar TanStack Query e MSW
- [ ] Inicializar MSW (npx msw init)
- [ ] Criar dados mockados
- [ ] Criar handlers
- [ ] Configurar QueryClient
- [ ] Criar custom hooks
- [ ] Iniciar MSW no main.tsx
- [ ] Testar fluxos completos

Quer que eu implemente tudo isso? Posso começar pelos mocks de autenticação!
