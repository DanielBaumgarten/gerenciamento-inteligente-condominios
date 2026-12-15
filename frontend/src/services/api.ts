import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
});

// INTERCEPTADOR DE REQUISIÇÕES
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// INTERCEPTADOR DE RESPOSTAS
api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const url = error.config?.url || "";

      // Não interferir nas tentativas normais de login
      const requisicaoLogin = url.includes("/auth/login");

      if (status === 401 && !requisicaoLogin) {
        // Remover dados da sessão
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("usuario");

        // Evitar redirecionamentos repetidos
        if (window.location.pathname !== "/login") {
          window.location.replace(
            "/login?motivo=sessao-expirada"
          );
        }
      }
    }

    return Promise.reject(error);
  }
);