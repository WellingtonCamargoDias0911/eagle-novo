import { useEffect, useState } from 'react';
import { LoginForm } from './components/LoginForm';
import type { User } from './types/user';
import { buscarUsuario, logout } from './api/auth';
import { Button } from './components/Button';

export function App() {
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => {
    buscarUsuario()
      .then(setUser)
      .catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    try {
      await logout();
    } finally {
      setUser(null);
    }
  }

  if (user === undefined) {
    return <p>Carregando...</p>;
  }

  if (user === null) {
    return <LoginForm onLogin={setUser} />;
  }

  return (
    <>
      <h1>Olá, {user.nome_completo}!</h1>
      <Button onClick={handleLogout}>Sair</Button>
    </>
  );
}
