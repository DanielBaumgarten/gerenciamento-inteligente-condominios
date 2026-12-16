import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoutes";

import Login from "../pages/Login/Login";
import DashboardSindico from "../pages/DashboardSindico/DashboardSindico";
import DashboardMorador from "../pages/DashboardMorador/DashboardMorador";
import NovaOcorrencia from "../pages/NovaOcorrencia/NovaOcorrencia";
import GestaoOcorrencias from "../pages/GestaoOcorrencias/GestaoOcorrencias";
import GestaoMoradores from "../pages/GestaoMoradores/GestaoMoradores";
import GestaoComunicados from "../pages/GestaoComunicados/GestaoComunicados";

type Perfil = "MORADOR" | "SINDICO";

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
            <ProtectedRoute perfil="SINDICO">
              <DashboardSindico />
            </ProtectedRoute>
          }
        />

        {/* GESTÃO DE OCORRÊNCIAS */}
        <Route
          path="/sindico/ocorrencias"
          element={
            <ProtectedRoute perfil="SINDICO">
              <GestaoOcorrencias />
            </ProtectedRoute>
          }
        />

        {/* GESTÃO DE MORADORES */}
        <Route
          path="/sindico/moradores"
          element={
            <ProtectedRoute perfil="SINDICO">
              <GestaoMoradores />
            </ProtectedRoute>
          }
        />

        {/* GESTÃO DE COMUNICADOS */}
        <Route
          path="/sindico/comunicados"
          element={
            <ProtectedRoute perfil="SINDICO">
              <GestaoComunicados />
            </ProtectedRoute>
          }
        />

        {/* DASHBOARD DO MORADOR */}
        <Route
          path="/morador/dashboard"
          element={
            <ProtectedRoute perfil="MORADOR">
              <DashboardMorador />
            </ProtectedRoute>
          }
        />

        {/* NOVA OCORRÊNCIA */}
        <Route
          path="/morador/nova-ocorrencia"
          element={
            <ProtectedRoute perfil="MORADOR">
              <NovaOcorrencia />
            </ProtectedRoute>
          }
        />

        {/* ROTAS NÃO ENCONTRADAS */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}