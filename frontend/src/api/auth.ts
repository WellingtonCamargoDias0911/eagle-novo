import type { User } from '../types/user';
import { api } from './client';

export async function buscarUsuario() {
  const { data } = await api.get<User>('/auth/me/');
  return data;
}

export async function login(email: string, password: string) {
  await api.post('/auth/token/', { email, password });
  return buscarUsuario();
}

export async function logout() {
  await api.post('/auth/logout/');
}
