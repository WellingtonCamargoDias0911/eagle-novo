import { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import type { User } from './types/user';

export function App() {
  const [user, setUser] = useState<User | null>(null);

  if (!user) {
    return <LoginForm onLogin={setUser} />;
  }

  return <h1>Olá, {user.nome_completo}!</h1>;
}
