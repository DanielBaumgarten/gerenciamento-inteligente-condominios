# 🏢 CondoSmart | Gestão Inteligente de Condomínios

Projeto acadêmico desenvolvido para a disciplina de **FullStack**, do curso de **Análise e Desenvolvimento de Sistemas** do **Senac-RS**.

## 📌 Sobre o projeto

O **CondoSmart** é uma aplicação web Full Stack destinada à gestão de um condomínio residencial. Seu objetivo é centralizar a comunicação entre moradores e síndico, permitindo registrar e acompanhar ocorrências, publicar comunicados e administrar cadastros de moradores.

A aplicação possui dois perfis de acesso:

- **Morador:** registra ocorrências, anexa até duas fotos, acompanha o andamento de suas solicitações e consulta comunicados.
- **Síndico:** gerencia moradores, consulta e atualiza ocorrências, publica comunicados e acompanha indicadores administrativos.

O cadastro de moradores é realizado pelo síndico. Não há cadastro público de usuários.

## 🎯 Objetivos

- Aplicar conhecimentos de desenvolvimento Full Stack, APIs REST e banco de dados relacional.
- Desenvolver uma interface responsiva e integrada a uma API.
- Implementar autenticação JWT e autorização por perfil.
- Facilitar a comunicação e o acompanhamento de solicitações no condomínio.
- Integrar serviços externos de armazenamento de imagens e envio de e-mails.
- Organizar o código em camadas e utilizar Git e GitHub para versionamento.

## 🛠️ Tecnologias utilizadas

| Área | Tecnologias |
|---|---|
| Frontend | React, Vite, TypeScript, HTML5 e CSS3 |
| Navegação e requisições | React Router e Axios |
| Backend | Node.js, Express e TypeScript |
| Banco de dados | PostgreSQL e Prisma ORM |
| Autenticação | JWT e bcrypt |
| Upload de imagens | Multer e Cloudinary |
| E-mails | Resend (ambiente de demonstração) |
| Desenvolvimento e testes | Visual Studio Code, Insomnia e pgAdmin |
| Versionamento | Git e GitHub |

## ⚙️ Funcionalidades implementadas

### 👤 Morador

- [x] Login com e-mail e senha.
- [x] Dashboard com indicadores das próprias ocorrências.
- [x] Cadastro de ocorrências com título e descrição.
- [x] Envio de até duas fotos por ocorrência.
- [x] Consulta das próprias ocorrências e seus status.
- [x] Visualização do mural de comunicados.
- [x] Encerramento de sessão.

### 🏢 Síndico

- [x] Login administrativo.
- [x] Dashboard com indicadores de ocorrências e moradores.
- [x] Consulta de todas as ocorrências, incluindo fotos.
- [x] Atualização do status das ocorrências.
- [x] Cadastro, listagem, edição e exclusão de moradores, conforme regras de negócio.
- [x] Cadastro, listagem, edição e exclusão de comunicados.
- [x] Ordenação dos comunicados pela última atualização.
- [x] Solicitação de envio de e-mail de teste na criação e atualização de comunicados.

### 🔐 Segurança e validações

- [x] Senhas armazenadas com hash bcrypt.
- [x] Autenticação JWT e rotas protegidas por perfil.
- [x] Validação da sessão pelo endpoint `/auth/me`.
- [x] Tratamento de respostas `401` no frontend.
- [x] Cadastro público de moradores desativado.
- [x] Restrição de acesso às ocorrências de outros moradores.
- [x] Validação de dados e tratamento de erros nos principais controllers.

## 📂 Estrutura do projeto

```text
gerenciamento-inteligente-condominios/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── scripts/
│   │   └── criarSindico.ts
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

O backend separa rotas, controllers, services e configurações. O frontend organiza as telas por funcionalidade e utiliza componentes e serviços compartilhados.

## 🚀 Instalação e execução local

### Pré-requisitos

- Node.js e npm instalados.
- PostgreSQL em execução.
- Git instalado.
- Credenciais próprias para Cloudinary e Resend, caso deseje testar essas integrações.

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
cd gerenciamento-inteligente-condominios
```

Substitua `URL_DO_REPOSITORIO` pelo endereço HTTPS do repositório no GitHub.

### 2. Configurar o backend

```bash
cd backend
npm ci
```

Crie o arquivo `backend/.env` com as variáveis necessárias:

```env
DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5433/condominio_db"
JWT_SECRET="SUBSTITUA_POR_UMA_CHAVE_FORTE_E_ALEATORIA"

CLOUDINARY_CLOUD_NAME="SEU_CLOUD_NAME"
CLOUDINARY_API_KEY="SUA_API_KEY"
CLOUDINARY_API_SECRET="SEU_API_SECRET"

RESEND_API_KEY="SUA_API_KEY_RESEND"
RESEND_FROM_EMAIL="Gestao de Condominios <onboarding@resend.dev>"
RESEND_TEST_EMAIL="delivered@resend.dev"
```

A porta `5433` é a utilizada no ambiente local de desenvolvimento; ajuste-a se sua instalação do PostgreSQL utilizar outra porta. **Não publique o `.env` ou credenciais reais.**

Crie o banco `condominio_db`, caso ainda não exista, e aplique as migrations:

```bash
npx prisma migrate deploy
npx prisma generate
```

Para cadastrar o síndico inicial, configure temporariamente no `.env`:

```env
SINDICO_NOME="Administrador do Condominio"
SINDICO_EMAIL="sindico@exemplo.com"
SINDICO_SENHA="SUBSTITUA_POR_UMA_SENHA_FORTE"
```

Execute:

```bash
npx ts-node scripts/criarSindico.ts
```

Depois do cadastro, remova as variáveis temporárias do síndico do `.env`. A senha permanece armazenada como hash no banco.

Inicie a API:

```bash
npm run dev
```

Endereço local padrão: `http://localhost:3000`.

### 3. Configurar o frontend

Em outro terminal, a partir da raiz do repositório:

```bash
cd frontend
npm ci
npm run dev
```

Endereço local padrão: `http://localhost:5173`.

Durante o desenvolvimento, o proxy do Vite encaminha requisições `/api` para o backend em `http://localhost:3000`.

## 🔗 Principais endpoints da API

A URL base local é `http://localhost:3000`. As rotas protegidas exigem `Authorization: Bearer TOKEN_JWT`.

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/auth/login` | Login de morador ou síndico |
| GET | `/auth/me` | Verificação da sessão autenticada |
| POST | `/moradores` | Cadastro pelo síndico |
| GET | `/moradores` | Listagem administrativa |
| GET | `/moradores/:id` | Consulta administrativa |
| PUT | `/moradores/:id` | Atualização administrativa |
| DELETE | `/moradores/:id` | Exclusão conforme regras de negócio |
| POST | `/ocorrencias` | Registro pelo morador |
| GET | `/ocorrencias` | Listagem conforme perfil |
| GET | `/ocorrencias/:id` | Detalhes da ocorrência |
| PUT | `/ocorrencias/:id` | Atualização de status pelo síndico |
| POST | `/ocorrencias/:id/fotos` | Upload de até duas fotos |
| POST | `/comunicados` | Publicação pelo síndico |
| GET | `/comunicados` | Listagem de comunicados |
| GET | `/comunicados/:id` | Consulta de comunicado |
| PUT | `/comunicados/:id` | Edição pelo síndico |
| DELETE | `/comunicados/:id` | Exclusão pelo síndico |
| GET | `/dashboard` | Indicadores administrativos |

## 🧪 Testes realizados

Os principais fluxos foram testados manualmente com **Insomnia** e pelo navegador:

- Login de ambos os perfis e restrição de rotas.
- Cadastro, consulta, edição e exclusão de moradores.
- Registro e acompanhamento de ocorrências.
- Atualização de status pelo síndico.
- Upload de fotos e limite de duas imagens por ocorrência.
- Criação, edição, exclusão e ordenação de comunicados.
- Solicitação e confirmação de entrega de e-mail no destinatário de teste do Resend.
- Tratamento de sessão inválida e respostas HTTP de erro.

Os testes manuais não substituem uma suíte automatizada, ainda não documentada como concluída neste projeto.

## 📈 Status e limitações

A aplicação está **funcional em ambiente local**, com os principais módulos do backend e frontend implementados. A revisão final de responsividade, os testes integrados de ponta a ponta e a preparação da apresentação ainda podem receber ajustes.

- **Deploy:** ainda não realizado. A publicação online está planejada para uma etapa futura.
- **Resend:** utiliza um destinatário de demonstração. O envio real para todos os moradores exigiria configuração adicional, incluindo domínio de envio verificado.

## 👨‍💻 Autor

**Daniel Rodrigues Baumgarten**

## 🎓 Informações acadêmicas

- **Instituição:** Senac-RS
- **Curso:** Análise e Desenvolvimento de Sistemas
- **Disciplina:** FullStack
- **Professor:** Rômulo
- **Modalidade:** Projeto acadêmico individual

---

*Desenvolvido para fins acadêmicos, com foco em desenvolvimento Full Stack, APIs REST, banco de dados, autenticação, integrações externas e versionamento de software.*
