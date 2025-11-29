# 🚀 Guia de Implementação - Sistema Multi-Role

## 📦 Dependências Necessárias

```bash
npm install react-router-dom
```

## 🏗️ Estrutura de Implementação

### Fase 1: Fundação (Prioridade Alta)

#### 1.1 Criar estrutura de pastas
```
src/
├── components/common/
├── contexts/
├── hooks/
├── pages/auth/
├── routes/
└── types/
```

#### 1.2 Tipos já criados ✅
- `role.types.ts` - Roles e permissões
- `auth.types.ts` - Tipos de autenticação

### Fase 2: Autenticação

#### 2.1 AuthContext
Criar `src/contexts/AuthContext.tsx`:
- Gerencia estado de autenticação
- Fornece funções de login/logout
- Verifica permissões
- Armazena dados do usuário

#### 2.2 Hooks Personalizados
- `useAuth()` - Acessa contexto de auth
- `usePermissions()` - Verifica permissões
- `useRole()` - Verifica role do usuário

### Fase 3: Rotas

#### 3.1 PrivateRoute Component
Componente que:
- Verifica se usuário está autenticado
- Valida se tem o role necessário
- Redireciona para login se não autorizado

#### 3.2 Configuração de Rotas
```typescript
/admin/*          → AdminLayout (só ADMIN)
/colaborador/*    → ColaboradorLayout (só COLABORADOR)
/empresa/*        → EmpresaLayout (só EMPRESA)
/cliente/*        → ClienteLayout (só CLIENTE)
/shared/*         → Rotas compartilhadas
```

### Fase 4: Layouts

Criar 4 layouts principais:
1. **AdminLayout** - Sidebar completa
2. **ColaboradorLayout** - Sidebar focada em tarefas
3. **EmpresaLayout** - Sidebar gestão
4. **ClienteLayout** - Sidebar simplificada

### Fase 5: Páginas

#### Páginas por Role:

**Admin:**
- Dashboard com métricas gerais
- Gerenciamento de usuários
- Configurações do sistema

**Colaborador:**
- Dashboard de tarefas
- Lista de projetos
- Calendário

**Empresa:**
- Dashboard da empresa
- Gestão de equipe
- Gestão de clientes
- Relatórios

**Cliente:**
- Dashboard de projetos
- Visualização de tarefas
- Comunicação

## 🎯 Exemplo de Uso

### 1. Login Flow
```typescript
// Usuario faz login
await login({ email, password });

// Backend retorna:
{
  user: { id, name, email, role: 'administrador' },
  token: 'jwt-token'
}

// AuthContext armazena e redireciona para:
// /admin/dashboard (se ADMIN)
// /colaborador/dashboard (se COLABORADOR)
// etc...
```

### 2. Proteção de Rotas
```typescript
<PrivateRoute 
  path="/admin/*" 
  allowedRoles={['administrador']}
>
  <AdminLayout />
</PrivateRoute>
```

### 3. Verificação de Permissões
```typescript
// Em qualquer componente
const { hasPermission } = useAuth();

{hasPermission('create_project') && (
  <button>Criar Projeto</button>
)}
```

## 📊 Fluxo de Dados

```
Login
  ↓
AuthContext (armazena user + role)
  ↓
Router (redireciona para dashboard correto)
  ↓
Layout (renderiza sidebar baseado no role)
  ↓
Páginas (verificam permissões específicas)
```

## 🔐 Segurança

### Frontend
- Validação de roles nas rotas
- Verificação de permissões nos componentes
- Token JWT no header das requisições

### Backend (Recomendado)
- Validação de token em todas as rotas
- Verificação de permissões no servidor
- Rate limiting
- CORS configurado

## 🎨 Componentes Compartilhados

### Quando Compartilhar?
- **Button, Input, Modal** → `/components/common/`
- **TaskCard, ProjectCard** → `/components/shared/`
- **Sidebar específica** → Dentro do Layout

### Quando Separar?
- Funcionalidades exclusivas de um role
- Layouts completamente diferentes
- Lógica de negócio específica

## 📝 Checklist de Implementação

### Setup Inicial
- [ ] Instalar react-router-dom
- [ ] Criar estrutura de pastas
- [ ] Mover Login.tsx para pages/auth/

### Autenticação
- [ ] Criar AuthContext
- [ ] Criar hooks (useAuth, usePermissions)
- [ ] Implementar login/logout
- [ ] Armazenar token (localStorage ou cookie)

### Rotas
- [ ] Criar PrivateRoute component
- [ ] Configurar rotas principais
- [ ] Implementar redirecionamento por role

### Layouts
- [ ] Criar AdminLayout
- [ ] Criar ColaboradorLayout
- [ ] Criar EmpresaLayout
- [ ] Criar ClienteLayout

### Páginas
- [ ] Dashboard Admin
- [ ] Dashboard Colaborador
- [ ] Dashboard Empresa
- [ ] Dashboard Cliente

### Componentes
- [ ] Mover SmileIcon para components/common/
- [ ] Criar componentes compartilhados
- [ ] Criar componentes específicos

## 🚀 Próximos Passos Recomendados

1. **Agora**: Instalar react-router-dom
2. **Depois**: Criar AuthContext
3. **Em seguida**: Implementar rotas básicas
4. **Por fim**: Criar layouts e páginas

## 💡 Dicas de Performance

- Use `React.lazy()` para code splitting
- Implemente `Suspense` com fallback
- Cache de dados com React Query (opcional)
- Memoização de componentes pesados
- Virtual scrolling para listas grandes

## 🎓 Exemplo Prático

```typescript
// App.tsx
<AuthProvider>
  <Router>
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route path="/admin/*" element={
        <PrivateRoute allowedRoles={['administrador']}>
          <AdminLayout />
        </PrivateRoute>
      } />
      
      {/* Outras rotas... */}
    </Routes>
  </Router>
</AuthProvider>
```

Quer que eu comece a implementar alguma parte específica?
