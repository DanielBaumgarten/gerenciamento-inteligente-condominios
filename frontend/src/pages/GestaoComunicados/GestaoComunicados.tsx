import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import "./GestaoComunicados.css";

interface Comunicado {
  id: number;
  titulo: string;
  mensagem: string;
  criadoEm: string;
  atualizadoEm?: string;
}

interface Notificacoes {
  enviados: number;
  erros: number;
}

interface ComunicadoResponse {
  comunicado: Comunicado;
  notificacoes: Notificacoes;
}

interface FormularioComunicado {
  titulo: string;
  mensagem: string;
}

const formularioInicial: FormularioComunicado = {
  titulo: "",
  mensagem: "",
};

export default function GestaoComunicados() {
  const navigate = useNavigate();

  const [comunicados, setComunicados] = useState<Comunicado[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [excluindoId, setExcluindoId] = useState<number | null>(null);

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [formulario, setFormulario] =
    useState<FormularioComunicado>(formularioInicial);

  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [busca, setBusca] = useState("");

  // LISTAR COMUNICADOS
  async function carregarComunicados() {
    setCarregando(true);

    try {
      const resposta = await api.get<Comunicado[]>("/comunicados");

      setComunicados(resposta.data);
    } catch {
      setErro("Não foi possível carregar os comunicados.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    void carregarComunicados();
  }, []);

  // ABRIR CADASTRO
  function abrirCadastro() {
    setFormulario(formularioInicial);
    setEditandoId(null);
    setMostrarFormulario(true);
    setErro("");
    setMensagem("");
  }

  // ABRIR EDIÇÃO
  function abrirEdicao(comunicado: Comunicado) {
    setFormulario({
      titulo: comunicado.titulo,
      mensagem: comunicado.mensagem,
    });

    setEditandoId(comunicado.id);
    setMostrarFormulario(true);
    setErro("");
    setMensagem("");
  }

  // CANCELAR
  function cancelarFormulario() {
    setMostrarFormulario(false);
    setEditandoId(null);
    setFormulario(formularioInicial);
  }

  // CRIAR OU ATUALIZAR COMUNICADO
  async function salvarComunicado(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setErro("");
    setMensagem("");

    if (
      !formulario.titulo.trim() ||
      !formulario.mensagem.trim()
    ) {
      setErro("Preencha o título e a mensagem do comunicado.");
      return;
    }

    setSalvando(true);

    try {
      const dados = {
        titulo: formulario.titulo.trim(),
        mensagem: formulario.mensagem.trim(),
      };

      const foiAtualizacao = editandoId !== null;

      let resposta;

      if (foiAtualizacao) {
        resposta = await api.put<ComunicadoResponse>(
          `/comunicados/${editandoId}`,
          dados
        );
      } else {
        resposta = await api.post<ComunicadoResponse>(
          "/comunicados",
          dados
        );
      }

      const notificacoes = resposta.data.notificacoes;

      if (
        notificacoes?.enviados > 0 &&
        notificacoes.erros === 0
      ) {
        setMensagem(
          foiAtualizacao
            ? "Comunicado atualizado e envio de e-mail de teste solicitado com sucesso."
            : "Comunicado publicado e envio de e-mail de teste solicitado com sucesso."
        );
      } else {
        setMensagem(
          foiAtualizacao
            ? "Comunicado atualizado. Verifique o resultado do envio de e-mail."
            : "Comunicado publicado. Verifique o resultado do envio de e-mail."
        );
      }

      cancelarFormulario();
      await carregarComunicados();

    } catch (error) {
      if (axios.isAxiosError(error)) {
        const mensagemApi = error.response?.data?.error;

        setErro(
          typeof mensagemApi === "string" &&
            mensagemApi.length < 200
            ? mensagemApi
            : "Não foi possível salvar o comunicado."
        );
      } else {
        setErro("Ocorreu um erro inesperado.");
      }
    } finally {
      setSalvando(false);
    }
  }

  // EXCLUIR COMUNICADO
  async function excluirComunicado(comunicado: Comunicado) {
    const confirmar = window.confirm(
      `Deseja realmente excluir o comunicado "${comunicado.titulo}"?`
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");
    setExcluindoId(comunicado.id);

    try {
      await api.delete(`/comunicados/${comunicado.id}`);

      setMensagem("Comunicado excluído com sucesso.");

      await carregarComunicados();
    } catch {
      setErro("Não foi possível excluir o comunicado.");
    } finally {
      setExcluindoId(null);
    }
  }

  // BUSCAR COMUNICADOS
  const comunicadosFiltrados = comunicados.filter((comunicado) => {
    const termo = busca.toLowerCase().trim();

    return (
      comunicado.titulo.toLowerCase().includes(termo) ||
      comunicado.mensagem.toLowerCase().includes(termo)
    );
  });

  // FORMATAR DATA
  function formatarData(data: string) {
    return new Date(data).toLocaleDateString("pt-BR");
  }

  // IDENTIFICAR DATA DE PUBLICAÇÃO OU ATUALIZAÇÃO
  function obterDataComunicado(comunicado: Comunicado) {
    const dataCriacao = new Date(comunicado.criadoEm);

    if (!comunicado.atualizadoEm) {
      return `Publicado em ${formatarData(comunicado.criadoEm)}`;
    }

    const dataAtualizacao = new Date(comunicado.atualizadoEm);

    const foiAtualizado =
      dataAtualizacao.getTime() >
      dataCriacao.getTime() + 1000;

    if (foiAtualizado) {
      return `Atualizado em ${formatarData(comunicado.atualizadoEm)}`;
    }

    return `Publicado em ${formatarData(comunicado.criadoEm)}`;
  }

  return (
    <div className="gestao-comunicados">
      <header className="gc-header">
        <div className="gc-brand">
          <span className="gc-logo">⌂</span>

          <div>
            <strong>CondoSmart</strong>
            <small>Gestão Inteligente de Condomínios</small>
          </div>
        </div>

        <button
          type="button"
          className="gc-voltar"
          onClick={() => navigate("/sindico/dashboard")}
        >
          ← Voltar ao Dashboard
        </button>
      </header>

      <main className="gc-content">
        <section className="gc-intro">
          <div>
            <span className="gc-label">
              PAINEL ADMINISTRATIVO
            </span>

            <h1>Gerenciamento de Comunicados</h1>

            <p>
              Publique avisos e mantenha os moradores
              informados sobre o condomínio.
            </p>
          </div>

          <button
            type="button"
            className="gc-primary-button"
            onClick={abrirCadastro}
          >
            + Novo Comunicado
          </button>
        </section>

        {erro && (
          <div className="gc-error" role="alert">
            {erro}
          </div>
        )}

        {mensagem && (
          <div className="gc-success" role="status">
            {mensagem}
          </div>
        )}

        {mostrarFormulario && (
          <section className="gc-form-card">
            <h2>
              {editandoId !== null
                ? "Editar Comunicado"
                : "Publicar Novo Comunicado"}
            </h2>

            <form onSubmit={salvarComunicado}>
              <div className="gc-form-group">
                <label htmlFor="gc-titulo">
                  Título do comunicado
                </label>

                <input
                  id="gc-titulo"
                  type="text"
                  value={formulario.titulo}
                  onChange={(event) =>
                    setFormulario((anterior) => ({
                      ...anterior,
                      titulo: event.target.value,
                    }))
                  }
                  placeholder="Ex.: Manutenção do elevador"
                  maxLength={120}
                  required
                />
              </div>

              <div className="gc-form-group">
                <label htmlFor="gc-mensagem">
                  Mensagem
                </label>

                <textarea
                  id="gc-mensagem"
                  value={formulario.mensagem}
                  onChange={(event) =>
                    setFormulario((anterior) => ({
                      ...anterior,
                      mensagem: event.target.value,
                    }))
                  }
                  placeholder="Digite as informações do comunicado..."
                  rows={6}
                  maxLength={3000}
                  required
                />
              </div>

              <div className="gc-email-info">
                <strong>Notificação por e-mail</strong>

                <p>
                  {editandoId !== null
                    ? "Ao salvar as alterações, o sistema solicitará o envio de uma nova notificação pelo Resend."
                    : "Ao publicar o comunicado, o sistema solicitará o envio de uma notificação pelo Resend."}
                </p>

                <p>
                  Atualmente, o envio está configurado para
                  um endereço de teste.
                </p>
              </div>

              <div className="gc-form-actions">
                <button
                  type="button"
                  className="gc-secondary-button"
                  onClick={cancelarFormulario}
                  disabled={salvando}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="gc-primary-button"
                  disabled={salvando}
                >
                  {salvando
                    ? "Salvando..."
                    : editandoId !== null
                      ? "Salvar Alterações"
                      : "Publicar Comunicado"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="gc-list-section">
          <div className="gc-list-header">
            <div>
              <h2>Comunicados Publicados</h2>

              <p>
                Total: {comunicados.length} comunicado(s)
              </p>
            </div>

            <input
              type="search"
              placeholder="Buscar comunicados..."
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              aria-label="Buscar comunicados"
            />
          </div>

          {carregando ? (
            <div className="gc-empty">
              Carregando comunicados...
            </div>
          ) : comunicadosFiltrados.length === 0 ? (
            <div className="gc-empty">
              Nenhum comunicado encontrado.
            </div>
          ) : (
            <div className="gc-list">
              {comunicadosFiltrados.map((comunicado) => (
                <article
                  className="gc-comunicado-card"
                  key={comunicado.id}
                >
                  <div className="gc-comunicado-topo">
                    <div>
                      <small>
                        {obterDataComunicado(comunicado)}
                      </small>

                      <h3>{comunicado.titulo}</h3>
                    </div>

                    <span className="gc-publicado">
                      Publicado
                    </span>
                  </div>

                  <p>{comunicado.mensagem}</p>

                  <div className="gc-comunicado-actions">
                    <button
                      type="button"
                      className="gc-edit-button"
                      onClick={() => abrirEdicao(comunicado)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="gc-delete-button"
                      onClick={() => excluirComunicado(comunicado)}
                      disabled={excluindoId === comunicado.id}
                    >
                      {excluindoId === comunicado.id
                        ? "Excluindo..."
                        : "Excluir"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}