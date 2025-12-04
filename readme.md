# SG-HSS — Backend API

API backend para o sistema de gestão hospitalar **SG-HSS**. Suporta autenticação, cadastro de pacientes e profissionais, agendamento de consultas, gerenciamento de leitos/quartos/unidades, prontuários, prescrições e teleconsultas. Implementada em **Node.js + TypeScript + Express** com persistência via **PostgreSQL** e **Prisma**.

---

## Conteúdo deste README

* Descrição rápida
* Funcionalidades implementadas
* Tecnologias utilizadas
* Como rodar localmente (quick start)
* Variáveis de ambiente (.env)
* Comandos úteis (Prisma / Docker)
* Documentação (Swagger)

---

## Funcionalidades (implementadas / status)

> Resumo rápido do que já existe no backend (ajuste conforme necessário)

* ✅ Autenticação: `POST /auth/signup`, `POST /auth/login`
* ✅ CRUD Pacientes: `GET/POST/PUT/DELETE /pacientes` (protegido)
* ✅ Consultas: `POST /consultas`, `GET /consultas`, `PUT /consultas/:id/cancel`
* ✅ Prontuários: `POST /prontuarios`, `GET /prontuarios`
* ✅ Prescrições: `POST /prescricoes`, `GET /prescricoes`
* ✅ Teleconsultas (sessões): `POST /teleconsultas` (geração de room/token)
* ✅ Gestão hospitalar: `/hospitais`, `/quartos`, `/leitos`, `/rooms` (CRUD básico)
* ✅ Notificações (persistidas em DB)
* ✅ Auditoria: `AuditLog` model

**Parcial / planejado:** filas (Bull/BullMQ), gravação/streaming de teleconsulta, criptografia em repouso com rotação de chaves, testes de carga completos.

---

## Stack / Tecnologias

* **Node.js + TypeScript** — runtime + tipagem
* **Express** — servidor HTTP
* **Prisma** — ORM, migrations e client
* **PostgreSQL** — banco de dados
* **Docker / docker-compose** — ambiente DB local
* **Swagger (swagger-jsdoc + swagger-ui-express)** — documentação API
* **bcrypt** — hashing de senhas
* **jsonwebtoken** — JWT auth
* **cookie-parser, cors, helmet, morgan, uuid** — middlewares / utilitários
* **express-async-errors, ts-node-dev** — desenvolvimento e tratamento de erros

---

## Pré-requisitos

* Node.js >= 18
* npm ou yarn
* Docker + docker-compose
* (opcional) psql local se preferir conectar direto

---

## Quick start — rodando localmente

1. Clone o repositório:

```bash
git clone https://github.com/<seu-usuario>/sg-hss-backend.git
cd sg-hss-backend
```

2. Instale dependências:

```bash
npm install
```

3. Suba o banco com Docker Compose:

```bash
docker-compose up -d
```

> Atenção: o arquivo se chama `docker-compose.yml` (não `docker-composer`).

4. Copie o `.env.example` para `.env` e preencha as variáveis (exemplo abaixo).

5. Gere Prisma Client e rode migrations:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

6. Rodar em modo desenvolvimento:

```bash
npm run dev
```

7. Acesse a API / Swagger:

```
http://localhost:3000/api/docs
```

---

## `.env` — exemplo mínimo

Crie `.env` (não faça commit de segredos reais):

```
DATABASE_URL="postgresql://postgres:postgres_password@127.0.0.1:5432/sg_hss?schema=public"
PORT=3000
NODE_ENV=development

JWT_SECRET="troque_para_uma_senha_secreta"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
BCRYPT_SALT=10

```

Use `127.0.0.1` em vez de `localhost` se estiver em WSL/Windows com Docker e enfrentar problemas de conexão.

---

## Prisma / Banco de dados

* Gerar client:

```bash
npx prisma generate
```

* Criar / aplicar migrations (após DB up):

```bash
npx prisma migrate dev --name init
```


---

## Docker Compose (exemplo)

Arquivo `docker-compose.yml`:

```yaml
version: "3.8"
services:
  db:
    image: postgres:15
    container_name: sg_hss_db
    restart: unless-stopped
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres_password
      POSTGRES_DB: sg_hss
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"
volumes:
  pgdata:
```

---

## Documentação e testes manuais

* Swagger UI: `http://localhost:3000/api/docs` — interaja com todos os endpoints documentados.

---

## Scripts úteis (`package.json`)

```json
"scripts": {
  "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
  "build": "tsc -p tsconfig.build.json",
  "start": "node dist/index.js",
  "prisma:generate": "prisma generate",
  "prisma:migrate": "prisma migrate dev --name",
  "lint": "eslint . --ext .ts"
}
```
---