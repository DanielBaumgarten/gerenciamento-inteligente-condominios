import { useState, type FormEvent } from "react";
import {  useNavigate,  useSearchParams,} from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import "./Login.css";

interface Usuario {
  id: number;
  nome: string;
  email: string;
  perfil: "MORADOR" | "SINDICO";
  apartamento?: string;
}

interface LoginResponse {
  token: string;
  usuario: Usuario;
}

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessaoExpirada = searchParams.get("motivo") === "sessao-expirada";
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [tipoAcesso, setTipoAcesso] = useState<  "MORADOR" | "SINDICO">("MORADOR");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const response = await api.post<LoginResponse>("/auth/login", {
        email: email.trim(),
        senha,
      });

      const { token, usuario } = response.data;
      if (tipoAcesso && usuario.perfil !== tipoAcesso) {
        setErro(
          "O perfil selecionado não corresponde à conta informada."
        );
        return;
      }

      if (
        !token ||
        (usuario.perfil !== "MORADOR" &&
          usuario.perfil !== "SINDICO")
      ) {
        throw new Error("Resposta de autenticação inválida");
      }

      sessionStorage.setItem("token", token);
      sessionStorage.setItem("usuario", JSON.stringify(usuario));

      if (usuario.perfil === "SINDICO") {
        navigate("/sindico/dashboard", { replace: true });
      } else {
        navigate("/morador/dashboard", { replace: true });
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErro(
          error.response?.data?.error ||
            "Não foi possível realizar o login."
        );
      } else {
        setErro("Não foi possível realizar o login.");
      }
    }
    
    finally {
      setCarregando(false);
    }
  }

  return (
    <main className="login-container">
      <section className="login-presentation">
        <div className="login-brand">
          <div className="brand-icon">⌂</div>

          <div>
            <span>PLATAFORMA RESIDENCIAL</span>
            <h2>CondoSmart</h2>
          </div>
        </div>

        <div className="presentation-content">
          <span className="presentation-badge">
            ● Comunicação ágil entre moradores e síndico
          </span>

          <h1>
            Seu condomínio mais conectado, transparente e organizado.
          </h1>

          <p>
            Registre ocorrências com fotos, acompanhe solicitações
            e fique por dentro de todos os comunicados oficiais
            em um único lugar.
          </p>

          <div className="presentation-features">
            <div>
              <strong>✓ Ocorrências</strong>
              <span>Abertura e acompanhamento</span>
            </div>

            <div>
              <strong>◉ Comunicados</strong>
              <span>Informações centralizadas</span>
            </div>

            <div>
              <strong>♢ Segurança</strong>
              <span>Acesso por perfil</span>
            </div>
          </div>
        </div>

        <footer className="presentation-footer">
          <span>© 2026 Gestão Inteligente de Condomínios</span>
          <span>Projeto acadêmico Full Stack</span>
        </footer>
      </section>

      <section className="login-form-section">
        <div className="login-card">
          <div className="login-symbol">⌂</div>

          <h2>Gestão Inteligente de Condomínios</h2>

          <p>
            Acesse sua conta para gerenciar solicitações e avisos.
          </p>

          {sessaoExpirada && (
          <div className="login-error" role="alert">
            Sua sessão expirou. Faça login novamente para continuar.
          </div>
        )}
                <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">E-mail cadastrado</label>

              <input
                id="email"
                type="email"
                placeholder="seuemail@exemplo.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="senha">Senha de acesso</label>

              <div className="password-field">
                <input
                  id="senha"
                  type={mostrarSenha ? "text" : "password"}
                  placeholder="Digite sua senha"
                  value={senha}
                  onChange={(event) => setSenha(event.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setMostrarSenha(!mostrarSenha)}
                  aria-label={
                    mostrarSenha ? "Ocultar senha" : "Mostrar senha"
                  }
                >
                  {mostrarSenha ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </div>

            {erro && (
              <div className="login-error" role="alert">
                {erro}
              </div>
            )}

            <button
              className="login-button"
              type="submit"
              disabled={carregando}
            >
              {carregando ? "Entrando..." : "Entrar no Sistema →"}
            </button>
          </form>
          <div className="login-access">
  <div className="access-divider">
    <span>TIPO DE ACESSO</span>
  </div>

  <div className="access-options">
    <button
      type="button"
      className={`access-option ${
        tipoAcesso === "MORADOR" ? "selected" : ""
      }`}
      onClick={() => setTipoAcesso("MORADOR")}
      aria-pressed={tipoAcesso === "MORADOR"}
    >
      <span className="access-icon">⌂</span>
      <span>Acesso Morador</span>
    </button>

    <button
      type="button"
      className={`access-option ${
        tipoAcesso === "SINDICO" ? "selected" : ""
      }`}
      onClick={() => setTipoAcesso("SINDICO")}
      aria-pressed={tipoAcesso === "SINDICO"}
    >
        <span className="access-icon">♢</span>
        <span>Acesso Síndico</span>
      </button>
    </div>
  </div>

          <div className="login-help">
            <p>
              Não possui acesso? Entre em contato com o síndico
              do seu condomínio.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}