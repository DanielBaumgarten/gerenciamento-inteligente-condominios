import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "../pages/Login/Login";
import DashboardSindico from "../pages/DashboardSindico/DashboardSindico";
import DashboardMorador from "../pages/DashboardMorador/DashboardMorador";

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

function PaginaTemporaria({ perfil }: { perfil: Perfil }) {
  const usuarioSalvo = sessionStorage.getItem("usuario");

  let nome = "Usuário";

  try {
    if (usuarioSalvo) {
      nome = JSON.parse(usuarioSalvo).nome || "Usuário";
    }
  } catch {
    nome = "Usuário";
  }

  function sair() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("usuario");
    window.location.href = "/login";
  }

  return (
    <div style={{ padding: 40, fontFamily: "Arial, sans-serif" }}>
      <h1>
        {perfil === "SINDICO"
          ? "Dashboard do Síndico"
          : "Dashboard do Morador"}
      </h1>

      <p>Bem-vindo, {nome}!</p>
      <p>Autenticação realizada com sucesso.</p>

      <button type="button" onClick={sair}>
        Sair
      </button>
    </div>
  );
}

function RotaProtegida({ perfil }: { perfil: Perfil }) {
  const perfilAtual = obterPerfil();

  if (!perfilAtual) {
    return <Navigate to="/login" replace />;
  }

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

  if (perfil === "SINDICO") {
  return <DashboardSindico />;
}

  return <DashboardMorador />;
  
}

export default function AppRoutes() {
  const perfil = obterPerfil();

  return (
    <BrowserRouter>
      <Routes>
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

        <Route
          path="/sindico/dashboard"
          element={<RotaProtegida perfil="SINDICO" />}
        />

        <Route
          path="/morador/dashboard"
          element={<RotaProtegida perfil="MORADOR" />}
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}