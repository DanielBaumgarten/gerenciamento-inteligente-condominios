# 🏢 Gestão Inteligente de Condomínios

Projeto acadêmico desenvolvido para a disciplina de **FullStack**, do curso de **Análise e Desenvolvimento de Sistemas**, do **Senac-RS**.

## 📌 Sobre o Projeto

O projeto **Gestão Inteligente de Condomínios** tem como objetivo desenvolver uma aplicação web Full Stack para facilitar a comunicação e o gerenciamento de ocorrências em condomínios residenciais.

A plataforma busca aproximar moradores e síndico, centralizando o registro de solicitações, o acompanhamento de ocorrências, a publicação de comunicados e o gerenciamento de moradores.

O sistema possui dois perfis de acesso:

- **Morador:** pode registrar ocorrências, anexar fotos, acompanhar solicitações e consultar comunicados.
- **Síndico:** pode gerenciar moradores, atualizar ocorrências, publicar comunicados e acompanhar indicadores administrativos.

O desenvolvimento prioriza funcionalidades essenciais, sem contemplar módulos financeiros ou administrativos avançados.

## 🎯 Objetivos

- Desenvolver uma aplicação web utilizando tecnologias modernas de desenvolvimento Full Stack.
- Aplicar conceitos de programação, banco de dados e APIs REST.
- Implementar autenticação e controle de acesso por perfil.
- Facilitar o registro e acompanhamento de ocorrências.
- Centralizar a comunicação entre moradores e síndico.
- Aplicar boas práticas de organização e manutenção de código.
- Utilizar Git e GitHub para versionamento do projeto.

## 🛠️ Tecnologias Utilizadas

### Frontend
- React
- Vite
- TypeScript
- HTML5 e CSS3

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM

### Banco de Dados
- PostgreSQL

### Autenticação e Segurança
- JSON Web Token (JWT)
- bcrypt
- Middleware de autenticação
- Controle de permissões por perfil

### Integrações Externas
- **Cloudinary:** armazenamento de imagens das ocorrências.
- **Multer:** processamento de arquivos enviados.
- **Resend:** envio de comunicados por e-mail.
- **ViaCEP:** consulta de endereços por CEP (planejado).

### Ferramentas
- Visual Studio Code
- Git e GitHub
- Insomnia
- pgAdmin

## ⚙️ Funcionalidades

### 👤 Área do Morador

- [x] Autenticação individual.
- [x] Registro de ocorrências.
- [x] Consulta das próprias ocorrências.
- [x] Acompanhamento do status das solicitações.
- [x] Envio de até duas fotos por ocorrência.
- [x] Consulta de comunicados.
- [x] Controle de acesso às informações.

### 🏢 Área do Síndico

- [x] Autenticação administrativa.
- [x] Dashboard com indicadores de ocorrências.
- [x] Consulta e atualização do status das ocorrências.
- [x] Cadastro, consulta, atualização e exclusão de comunicados.
- [x] Cadastro e gerenciamento de moradores.
- [x] Controle de permissões administrativas.
- [x] Integração inicial de envio de comunicados por e-mail.
- [ ] Gerenciamento de apartamentos.
- [ ] Envio de comunicados para todos os moradores cadastrados.

### 🔄 Funcionalidades em Desenvolvimento

- [ ] Desenvolvimento das interfaces web com React.
- [ ] Integração do frontend com a API.
- [ ] Integração com ViaCEP.
- [ ] 