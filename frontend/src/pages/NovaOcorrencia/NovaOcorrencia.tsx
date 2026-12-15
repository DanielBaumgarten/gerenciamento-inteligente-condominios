import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import "./NovaOcorrencia.css";

interface OcorrenciaCriada {
  id: number;
  titulo: string;
  descricao: string;
  status: string;
}

export default function NovaOcorrencia() {
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [fotos, setFotos] = useState<File[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function selecionarFotos(event: ChangeEvent<HTMLInputElement>) {
    setErro("");

    const arquivos = Array.from(event.target.files || []);

    if (arquivos.length > 2) {
      setErro("Você pode selecionar no máximo duas fotos.");
      event.target.value = "";
      return;
    }

    const tiposPermitidos = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    for (const arquivo of arquivos) {
      if (!tiposPermitidos.includes(arquivo.type)) {
        setErro("Envie apenas imagens JPG, PNG ou WEBP.");
        event.target.value = "";
        return;
      }

      if (arquivo.size > 5 * 1024 * 1024) {
        setErro("Cada imagem deve ter no máximo 5 MB.");
        event.target.value = "";
        return;
      }
    }

    setFotos(arquivos);
  }

  async function cadastrarOcorrencia(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setErro("");
    setSucesso("");

    if (!titulo.trim() || !descricao.trim()) {
      setErro("Preencha o título e a descrição.");
      return;
    }

    setCarregando(true);

    let ocorrenciaId: number | null = null;

    try {
      // Primeiro: cadastrar a ocorrência no PostgreSQL
      const resposta = await api.post<OcorrenciaCriada>(
        "/ocorrencias",
        {
          titulo: titulo.trim(),
          descricao: descricao.trim(),
        }
      );

      ocorrenciaId = resposta.data.id;

      // Segundo: enviar as fotos, se houver
      if (fotos.length > 0) {
        const formData = new FormData();

        fotos.forEach((foto) => {
          formData.append("fotos", foto);
        });

        await api.post(
          `/ocorrencias/${ocorrenciaId}/fotos`,
          formData
        );
      }

      setSucesso("Ocorrência cadastrada com sucesso!");

      setTimeout(() => {
        navigate("/morador/dashboard", { replace: true });
      }, 1200);

    } catch (error) {
      if (ocorrenciaId !== null) {
        setErro(
          "A ocorrência foi cadastrada, mas houve um problema ao enviar as fotos. " +
          `O número da ocorrência é ${ocorrenciaId}.`
        );
      } else if (axios.isAxiosError(error)) {
        const status = error.response?.status;

        setErro(
          status === 401 || status === 403
            ? "Sua sessão não permite realizar esta operação."
            : "Não foi possível cadastrar a ocorrência. Tente novamente."
        );
      } else {
        setErro("Ocorreu um erro inesperado.");
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="nova-ocorrencia-page">
      <header className="nova-ocorrencia-header">
        <div className="nova-ocorrencia-brand">
          <span className="nova-ocorrencia-logo">⌂</span>

          <div>
            <strong>CondoSmart</strong>
            <small>Gestão Inteligente de Condomínios</small>
          </div>
        </div>

        <button
          type="button"
          className="voltar-button"
          onClick={() => navigate("/morador/dashboard")}
        >
          ← Voltar ao Dashboard
        </button>
      </header>

      <main className="nova-ocorrencia-content">
        <div className="nova-ocorrencia-intro">
          <span className="nova-ocorrencia-label">
            ÁREA DO MORADOR
          </span>

          <h1>Registrar Nova Ocorrência</h1>

          <p>
            Informe os detalhes da situação identificada no
            condomínio. Você também pode anexar até duas fotos.
          </p>
        </div>

        <section className="nova-ocorrencia-card">
          <form onSubmit={cadastrarOcorrencia}>
            <div className="nova-form-group">
              <label htmlFor="titulo">
                Título da ocorrência *
              </label>

              <input
                id="titulo"
                type="text"
                placeholder="Ex.: Vazamento na garagem"
                value={titulo}
                onChange={(event) => setTitulo(event.target.value)}
                maxLength={120}
                required
              />
            </div>

            <div className="nova-form-group">
              <label htmlFor="descricao">
                Descrição da ocorrência *
              </label>

              <textarea
                id="descricao"
                placeholder="Descreva o problema identificado..."
                value={descricao}
                onChange={(event) => setDescricao(event.target.value)}
                rows={6}
                maxLength={2000}
                required
              />

              <small>
                Informe o local e os detalhes da situação.
              </small>
            </div>

            <div className="nova-form-group">
              <label htmlFor="fotos">
                Fotos da ocorrência (opcional)
              </label>

              <div className="nova-upload-area">
                <span className="nova-upload-icon">▧</span>

                <p>Selecione até duas imagens</p>

                <small>
                  Formatos JPG, PNG ou WEBP. Máximo de 5 MB por foto.
                </small>

                <input
                  id="fotos"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={selecionarFotos}
                />
              </div>

              {fotos.length > 0 && (
                <div className="nova-fotos-selecionadas">
                  <strong>Arquivos selecionados:</strong>

                  <ul>
                    {fotos.map((foto, index) => (
                      <li key={`${foto.name}-${index}`}>
                        {foto.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {erro && (
              <div className="nova-ocorrencia-error" role="alert">
                {erro}
              </div>
            )}

            {sucesso && (
              <div className="nova-ocorrencia-success" role="status">
                {sucesso}
              </div>
            )}

            <div className="nova-form-actions">
              <button
                type="button"
                className="nova-cancelar-button"
                onClick={() => navigate("/morador/dashboard")}
                disabled={carregando}
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="nova-salvar-button"
                disabled={carregando || Boolean(sucesso)}
              >
                {carregando
                  ? "Registrando..."
                  : "Registrar Ocorrência"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}