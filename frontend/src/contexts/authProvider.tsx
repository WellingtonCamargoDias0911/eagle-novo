import { useEffect, useState, type ReactNode } from 'react';
import { buscarUsuario, login, logout } from '../api/auth';
import type { User } from '../types/user';
import { AuthContext } from './authContext';

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    buscarUsuario()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setCarregando(false));
  }, []);

  async function entrar(email: string, password: string) {
    setUser(await login(email, password));
  }

  async function sair() {
    try {
      await logout();
    } finally {
      setUser(null);
    }
  }

  return (
    <AuthContext value={{ user, carregando, entrar, sair }}>
      {children}
    </AuthContext>
  );
}
