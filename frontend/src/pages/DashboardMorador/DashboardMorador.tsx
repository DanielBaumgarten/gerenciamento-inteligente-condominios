import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import "./DashboardMorador.css";

interface Ocorrencia {
  id: number;
  titulo: string;
  descricao: string;
  status: "ABERTA" | "EM_ANDAMENTO" | "CONCLUIDA";
  criadaEm: string;
}

interface Comunicado {
  id: number;
  titulo: string;
  mensagem: string;
  criadoEm: string;
  atualizadoEm?: string;
}

interface Usuario {
  nome: string;
  apartamento?: string;
}

export default function DashboardMorador() {
    
  const navigate = useNavigate();
  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);
  const [comunicados, setComunicados] = useState<Comunicado[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  let usuario: Usuario = { nome: "Morador" };

  try {
    const usuarioSalvo = sessionStorage.getItem("usuario");

    if (usuarioSalvo) {
      usuario = JSON.parse(usuarioSalvo);
    }
  } catch {
    // Mantém os dados padrão.
  }

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      try {
        const [respostaOcorrencias, respostaComunicados] =
          await Promise.all([
            api.get<Ocorrencia[]>("/ocorrencias"),
            api.get<Comunicado[]>("/comunicados"),
          ]);

        if (ativo) {
          setOcorrencias(respostaOcorrencias.data);
          setComunicados(respostaComunicados.data);
        }
      } catch {
        if (ativo) {
          setErro("Não foi possível carregar os dados do condomínio.");
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarDados();

    return () => {
      ativo = false;
    };
  }, []);

  const abertas = ocorrencias.filter(
    (ocorrencia) => ocorrencia.status === "ABERTA"
  ).length;

  const emAndamento = ocorrencias.filter(
    (ocorrencia) => ocorrencia.status === "EM_ANDAMENTO"
  ).length;

  const concluidas = ocorrencias.filter(
    (ocorrencia) => ocorrencia.status === "CONCLUIDA"
  ).length;

  function formatarData(data: string) {
    return new Date(data).toLocaleDateString("pt-BR");
  }

  function formatarStatus(status: Ocorrencia["status"]) {
    const nomes = {
      ABERTA: "Aberta",
      EM_ANDAMENTO: "Em andamento",
      CONCLUIDA: "Concluída",
    };

    return nomes[status];
  }

  function sair() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("usuario");

    navigate("/login", { replace: true });
  }

  return (
    <div className="dashboard-morador">
      <header className="morador-header">
        <div className="morador-brand">
          <span className="morador-logo">⌂</span>

          <div>
            <strong>CondoSmart</strong>
            <small>Gestão Inteligente de Condomínios</small>
          </div>
        </div>

        <div className="morador-user">
          <div className="morador-user-info">
            <strong>{usuario.nome}</strong>
            <span>
              {usuario.apartamento
                ? `Apartamento ${usuario.apartamento}`
                : "Morador"}
            </span>
          </div>

          <button type="button" onClick={sair}>
            Sair
          </button>
        </div>
      </header>

      <main className="morador-content">
        <section className="morador-welcome">
          <div>
            <span className="morador-label">
              ÁREA DO MORADOR
            </span>

            <h1>Olá, {usuario.nome}!</h1>

            <p>
              Acompanhe suas solicitações e fique por dentro
              das novidades do condomínio.
            </p>
          </div>

          <span className="morador-profile">
            Acesso Morador
          </span>
        </section>

        {carregando && (
          <p className="morador-message">
            Carregando informações...
          </p>
        )}

        {erro && (
          <div className="morador-error" role="alert">
            {erro}
          </div>
        )}

        {!carregando && !erro && (
          <>
            <section className="morador-indicators">
              <div className="morador-indicator">
                <span>Minhas Ocorrências</span>
                <strong>{ocorrencias.length}</strong>
                <small>Total de solicitações</small>
              </div>

              <div className="morador-indicator orange">
                <span>Abertas</span>
                <strong>{abertas}</strong>
                <small>Aguardando atendimento</small>
              </div>

              <div className="morador-indicator blue">
                <span>Em Andamento</span>
                <strong>{emAndamento}</strong>
                <small>Em atendimento</small>
              </div>

              <div className="morador-indicator green">
                <span>Concluídas</span>
                <strong>{concluidas}</strong>
                <small>Solicitações finalizadas</small>
              </div>
            </section>

            <section className="morador-section">
              <div className="morador-section-heading">
                <div>
                  <h2>Minhas Ocorrências</h2>
                  <p>
                    Consulte o andamento das solicitações registradas.
                  </p>
                </div>

            <button
                type="button"
                className="nova-ocorrencia-button"
                onClick={() => navigate("/morador/nova-ocorrencia")}
                >
                + Nova Ocorrência
            </button>

              </div>

              <div className="morador-list">
                {ocorrencias.length === 0 ? (
                  <div className="morador-empty">
                    Você ainda não possui ocorrências cadastradas.
                  </div>
                ) : (
                  ocorrencias.map((ocorrencia) => (
                    <article
                      className="morador-ocorrencia-card"
                      key={ocorrencia.id}
                    >
                      <div>
                        <h3>{ocorrencia.titulo}</h3>
                        <p>{ocorrencia.descricao}</p>

                        <small>
                          Registrada em{" "}
                          {formatarData(ocorrencia.criadaEm)}
                        </small>
                      </div>

                      <span
                        className={`morador-status ${ocorrencia.status.toLowerCase()}`}
                      >
                        {formatarStatus(ocorrencia.status)}
                      </span>
                    </article>
                  ))
                )}
              </div>
            </section>

            <section className="morador-section">
              <div className="morador-section-heading">
                <div>
                  <h2>Mural de Comunicados</h2>
                  <p>
                    Acompanhe os avisos publicados pela administração.
                  </p>
                </div>
              </div>

              <div className="morador-comunicados">
                {comunicados.length === 0 ? (
                  <div className="morador-empty">
                    Nenhum comunicado publicado.
                  </div>
                ) : (
                  comunicados.map((comunicado) => (
                    <article
                      className="morador-comunicado-card"
                      key={comunicado.id}
                    >
                  <small>
                    {comunicado.atualizadoEm &&
                    new Date(comunicado.atualizadoEm).getTime() >
                      new Date(comunicado.criadoEm).getTime() + 1000
                      ? `Atualizado em ${formatarData(comunicado.atualizadoEm)}`
                      : `Publicado em ${formatarData(comunicado.criadoEm)}`}
                  </small>

                      <h3>{comunicado.titulo}</h3>

                      <p>{comunicado.mensagem}</p>
                    </article>
                  ))
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}