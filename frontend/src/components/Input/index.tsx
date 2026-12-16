import { useId, type ComponentProps } from 'react';
import styles from './styles.module.css';

type InputProps = ComponentProps<'input'> & {
  label: string;
};

export function Input({ label, ...props }: InputProps) {
  const id = useId();

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input {...props} id={id} className={styles.input} />
    </div>
  );
}
