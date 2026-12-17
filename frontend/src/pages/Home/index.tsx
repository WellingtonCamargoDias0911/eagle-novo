import { Button } from '../../components/Button';
import { useAuth } from '../../hooks/useAuth';

export function Home() {
  const { user, sair } = useAuth();

  return (
    <>
      <h1>Olá, {user?.nome_completo}!</h1>
      <Button onClick={sair}>Sair</Button>
    </>
  );
}
