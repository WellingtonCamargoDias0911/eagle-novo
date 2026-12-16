import { Button } from '../Button';
import { Input } from '../Input';
import styles from './styles.module.css';

export function LoginForm() {
  return (
    <main className={styles.container}>
      <form className={styles.card}>
        <h1>Eagle</h1>
        <Input label='E-mail' type='email' />
        <Input label='Senha' type='password' />
        <Button type='button'>Entrar</Button>
      </form>
    </main>
  );
}
