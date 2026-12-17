import { Route, Routes } from 'react-router-dom';
import { GuestRoute } from './components/GuestRoute';
import { LoginForm } from './components/LoginForm';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path='/login' element={<LoginForm />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path='/' element={<Home />} />
      </Route>

      <Route path='*' element={<NotFound />} />
    </Routes>
  );
}
