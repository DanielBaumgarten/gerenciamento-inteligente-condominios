import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { api } from "../services/api";

type Perfil = "MORADOR" | "SINDICO";

interface ProtectedRouteProps {
  perfil: Perfil;
  children: ReactNode;
}

interface SessaoResponse {
  userId: number;
  perfil: Perfil;
}

export default function ProtectedRoute({
  perfil,
  children,
}: ProtectedRouteProps) {
  const [carregando, setCarregando] = useState(true);
  const [perfilAtual, setPerfilAtual] = useState<Perfil | null>(null);
  const [sessaoValida, setSessaoValida] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function validarSessao() {
      const token = sessionStorage.getItem("token");

      if (!token) {
        if (ativo) {
          setSessaoValida(false);
          setCarregando(false);
        }
        return;
      }

      try {
        const resposta = await api.get<SessaoResponse>("/auth/me");

        const { userId, perfil: perfilRetornado } = resposta.data;

        const perfilValido =
          perfilRetornado === "MORADOR" ||
          perfilRetornado === "SINDICO";

        const idValido =
          Number.isSafeInteger(userId) && userId > 0;

        if (ativo) {
          if (perfilValido && idValido) {
            setPerfilAtual(perfilRetornado);
            setSessaoValida(true);
          } else {
            setPerfilAtual(null);
            setSessaoValida(false);
          }
        }
      } catch {
        if (ativo) {
          setPerfilAtual(null);
          setSessaoValida(false);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    void validarSessao();

    return () => {
      ativo = false;
    };
  }, []);

  // Aguarda a validação com o backend
  if (carregando) {
    return (
      <div
        role="status"
        style={{
          padding: "40px",
          textAlign: "center",
          color: "#07348f",
          fontFamily: "Arial, sans-serif",
        }}
      >
        Validando sessão...
      </div>
    );
  }

  // Sessão ausente, inválida ou expirada
  if (!sessaoValida || !perfilAtual) {
    return <Navigate to="/login" replace />;
  }

  // Usuário autenticado, mas com perfil diferente
  if (perfilAtual !== perfil) {
    return (
      <Navigate
        to={
          perfilAtual === "SINDICO"
            ? "/sindico/dashboard"
            : "/morador/dashboard"
        }
        replace
      />
    );
  }

  // Sessão válida e perfil autorizado
  return <>{children}</>;
}

