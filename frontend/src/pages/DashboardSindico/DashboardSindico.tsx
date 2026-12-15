import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import "./DashboardSindico.css";

interface Indicadores {
  totalOcorrencias: number;
  abertas: number;
  emAndamento: number;
  concluidas: number;
  moradores: number;
}

interface Usuario {
  nome: string;
  perfil: "SINDICO" | "MORADOR";
}

export default function DashboardSindico() {
  const navigate = useNavigate();

  const [indicadores, setIndicadores] = useState<Indicadores | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const usuarioSalvo = sessionStorage.getItem("usuario");

  let usuario: Usuario = {
    nome: "Síndico",
    perfil: "SINDICO",
  };

  try {
    if (usuarioSalvo) {
      usuario = JSON.parse(usuarioSalvo);
    }
  } catch {
    // Mantém o nome padrão
  }

  useEffect(() => {
    async function carregarIndicadores() {
      try {
        const response = await api.get<Indicadores>("/dashboard");

        setIndicadores(response.data);
      } catch {
        setErro("Não foi possível carregar os indicadores.");
      } finally {
        setCarregando(false);
      }
    }

    carregarIndicadores();
  }, []);

  function sair() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("usuario");

    navigate("/login", { replace: true });
  }

  return (
    <div className="dashboard-sindico">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <span className="dashboard-logo">⌂</span>

          <div>
            <strong>CondoSmart</strong>
            <small>Gestão Inteligente de Condomínios</small>
          </div>
        </div>

        <div className="dashboard-user">
          <div className="user-info">
            <strong>{usuario.nome}</strong>
            <span>Síndico</span>
          </div>

          <button type="button" onClick={sair}>
            Sair
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="dashboard-welcome">
          <div>
            <span className="dashboard-label">
              PAINEL ADMINISTRATIVO
            </span>

            <h1>Visão geral do condomínio</h1>

            <p>
              Acompanhe as ocorrências e gerencie as informações
              do condomínio em um único lugar.
            </p>
          </div>

          <span className="dashboard-profile">
            Acesso Síndico
          </span>
        </div>

        {carregando && (
          <p className="dashboard-message">
            Carregando indicadores...
          </p>
        )}

        {erro && (
          <div className="dashboard-error" role="alert">
            {erro}
          </div>
        )}

        {indicadores && (
          <>
            <section className="dashboard-indicators">
              <div className="indicator-card">
                <span>Total de Ocorrências</span>
                <strong>{indicadores.totalOcorrencias}</strong>
                <small>Solicitações registradas</small>
              </div>

              <div className="indicator-card orange">
                <span>Ocorrências Abertas</span>
                <strong>{indicadores.abertas}</strong>
                <small>Aguardando atendimento</small>
              </div>

              <div className="indicator-card blue">
                <span>Em Andamento</span>
                <strong>{indicadores.emAndamento}</strong>
                <small>Em atendimento</small>
              </div>

              <div className="indicator-card green">
                <span>Concluídas</span>
                <strong>{indicadores.concluidas}</strong>
                <small>Solicitações finalizadas</small>
              </div>

              <div className="indicator-card">
                <span>Moradores</span>
                <strong>{indicadores.moradores}</strong>
                <small>Moradores cadastrados</small>
              </div>
            </section>
          </>
        )}

        <section className="dashboard-management">
          <div className="section-heading">
            <h2>Gerenciamento</h2>
            <p>Acesse as principais funcionalidades administrativas.</p>
          </div>

          <div className="management-grid">
           <div className="management-card">
            <span className="management-icon">▤</span>

              <h3>Ocorrências</h3>

              <p>
                Consulte as solicitações, visualize fotos e atualize
                o andamento das ocorrências.
              </p>

              <button
                type="button"
                className="management-button"
                onClick={() => navigate("/sindico/ocorrencias")}
              >
                Gerenciar Ocorrências →
              </button>
            </div>

            <div className="management-card">
              <span className="management-icon">♙</span>

              <h3>Moradores</h3>

              <p>
                Cadastre, consulte, edite e gerencie os moradores
                do condomínio.
              </p>

              <button
                type="button"
                className="management-button"
                onClick={() => navigate("/sindico/moradores")}
              >
                Gerenciar Moradores →
              </button>
            </div>

            <div className="management-card">
              <span className="management-icon">▣</span>

              <h3>Comunicados</h3>

              <p>
                Publique avisos, consulte e gerencie os comunicados
                do condomínio.
              </p>

              <button
                type="button"
                className="management-button"
                onClick={() => navigate("/sindico/comunicados")}
              >
                Gerenciar Comunicados →
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}