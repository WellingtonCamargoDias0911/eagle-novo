import { Button } from '../../components/Button';
import type { User } from '../../types/user';

type HomeProps = {
  user: User;
  onLogout: () => void;
};

export function Home({ user, onLogout }: HomeProps) {
  return (
    <>
      <h1>Olá, {user.nome_completo}!</h1>
      <Button onClick={onLogout}>Sair</Button>
    </>
  );
}
