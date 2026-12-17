import { createContext } from 'react';
import type { User } from '../types/user';

export type AuthContextValue = {
  user: User | null;
  carregando: boolean;
  entrar: (email: string, password: string) => Promise<void>;
  sair: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
