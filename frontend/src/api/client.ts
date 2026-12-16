import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  // nomes que o Django usa para o CSRF
  xsrfCookieName: 'csrftoken',
  xsrfHeaderName: 'X-CSRFToken',
});
