import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export function ProtectedRoute() {
  const { user, carregando } = useAuth();

  if (carregando) {
    return <p>Carregando...</p>;
  }

  return user ? <Outlet /> : <Navigate to='/login' replace />;
}
