import { useEffect, useState } from 'react';
import { LoginForm } from './components/LoginForm';
import type { User } from './types/user';
import { buscarUsuario, logout } from './api/auth';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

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

  return (
    <Routes>
      <Route
        path='/login'
        element={
          user ? <Navigate to='/' replace /> : <LoginForm onLogin={setUser} />
        }
      />
      <Route
        path='/'
        element={
          user ? (
            <Home user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to='/login' replace />
          )
        }
      />
      <Route path='*' element={<NotFound />} />
    </Routes>
  );
}
