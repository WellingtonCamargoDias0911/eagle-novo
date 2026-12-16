export type User = {
  id: number;
  email: string;
  nome_completo: string;
  role: 'GESTOR' | 'ASSESSOR' | 'BACKOFFICE';
};
