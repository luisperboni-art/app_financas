# Finanças — Controle financeiro pessoal

Web app para registrar receitas e despesas, categorizá-las e acompanhar um
dashboard com o resumo mensal (receitas, despesas e saldo).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (Postgres + Auth + Row Level Security)
- Recharts

## 1. Criar o projeto no Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. No **SQL Editor**, rode o script [`supabase/schema.sql`](supabase/schema.sql).
   Ele cria a tabela `transactions` e as políticas de RLS (cada usuário só
   acessa suas próprias transações).
3. Em **Authentication → Providers**, confirme que o login por e-mail/senha
   está habilitado. Se quiser pular a confirmação por e-mail durante o
   desenvolvimento, desative "Confirm email" em **Authentication → Sign In / Providers**.
4. Em **Project Settings → API**, copie a **Project URL** e a **anon public key**.

## 2. Configurar as variáveis de ambiente

Copie o arquivo de exemplo e preencha com os dados do seu projeto Supabase:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://SEU_PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
```

## 3. Rodar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Funcionalidades

- **Login e cadastro** com e-mail/senha (Supabase Auth) e rotas protegidas.
- **Dashboard** com cards de receitas, despesas, saldo e gráfico de despesas
  por categoria.
- **CRUD de transações** (criar, editar, excluir) com descrição, valor, data,
  tipo e categoria.
- **Filtros** por mês/ano, categoria e busca por descrição.
- **Exportação em CSV** das transações filtradas.
- **Layout responsivo**, com navegação lateral no desktop e menu em gaveta no
  mobile.

## Deploy na Vercel

1. Suba o repositório para o GitHub.
2. Importe o projeto na [Vercel](https://vercel.com/new).
3. Configure as mesmas variáveis de ambiente (`NEXT_PUBLIC_SUPABASE_URL` e
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`) em **Settings → Environment Variables**.
4. Em **Authentication → URL Configuration** no Supabase, adicione a URL da
   Vercel à lista de **Redirect URLs** (necessário para a confirmação de
   e-mail funcionar em produção).
