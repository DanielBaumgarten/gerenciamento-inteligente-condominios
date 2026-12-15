import type { ReactNode } from "react";

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "../pages/Login/Login";
import DashboardSindico from "../pages/DashboardSindico/DashboardSindico";
import DashboardMorador from "../pages/DashboardMorador/DashboardMorador";
import NovaOcorrencia from "../pages/NovaOcorrencia/NovaOcorrencia";
import GestaoOcorrencias from "../pages/GestaoOcorrencias/GestaoOcorrencias";
import GestaoMoradores from "../pages/GestaoMoradores/GestaoMoradores";
import GestaoComunicados from "../pages/GestaoComunicados/GestaoComunicados";

// Perfis disponíveis no sistema
type Perfil = "MORADOR" | "SINDICO";

// Recupera o perfil do usuário autenticado
function obterPerfil(): Perfil | null {
  const token = sessionStorage.getItem("token");
  const usuarioSalvo = sessionStorage.getItem("usuario");

  if (!token || !usuarioSalvo) {
    return null;
  }

  try {
    const usuario = JSON.parse(usuarioSalvo);

    if (
      usuario.perfil === "MORADOR" ||
      usuario.perfil === "SINDICO"
    ) {
      return usuario.perfil;
    }
  } catch {
    return null;
  }

  return null;
}

// Protege as rotas conforme o perfil
function RotaProtegida({
  perfil,
  children,
}: {
  perfil: Perfil;
  children: ReactNode;
}) {
  const perfilAtual = obterPerfil();

  // Usuário não autenticado
  if (!perfilAtual) {
    return <Navigate to="/login" replace />;
  }

  // Usuário tentando acessar outro perfil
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

  return <>{children}</>;
}

// Rotas da aplicação
export default function AppRoutes() {
  const perfil = obterPerfil();

  return (
    <BrowserRouter>
      <Routes>

        {/* ROTA INICIAL */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            perfil ? (
              <Navigate
                to={
                  perfil === "SINDICO"
                    ? "/sindico/dashboard"
                    : "/morador/dashboard"
                }
                replace
              />
            ) : (
              <Login />
            )
          }
        />

        {/* DASHBOARD DO SÍNDICO */}
        <Route
          path="/sindico/dashboard"
          element={
            <RotaProtegida perfil="SINDICO">
              <DashboardSindico />
            </RotaProtegida>
          }
        />

        {/* GESTÃO DE OCORRÊNCIAS DO SÍNDICO */}
        <Route
          path="/sindico/ocorrencias"
          element={
            <RotaProtegida perfil="SINDICO">
              <GestaoOcorrencias />
            </RotaProtegida>
          }
        />

        {/* DASHBOARD DO MORADOR */}
        <Route
          path="/morador/dashboard"
          element={
            <RotaProtegida perfil="MORADOR">
              <DashboardMorador />
            </RotaProtegida>
          }
        />

        {/* NOVA OCORRÊNCIA */}
        <Route
          path="/morador/nova-ocorrencia"
          element={
            <RotaProtegida perfil="MORADOR">
              <NovaOcorrencia />
            </RotaProtegida>
          }
        />

        {/* ROTAS NÃO ENCONTRADAS */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

        {/* GESTÃO DE MORADORES DO SÍNDICO */}
        <Route
          path="/sindico/moradores"
          element={
            <RotaProtegida perfil="SINDICO">
              <GestaoMoradores />
            </RotaProtegida>
          }
        />
        
        {/* GESTÃO DE COMUNICADOS DO SÍNDICO */}
        <Route
          path="/sindico/comunicados"
          element={
            <RotaProtegida perfil="SINDICO">
              <GestaoComunicados />
            </RotaProtegida>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}