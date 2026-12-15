import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import "./GestaoOcorrencias.css";

type StatusOcorrencia =
  | "ABERTA"
  | "EM_ANDAMENTO"
  | "CONCLUIDA";

interface Foto {
  id: number;
  url: string;
}

interface Morador {
  id: number;
  nome: string;
  email: string;
  apartamento: string;
}

interface Ocorrencia {
  id: number;
  titulo: string;
  descricao: string;
  status: StatusOcorrencia;
  criadaEm: string;
  morador: Morador;
  fotos: Foto[];
}

const nomesStatus: Record<StatusOcorrencia, string> = {
  ABERTA: "Aberta",
  EM_ANDAMENTO: "Em andamento",
  CONCLUIDA: "Concluída",
};

export default function GestaoOcorrencias() {
  const navigate = useNavigate();

  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [filtro, setFiltro] = useState("TODAS");
  const [atualizandoId, setAtualizandoId] = useState<number | null>(null);

  useEffect(() => {
    let ativo = true;

    async function carregarOcorrencias() {
      try {
        const resposta = await api.get<Ocorrencia[]>("/ocorrencias");

        if (ativo) {
          setOcorrencias(resposta.data);
        }
      } catch {
        if (ativo) {
          setErro("Não foi possível carregar as ocorrências.");
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarOcorrencias();

    return () => {
      ativo = false;
    };
  }, []);

  async function atualizarStatus(
    id: number,
    novoStatus: StatusOcorrencia
  ) {
    setErro("");
    setMensagem("");
    setAtualizandoId(id);

    try {
      const resposta = await api.put<Ocorrencia>(
        `/ocorrencias/${id}`,
        {
          status: novoStatus,
        }
      );

      setOcorrencias((anteriores) =>
        anteriores.map((ocorrencia) =>
          ocorrencia.id === id
            ? { ...ocorrencia, status: resposta.data.status }
            : ocorrencia
        )
      );

      setMensagem("Status da ocorrência atualizado com sucesso.");
    } catch {
      setErro("Não foi possível atualizar o status da ocorrência.");
    } finally {
      setAtualizandoId(null);
    }
  }

  const ocorrenciasFiltradas = ocorrencias.filter(
    (ocorrencia) =>
      filtro === "TODAS" || ocorrencia.status === filtro
  );

  function formatarData(data: string) {
    return new Date(data).toLocaleDateString("pt-BR");
  }

  return (
    <div className="gestao-ocorrencias">
      <header className="gestao-header">
        <div className="gestao-brand">
          <span className="gestao-logo">⌂</span>

          <div>
            <strong>CondoSmart</strong>
            <small>Gestão Inteligente de Condomínios</small>
          </div>
        </div>

        <button
          type="button"
          className="gestao-voltar"
          onClick={() => navigate("/sindico/dashboard")}
        >
          ← Voltar ao Dashboard
        </button>
      </header>

      <main className="gestao-content">
        <div className="gestao-intro">
          <span className="gestao-label">
            PAINEL ADMINISTRATIVO
          </span>

          <h1>Gestão de Ocorrências</h1>

          <p>
            Consulte as solicitações dos moradores e acompanhe
            o andamento dos atendimentos.
          </p>
        </div>

        <section className="gestao-filtros">
          <label htmlFor="filtro-status">
            Filtrar por status:
          </label>

          <select
            id="filtro-status"
            value={filtro}
            onChange={(event) => setFiltro(event.target.value)}
          >
            <option value="TODAS">Todas as ocorrências</option>
            <option value="ABERTA">Abertas</option>
            <option value="EM_ANDAMENTO">Em andamento</option>
            <option value="CONCLUIDA">Concluídas</option>
          </select>

          <span>
            {ocorrenciasFiltradas.length} ocorrência(s)
          </span>
        </section>

        {carregando && (
          <p className="gestao-message">
            Carregando ocorrências...
          </p>
        )}

        {erro && (
          <div className="gestao-error" role="alert">
            {erro}
          </div>
        )}

        {mensagem && (
          <div className="gestao-success" role="status">
            {mensagem}
          </div>
        )}

        {!carregando && !erro && ocorrenciasFiltradas.length === 0 && (
          <div className="gestao-empty">
            Nenhuma ocorrência encontrada para este filtro.
          </div>
        )}

        {!carregando && (
          <section className="gestao-lista">
            {ocorrenciasFiltradas.map((ocorrencia) => (
              <article
                className="gestao-card"
                key={ocorrencia.id}
              >
                <div className="gestao-card-topo">
                  <div>
                    <small>
                      Ocorrência #{ocorrencia.id}
                    </small>

                    <h2>{ocorrencia.titulo}</h2>
                  </div>

                  <span
                    className={`gestao-status ${ocorrencia.status.toLowerCase()}`}
                  >
                    {nomesStatus[ocorrencia.status]}
                  </span>
                </div>

                <p className="gestao-descricao">
                  {ocorrencia.descricao}
                </p>

                <div className="gestao-morador">
                  <div>
                    <strong>Morador</strong>
                    <span>{ocorrencia.morador.nome}</span>
                  </div>

                  <div>
                    <strong>Apartamento</strong>
                    <span>{ocorrencia.morador.apartamento}</span>
                  </div>

                  <div>
                    <strong>Data</strong>
                    <span>{formatarData(ocorrencia.criadaEm)}</span>
                  </div>
                </div>

                {ocorrencia.fotos.length > 0 && (
                  <div className="gestao-fotos">
                    <strong>Fotos anexadas</strong>

                    <div className="gestao-fotos-grid">
                      {ocorrencia.fotos.map((foto) => (
                        <a
                          key={foto.id}
                          href={foto.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src={foto.url}
                            alt={`Foto da ocorrência ${ocorrencia.id}`}
                            loading="lazy"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="gestao-acoes">
                  <label htmlFor={`status-${ocorrencia.id}`}>
                    Atualizar status:
                  </label>

                  <select
                    id={`status-${ocorrencia.id}`}
                    value={ocorrencia.status}
                    disabled={atualizandoId === ocorrencia.id}
                    onChange={(event) =>
                      atualizarStatus(
                        ocorrencia.id,
                        event.target.value as StatusOcorrencia
                      )
                    }
                  >
                    <option value="ABERTA">Aberta</option>
                    <option value="EM_ANDAMENTO">Em andamento</option>
                    <option value="CONCLUIDA">Concluída</option>
                  </select>

                  {atualizandoId === ocorrencia.id && (
                    <span>Salvando...</span>
                  )}
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}