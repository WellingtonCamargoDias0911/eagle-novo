import { isAxiosError } from 'axios';
import { useState, type SubmitEvent } from 'react';
import { login } from '../../api/auth';
import type { User } from '../../types/user';
import { Button } from '../Button';
import { Input } from '../Input';
import styles from './styles.module.css';

type LoginFormProps = {
  onLogin: (user: User) => void;
};

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      onLogin(await login(email.trim(), password));
    } catch (error) {
      const status = isAxiosError(error) ? error.response?.status : undefined;
      setErro(
        status === 401
          ? 'E-mail ou senha incorretos.'
          : 'Não foi possível entrar. Verifique se o servidor está ligado.',
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className={styles.container}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1>Eagle</h1>
        {erro && (
          <p className={styles.error} role='alert'>
            {erro}
          </p>
        )}
        <Input
          label='E-mail'
          type='email'
          required
          value={email}
          onChange={event => setEmail(event.target.value)}
        />
        <Input
          label='Senha'
          type='password'
          required
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
        <Button type='submit' disabled={carregando}>
          {carregando ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>
    </main>
  );
}
