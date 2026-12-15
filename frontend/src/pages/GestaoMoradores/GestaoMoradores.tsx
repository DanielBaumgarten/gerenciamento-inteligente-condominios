import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import "./GestaoMoradores.css";

interface Morador {
  id: number;
  nome: string;
  email: string;
  apartamento: string;
  createdAt: string;
}

interface FormularioMorador {
  nome: string;
  email: string;
  apartamento: string;
  senha: string;
}

const formularioInicial: FormularioMorador = {
  nome: "",
  email: "",
  apartamento: "",
  senha: "",
};

export default function GestaoMoradores() {
  const navigate = useNavigate();

  const [moradores, setMoradores] = useState<Morador[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [excluindoId, setExcluindoId] = useState<number | null>(null);

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [formulario, setFormulario] =
    useState<FormularioMorador>(formularioInicial);

  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [busca, setBusca] = useState("");

  async function carregarMoradores() {
    setCarregando(true);

    try {
      const resposta = await api.get<Morador[]>("/moradores");
      setMoradores(resposta.data);
    } catch {
      setErro("Não foi possível carregar os moradores.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    void carregarMoradores();
  }, []);

  function atualizarCampo(
    campo: keyof FormularioMorador,
    valor: string
  ) {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  function abrirCadastro() {
    setFormulario(formularioInicial);
    setEditandoId(null);
    setMostrarFormulario(true);
    setErro("");
    setMensagem("");
  }

  function abrirEdicao(morador: Morador) {
    setFormulario({
      nome: morador.nome,
      email: morador.email,
      apartamento: morador.apartamento,
      senha: "",
    });

    setEditandoId(morador.id);
    setMostrarFormulario(true);
    setErro("");
    setMensagem("");
  }

  function cancelarFormulario() {
    setMostrarFormulario(false);
    setEditandoId(null);
    setFormulario(formularioInicial);
  }

  async function salvarMorador(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErro("");
    setMensagem("");

    if (
      !formulario.nome.trim() ||
      !formulario.email.trim() ||
      !formulario.apartamento.trim()
    ) {
      setErro("Preencha todos os campos obrigatórios.");
      return;
    }

    if (!editandoId && formulario.senha.length < 8) {
      setErro("A senha deve possuir pelo menos 8 caracteres.");
      return;
    }

    setSalvando(true);

    try {
      if (editandoId !== null) {
        await api.put(`/moradores/${editandoId}`, {
          nome: formulario.nome.trim(),
          email: formulario.email.trim(),
          apartamento: formulario.apartamento.trim(),
        });

        setMensagem("Morador atualizado com sucesso.");
      } else {
        await api.post("/moradores", {
          nome: formulario.nome.trim(),
          email: formulario.email.trim(),
          apartamento: formulario.apartamento.trim(),
          senha: formulario.senha,
        });

        setMensagem("Morador cadastrado com sucesso.");
      }

      cancelarFormulario();
      await carregarMoradores();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const mensagemApi = error.response?.data?.error;

        setErro(
          typeof mensagemApi === "string" &&
            mensagemApi.length < 200
            ? mensagemApi
            : "Não foi possível salvar o morador."
        );
      } else {
        setErro("Ocorreu um erro inesperado.");
      }
    } finally {
      setSalvando(false);
    }
  }

  async function excluirMorador(morador: Morador) {
    const confirmar = window.confirm(
      `Deseja realmente excluir o morador ${morador.nome}?`
    );

    if (!confirmar) {
      return;
    }

    setErro("");
    setMensagem("");
    setExcluindoId(morador.id);

    try {
      await api.delete(`/moradores/${morador.id}`);

      setMensagem("Morador excluído com sucesso.");

      await carregarMoradores();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const mensagemApi = error.response?.data?.error;

        setErro(
          typeof mensagemApi === "string" &&
            mensagemApi.length < 200
            ? mensagemApi
            : "Não foi possível excluir o morador."
        );
      } else {
        setErro("Não foi possível excluir o morador.");
      }
    } finally {
      setExcluindoId(null);
    }
  }

  const moradoresFiltrados = moradores.filter((morador) => {
    const termo = busca.toLowerCase().trim();

    return (
      morador.nome.toLowerCase().includes(termo) ||
      morador.email.toLowerCase().includes(termo) ||
      morador.apartamento.toLowerCase().includes(termo)
    );
  });

  return (
    <div className="gestao-moradores">
      <header className="gm-header">
        <div className="gm-brand">
          <span className="gm-logo">⌂</span>

          <div>
            <strong>CondoSmart</strong>
            <small>Gestão Inteligente de Condomínios</small>
          </div>
        </div>

        <button
          type="button"
          className="gm-voltar"
          onClick={() => navigate("/sindico/dashboard")}
        >
          ← Voltar ao Dashboard
        </button>
      </header>

      <main className="gm-content">
        <section className="gm-intro">
          <div>
            <span className="gm-label">
              PAINEL ADMINISTRATIVO
            </span>

            <h1>Gerenciamento de Moradores</h1>

            <p>
              Cadastre, consulte e atualize os moradores
              do condomínio.
            </p>
          </div>

          <button
            type="button"
            className="gm-primary-button"
            onClick={abrirCadastro}
          >
            + Novo Morador
          </button>
        </section>

        {erro && (
          <div className="gm-error" role="alert">
            {erro}
          </div>
        )}

        {mensagem && (
          <div className="gm-success" role="status">
            {mensagem}
          </div>
        )}

        {mostrarFormulario && (
          <section className="gm-form-card">
            <h2>
              {editandoId !== null
                ? "Editar Morador"
                : "Cadastrar Novo Morador"}
            </h2>

            <form onSubmit={salvarMorador}>
              <div className="gm-form-grid">
                <div className="gm-form-group">
                  <label htmlFor="gm-nome">Nome completo</label>

                  <input
                    id="gm-nome"
                    type="text"
                    value={formulario.nome}
                    onChange={(event) =>
                      atualizarCampo("nome", event.target.value)
                    }
                    required
                  />
                </div>

                <div className="gm-form-group">
                  <label htmlFor="gm-email">E-mail</label>

                  <input
                    id="gm-email"
                    type="email"
                    value={formulario.email}
                    onChange={(event) =>
                      atualizarCampo("email", event.target.value)
                    }
                    required
                  />
                </div>

                <div className="gm-form-group">
                  <label htmlFor="gm-apartamento">
                    Apartamento
                  </label>

                  <input
                    id="gm-apartamento"
                    type="text"
                    value={formulario.apartamento}
                    onChange={(event) =>
                      atualizarCampo("apartamento", event.target.value)
                    }
                    placeholder="Ex.: 302"
                    required
                  />
                </div>

                {editandoId === null && (
                  <div className="gm-form-group">
                    <label htmlFor="gm-senha">
                      Senha inicial
                    </label>

                    <input
                      id="gm-senha"
                      type="password"
                      value={formulario.senha}
                      onChange={(event) =>
                        atualizarCampo("senha", event.target.value)
                      }
                      minLength={8}
                      autoComplete="new-password"
                      required
                    />
                  </div>
                )}
              </div>

              <div className="gm-form-actions">
                <button
                  type="button"
                  className="gm-secondary-button"
                  onClick={cancelarFormulario}
                  disabled={salvando}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="gm-primary-button"
                  disabled={salvando}
                >
                  {salvando
                    ? "Salvando..."
                    : editandoId !== null
                      ? "Salvar Alterações"
                      : "Cadastrar Morador"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="gm-list-section">
          <div className="gm-list-header">
            <div>
              <h2>Moradores Cadastrados</h2>

              <p>
                Total: {moradores.length} morador(es)
              </p>
            </div>

            <input
              type="search"
              placeholder="Buscar nome, e-mail ou apartamento..."
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              aria-label="Buscar moradores"
            />
          </div>

          {carregando ? (
            <div className="gm-empty">
              Carregando moradores...
            </div>
          ) : moradoresFiltrados.length === 0 ? (
            <div className="gm-empty">
              Nenhum morador encontrado.
            </div>
          ) : (
            <div className="gm-table-wrapper">
              <table className="gm-table">
                <thead>
                  <tr>
                    <th>Morador</th>
                    <th>E-mail</th>
                    <th>Apartamento</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {moradoresFiltrados.map((morador) => (
                    <tr key={morador.id}>
                      <td>
                        <strong>{morador.nome}</strong>
                      </td>

                      <td>{morador.email}</td>

                      <td>{morador.apartamento}</td>

                      <td>
                        <div className="gm-table-actions">
                          <button
                            type="button"
                            className="gm-edit-button"
                            onClick={() => abrirEdicao(morador)}
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            className="gm-delete-button"
                            onClick={() => excluirMorador(morador)}
                            disabled={excluindoId === morador.id}
                          >
                            {excluindoId === morador.id
                              ? "Excluindo..."
                              : "Excluir"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}