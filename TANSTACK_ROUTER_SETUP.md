# 🚀 TanStack Router - Setup e Configuração

## 🎯 Por que TanStack Router?

### Vantagens sobre React Router:
- ✅ **Type-safe** - Rotas 100% tipadas com TypeScript
- ✅ **Performance** - Code splitting automático
- ✅ **Search Params** - Gerenciamento de query params tipado
- ✅ **Loaders** - Carregamento de dados antes da renderização
- ✅ **File-based routing** - Rotas baseadas em arquivos (opcional)
- ✅ **Nested Layouts** - Layouts aninhados nativamente
- ✅ **Devtools** - Ferramentas de debug integradas

## 📦 Instalação

```bash
npm install @tanstack/react-router
npm install -D @tanstack/router-vite-plugin @tanstack/router-devtools
```

## 🏗️ Estrutura de Rotas com TanStack Router

```
src/
├── routes/
│   ├── __root.tsx                    # Layout raiz
│   ├── index.tsx                     # Página inicial (login)
│   │
│   ├── _auth/                        # Grupo de rotas autenticadas
│   │   ├── _auth.tsx                 # Layout para rotas autenticadas
│   │   │
│   │   ├── admin/                    # Rotas do Admin
│   │   │   ├── admin.tsx             # Layout Admin
│   │   │   ├── admin.index.tsx       # /admin (dashboard)
│   │   │   ├── admin.users.tsx       # /admin/users
│   │   │   └── admin.settings.tsx    # /admin/settings
│   │   │
│   │   ├── colaborador/              # Rotas do Colaborador
│   │   │   ├── colaborador.tsx
│   │   │   ├── colaborador.index.tsx
│   │   │   ├── colaborador.tasks.tsx
│   │   │   └── colaborador.projects.tsx
│   │   │
│   │   ├── empresa/                  # Rotas da Empresa
│   │   │   ├── empresa.tsx
│   │   │   ├── empresa.index.tsx
│   │   │   ├── empresa.team.tsx
│   │   │   └── empresa.clients.tsx
│   │   │
│   │   ├── cliente/                  # Rotas do Cliente
│   │   │   ├── cliente.tsx
│   │   │   ├── cliente.index.tsx
│   │   │   └── cliente.projects.tsx
│   │   │
│   │   └── shared/                   # Rotas compartilhadas
│   │       ├── shared.profile.tsx
│   │       └── shared.notifications.tsx
│   │
│   └── auth/                         # Rotas públicas de auth
│       ├── auth.login.tsx
│       └── auth.register.tsx
│
├── components/
├── contexts/
└── types/
```

## ⚙️ Configuração do Vite

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-vite-plugin'

export default defineConfig({
  plugins: [
    react(),
    TanStackRouterVite(), // Gera rotas automaticamente
  ],
})
```

## 🔐 Proteção de Rotas com TanStack Router

### 1. Root Route com Auth Check

```typescript
// src/routes/__root.tsx
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import type { AuthContextType } from '../types/auth.types'

interface RouterContext {
  auth: AuthContextType
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <Outlet />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  )
}
```

### 2. Layout Autenticado

```typescript
// src/routes/_auth/_auth.tsx
import { createFileRoute, redirect, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  beforeLoad: async ({ context }) => {
    const { auth } = context
    
    if (!auth.isAuthenticated) {
      throw redirect({
        to: '/auth/login',
        search: {
          redirect: location.href,
        },
      })
    }
  },
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <div>
      {/* Layout comum para rotas autenticadas */}
      <Outlet />
    </div>
  )
}
```

### 3. Rota Protegida por Role

```typescript
// src/routes/_auth/admin/admin.tsx
import { createFileRoute, redirect } from '@tanstack/react-router'
import { UserRole } from '../../../types/role.types'

export const Route = createFileRoute('/_auth/admin')({
  beforeLoad: async ({ context }) => {
    const { auth } = context
    
    // Verifica se tem o role correto
    if (!auth.hasRole(UserRole.ADMIN)) {
      throw redirect({
        to: '/unauthorized',
      })
    }
  },
  component: AdminLayout,
})

function AdminLayout() {
  return (
    <div className="flex h-screen">
      {/* Sidebar Admin */}
      <aside className="w-64 bg-gray-900">
        <nav>Admin Sidebar</nav>
      </aside>
      
      {/* Conteúdo */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
```

### 4. Dashboard Admin

```typescript
// src/routes/_auth/admin/admin.index.tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/admin/')({
  component: AdminDashboard,
})

function AdminDashboard() {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      {/* Conteúdo do dashboard */}
    </div>
  )
}
```

## 🎯 Exemplo Completo de Rota com Loader

```typescript
// src/routes/_auth/admin/admin.users.tsx
import { createFileRoute } from '@tanstack/react-router'

// Type-safe search params
type UserSearchParams = {
  page?: number
  search?: string
}

export const Route = createFileRoute('/_auth/admin/users')({
  // Validação de search params
  validateSearch: (search: Record<string, unknown>): UserSearchParams => {
    return {
      page: Number(search?.page ?? 1),
      search: (search?.search as string) || '',
    }
  },
  
  // Loader - carrega dados antes de renderizar
  loader: async ({ context, search }) => {
    const users = await fetchUsers({
      page: search.page,
      search: search.search,
    })
    return { users }
  },
  
  component: UsersPage,
})

function UsersPage() {
  const { users } = Route.useLoaderData()
  const { page, search } = Route.useSearch()
  const navigate = Route.useNavigate()
  
  return (
    <div>
      <h1>Usuários - Página {page}</h1>
      <input 
        value={search}
        onChange={(e) => navigate({ 
          search: { page: 1, search: e.target.value } 
        })}
      />
      {/* Lista de usuários */}
    </div>
  )
}
```

## 🔄 Navegação Type-Safe

```typescript
import { Link } from '@tanstack/react-router'

// Navegação tipada
<Link 
  to="/admin/users" 
  search={{ page: 1, search: '' }}
>
  Ver Usuários
</Link>

// Navegação programática
const navigate = useNavigate()
navigate({ 
  to: '/admin/users',
  search: { page: 2 }
})
```

## 📊 Estrutura de Rotas por Role

```typescript
// Rotas geradas automaticamente:

/                              → Login (público)
/auth/login                    → Login
/auth/register                 → Registro

/_auth                         → Layout autenticado (verifica auth)
  /admin                       → Layout Admin (verifica role ADMIN)
    /admin/                    → Dashboard Admin
    /admin/users               → Gerenciar Usuários
    /admin/settings            → Configurações
    
  /colaborador                 → Layout Colaborador
    /colaborador/              → Dashboard Colaborador
    /colaborador/tasks         → Tarefas
    /colaborador/projects      → Projetos
    
  /empresa                     → Layout Empresa
    /empresa/                  → Dashboard Empresa
    /empresa/team              → Equipe
    /empresa/clients           → Clientes
    
  /cliente                     → Layout Cliente
    /cliente/                  → Dashboard Cliente
    /cliente/projects          → Projetos
    
  /shared                      → Rotas compartilhadas
    /shared/profile            → Perfil
    /shared/notifications      → Notificações
```

## 🎨 Router Provider Setup

```typescript
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { routeTree } from './routeTree.gen' // Gerado automaticamente

// Criar router
const router = createRouter({
  routeTree,
  context: {
    auth: undefined!, // Será preenchido pelo AuthProvider
  },
})

// Type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

function App() {
  const auth = useAuth()
  
  return (
    <RouterProvider 
      router={router} 
      context={{ auth }} 
    />
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
```

## 🛠️ Utilitários para Rotas

```typescript
// src/utils/routeGuards.ts
import { redirect } from '@tanstack/react-router'
import { UserRole } from '../types/role.types'
import type { AuthContextType } from '../types/auth.types'

export function requireAuth(auth: AuthContextType) {
  if (!auth.isAuthenticated) {
    throw redirect({
      to: '/auth/login',
    })
  }
}

export function requireRole(auth: AuthContextType, roles: UserRole[]) {
  requireAuth(auth)
  
  if (!auth.hasRole(roles)) {
    throw redirect({
      to: '/unauthorized',
    })
  }
}

export function requirePermission(auth: AuthContextType, permission: string) {
  requireAuth(auth)
  
  if (!auth.hasPermission(permission)) {
    throw redirect({
      to: '/unauthorized',
    })
  }
}
```

## 📝 Checklist de Implementação

- [ ] Instalar TanStack Router e plugins
- [ ] Configurar Vite plugin
- [ ] Criar __root.tsx
- [ ] Criar layout _auth
- [ ] Criar rotas por role
- [ ] Implementar beforeLoad guards
- [ ] Configurar RouterProvider
- [ ] Testar navegação type-safe

## 💡 Vantagens para o Projeto DON

1. **Type Safety Total** - Erros de rota em tempo de compilação
2. **Performance** - Code splitting automático por rota
3. **DX Melhor** - Autocomplete em rotas e search params
4. **Manutenibilidade** - Estrutura clara baseada em arquivos
5. **Escalabilidade** - Fácil adicionar novas rotas e roles

Quer que eu comece a implementar com TanStack Router?
