import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // ejemplo: http://localhost:4000/api
});

// función para setear token
export function setAuth(token: string | null) {
  if (token?.trim()) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token.trim()}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
}

// interceptor para manejar 401
api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      setAuth(null);
      window.location.href = '/';
    }
    return Promise.reject(err);
  }
);
