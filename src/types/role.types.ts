// Enum de Roles do Sistema
export enum UserRole {
  ADMIN = 'administrador',
  COLABORADOR = 'colaborador',
  EMPRESA = 'empresa',
  CLIENTE = 'cliente',
}

// Tipo para permissões
export type Permission =
  | 'view_dashboard'
  | 'manage_users'
  | 'create_project'
  | 'edit_project'
  | 'delete_project'
  | 'view_project'
  | 'create_task'
  | 'edit_task'
  | 'delete_task'
  | 'assign_task'
  | 'view_task'
  | 'manage_team'
  | 'manage_clients'
  | 'view_reports'
  | 'system_settings';

// Mapeamento de permissões por role
export const rolePermissions: Record<UserRole, Permission[]> = {
  [UserRole.ADMIN]: [
    'view_dashboard',
    'manage_users',
    'create_project',
    'edit_project',
    'delete_project',
    'view_project',
    'create_task',
    'edit_task',
    'delete_task',
    'assign_task',
    'view_task',
    'manage_team',
    'manage_clients',
    'view_reports',
    'system_settings',
  ],
  [UserRole.COLABORADOR]: [
    'view_dashboard',
    'create_project',
    'edit_project',
    'view_project',
    'create_task',
    'edit_task',
    'view_task',
    'view_reports',
  ],
  [UserRole.EMPRESA]: [
    'view_dashboard',
    'manage_users',
    'create_project',
    'edit_project',
    'delete_project',
    'view_project',
    'create_task',
    'edit_task',
    'delete_task',
    'assign_task',
    'view_task',
    'manage_team',
    'manage_clients',
    'view_reports',
  ],
  [UserRole.CLIENTE]: [
    'view_dashboard',
    'view_project',
    'view_task',
    'view_reports',
  ],
};

// Configuração de rotas por role
export const roleDashboardRoutes: Record<UserRole, string> = {
  [UserRole.ADMIN]: '/admin/dashboard',
  [UserRole.COLABORADOR]: '/colaborador/dashboard',
  [UserRole.EMPRESA]: '/empresa/dashboard',
  [UserRole.CLIENTE]: '/cliente/dashboard',
};
