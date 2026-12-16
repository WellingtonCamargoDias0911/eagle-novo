import type { ComponentProps } from 'react';
import styles from './styles.module.css';

export function Button({ children, ...props }: ComponentProps<'button'>) {
  return (
    <button {...props} className={styles.button}>
      {children}
    </button>
  );
}
