import axios, { type InternalAxiosRequestConfig } from 'axios';

export const api = axios.create({
  baseURL: '/api',
  // nomes que o Django usa para o CSRF
  xsrfCookieName: 'csrftoken',
  xsrfHeaderName: 'X-CSRFToken',
});

type RequisicaoComTentativa = InternalAxiosRequestConfig & {
  jaTentou?: boolean;
};

let renovacao: Promise<unknown> | null = null;

api.interceptors.response.use(undefined, async error => {
  const config: RequisicaoComTentativa | undefined = error.config;
  const ehRotaDeAutenticacao = config?.url?.startsWith('/auth/token/');

  if (
    error.response?.status !== 401 ||
    !config ||
    config.jaTentou ||
    ehRotaDeAutenticacao
  ) {
    throw error;
  }

  config.jaTentou = true;
  renovacao ??= api.post('/auth/token/refresh/').finally(() => {
    renovacao = null;
  });

  await renovacao;
  return api(config);
});
