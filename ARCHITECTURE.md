# Arquitetura do Sistema - DON Task Manager

## 🎯 Tipos de Acesso

1. **Administrador** - Acesso total ao sistema
2. **Colaborador** - Gerencia tarefas e projetos
3. **Empresa** - Gerencia colaboradores e clientes
4. **Cliente** - Visualiza projetos e tarefas

## 📁 Estrutura de Pastas Recomendada

```
src/
├── components/
│   ├── common/              # Componentes compartilhados por todos
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── SmileIcon.tsx
│   │
│   ├── layouts/             # Layouts por tipo de usuário
│   │   ├── AdminLayout.tsx
│   │   ├── ColaboradorLayout.tsx
│   │   ├── EmpresaLayout.tsx
│   │   ├── ClienteLayout.tsx
│   │   └── AuthLayout.tsx
│   │
│   └── shared/              # Componentes compartilhados entre alguns roles
│       ├── TaskCard.tsx
│       ├── ProjectCard.tsx
│       └── UserProfile.tsx
│
├── pages/
│   ├── auth/
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   │
│   ├── admin/               # Páginas exclusivas do Admin
│   │   ├── Dashboard.tsx
│   │   ├── Users.tsx
│   │   └── Settings.tsx
│   │
│   ├── colaborador/         # Páginas do Colaborador
│   │   ├── Dashboard.tsx
│   │   ├── Tasks.tsx
│   │   └── Projects.tsx
│   │
│   ├── empresa/             # Páginas da Empresa
│   │   ├── Dashboard.tsx
│   │   ├── Team.tsx
│   │   └── Clients.tsx
│   │
│   ├── cliente/             # Páginas do Cliente
│   │   ├── Dashboard.tsx
│   │   └── Projects.tsx
│   │
│   └── shared/              # Páginas compartilhadas
│       ├── Profile.tsx
│       └── Notifications.tsx
│
├── contexts/
│   ├── AuthContext.tsx      # Gerencia autenticação e role
│   └── ThemeContext.tsx
│
├── hooks/
│   ├── useAuth.ts           # Hook para acessar auth
│   ├── useRole.ts           # Hook para verificar role
│   └── usePermissions.ts    # Hook para verificar permissões
│
├── routes/
│   ├── AppRoutes.tsx        # Rotas principais
│   ├── PrivateRoute.tsx     # Componente de rota protegida
│   └── roleRoutes.ts        # Configuração de rotas por role
│
├── types/
│   ├── user.types.ts
│   ├── auth.types.ts
│   └── role.types.ts
│
└── utils/
    ├── permissions.ts       # Lógica de permissões
    └── roleConfig.ts        # Configuração de roles
```

## 🔐 Sistema de Permissões

### Enum de Roles
```typescript
enum UserRole {
  ADMIN = 'administrador',
  COLABORADOR = 'colaborador',
  EMPRESA = 'empresa',
  CLIENTE = 'cliente'
}
```

### Matriz de Permissões

| Funcionalidade | Admin | Colaborador | Empresa | Cliente |
|----------------|-------|-------------|---------|---------|
| Gerenciar Usuários | ✅ | ❌ | ✅ | ❌ |
| Criar Projetos | ✅ | ✅ | ✅ | ❌ |
| Ver Projetos | ✅ | ✅ | ✅ | ✅ |
| Criar Tarefas | ✅ | ✅ | ✅ | ❌ |
| Atribuir Tarefas | ✅ | ❌ | ✅ | ❌ |
| Ver Relatórios | ✅ | ✅ | ✅ | ✅ |
| Configurações Sistema | ✅ | ❌ | ❌ | ❌ |

## 🚀 Implementação Performática

### 1. Code Splitting por Role
```typescript
// Lazy loading de páginas por role
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const ColaboradorDashboard = lazy(() => import('./pages/colaborador/Dashboard'));
```

### 2. Context API para Auth
```typescript
// AuthContext gerencia:
- Estado de autenticação
- Informações do usuário
- Role atual
- Permissões
```

### 3. Rotas Protegidas
```typescript
<PrivateRoute 
  path="/admin/*" 
  allowedRoles={[UserRole.ADMIN]} 
  component={AdminLayout} 
/>
```

### 4. Componentes Condicionais
```typescript
// Renderização condicional baseada em role
{hasPermission('create_project') && <CreateProjectButton />}
```

## 📊 Fluxo de Autenticação

```
1. Login → Valida credenciais
2. Backend retorna: { user, role, token, permissions }
3. AuthContext armazena dados
4. Router redireciona para dashboard correto
5. PrivateRoute valida acesso a cada rota
6. Componentes verificam permissões específicas
```

## 🎨 Layouts por Role

### AdminLayout
- Sidebar completa com todas as opções
- Acesso a configurações do sistema
- Visualização de todos os usuários

### ColaboradorLayout
- Sidebar focada em tarefas e projetos
- Sem acesso a configurações
- Perfil pessoal

### EmpresaLayout
- Sidebar com gestão de equipe
- Gerenciamento de clientes
- Relatórios da empresa

### ClienteLayout
- Sidebar simplificada
- Visualização de projetos
- Comunicação com empresa

## 🔧 Próximos Passos

1. ✅ Instalar react-router-dom
2. ✅ Criar estrutura de pastas
3. ✅ Implementar AuthContext
4. ✅ Criar tipos TypeScript
5. ✅ Implementar PrivateRoute
6. ✅ Criar layouts por role
7. ✅ Configurar rotas
8. ✅ Implementar dashboards

## 💡 Boas Práticas

- **Separação de Responsabilidades**: Cada role tem sua pasta
- **Reutilização**: Componentes comuns em /common
- **Performance**: Lazy loading e code splitting
- **Segurança**: Validação de permissões no frontend E backend
- **Manutenibilidade**: Estrutura clara e documentada
- **Escalabilidade**: Fácil adicionar novos roles
