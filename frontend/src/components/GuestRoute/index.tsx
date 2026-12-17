import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export function GuestRoute() {
  const { user, carregando } = useAuth();

  if (carregando) {
    return <p>Carregando...</p>;
  }

  return user ? <Navigate to='/' replace /> : <Outlet />;
}
