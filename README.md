# Projeto Filmes (React + Vite)

Aplicação React para listar filmes em cartaz, visualizar detalhes, e gerenciar uma lista de favoritos localmente. O projeto utiliza a API do The Movie Database (TMDb), roteamento com `react-router-dom` e notificações com `react-toastify`.

## Sumário

- Visão Geral
- Tecnologias
- Requisitos
- Como começar
- Scripts disponíveis
- Variáveis de ambiente (TMDb)
- Estrutura de pastas
- Rotas da aplicação
- Funcionalidades
- Convenções e padrões
- Build e preview
- Deploy (Netlify/Vercel)
- Dúvidas comuns (FAQ)

## Visão Geral

- Listagem de filmes em exibição (endpoint "now_playing" da TMDb).
- Página de detalhes do filme, navegando por `/:id`.
- Página de favoritos persistida em `localStorage`.
- Cabeçalho fixo com navegação entre páginas.
- Feedback ao usuário com `react-toastify`.

## Tecnologias

- React 19 + React DOM
- Vite 7 (ambiente de build e dev server)
- React Router DOM 7
- Axios (cliente HTTP)
- React Toastify (notificações)
- ESLint 9 (qualidade de código)

## Requisitos

- Node.js 18+ instalado
- Chave de API TMDb (gratuita) — cadastre-se em `https://www.themoviedb.org`

## Como começar

1. Instale as dependências:

```bash
npm install
```

2. Configure a chave da API (veja a seção Variáveis de ambiente).

3. Rode em desenvolvimento:

```bash
npm run dev
```

O Vite exibirá a URL local (por padrão `http://localhost:5173`).

## Scripts disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento Vite.
- `npm run build`: gera a build de produção em `dist/`.
- `npm run preview`: serve a build de produção localmente.
- `npm run lint`: roda o ESLint no projeto.

## Variáveis de ambiente (TMDb)

Por padrão, o cliente Axios central está em `src/services/api.js` com `baseURL` da TMDb. As requisições às rotas da TMDb exigem a `api_key` como query string (ou via header Bearer). Recomenda-se definir uma variável de ambiente Vite com sua chave:

1. Crie um arquivo `.env` na raiz do projeto:

```bash
VITE_TMDB_API_KEY=SEU_TOKEN_AQUI
```

2. No código onde as requisições são feitas (páginas em `src/pages/**`), utilize `import.meta.env.VITE_TMDB_API_KEY` para compor a URL ou o header. Exemplo (pseudocódigo):

```js
const apiKey = import.meta.env.VITE_TMDB_API_KEY;
const response = await api.get(`/movie/now_playing`, {
  params: { api_key: apiKey, language: "pt-BR" },
});
```

Observação: Caso o código atual esteja com a chave inline (hardcoded) nas páginas, substitua-a por `import.meta.env.VITE_TMDB_API_KEY` para evitar expor a credencial no repositório.

## Estrutura de pastas

```
projeto-filmes/
├─ dist/                    # build de produção (gerado pelo Vite)
├─ public/                  # assets estáticos públicos
├─ src/
│  ├─ assets/               # imagens/ícones locais
│  ├─ components/
│  │  └─ Header/            # cabeçalho e navegação
│  ├─ pages/
│  │  ├─ Home/              # listagem de filmes
│  │  ├─ Movie/             # detalhes do filme
│  │  ├─ Favorites/         # favoritos (localStorage)
│  │  └─ Erro/              # rota 404
│  ├─ services/
│  │  └─ api.js             # cliente Axios (baseURL TMDb)
│  ├─ App.jsx               # container principal (ToastContainer + rotas)
│  ├─ routes.jsx            # definição de rotas (React Router)
│  ├─ index.css             # estilos globais
│  └─ main.jsx              # bootstrap do React
├─ index.html               # HTML base Vite
├─ vite.config.js           # configuração do Vite
└─ README.md
```

## Rotas da aplicação

- `/` → `Home`: lista os filmes em exibição (TMDb now_playing).
- `/movie/:id` → `Movie`: detalhes do filme selecionado.
- `/favorites` → `Favorites`: lista de filmes salvos no `localStorage`.
- `*` → `Erro`: página de fallback/404.

Estas rotas são registradas em `src/routes.jsx` e o `Header` é renderizado fora do `Routes` para permanecer fixo na navegação.

## Funcionalidades

- **Listagem de filmes**: consumo da TMDb, exibindo cartazes, títulos e links.
- **Detalhes do filme**: informações adicionais por `id`.
- **Favoritos**: salvar/remover filme no `localStorage`, com notificação visual.
- **Notificações**: `react-toastify` configurado em `App.jsx` via `ToastContainer`.
- **Erro 404**: rota curinga para URLs desconhecidas.

## Convenções e padrões

- **Idiomas**: requisições à TMDb preferem `pt-BR` quando aplicável.
- **HTTP**: todas as chamadas usam `src/services/api.js` como base Axios.
- **Estado**: estado local por página/componente, sem libs de state global.
- **Estilos**: CSS modular por página/componente (ex.: `Home.css`, `Header.css`).

## Build e preview

Gere a build de produção:

```bash
npm run build
```

Os artefatos ficam em `dist/`. Para testar localmente a build gerada:

```bash
npm run preview
```

## Deploy (Netlify/Vercel)

- O projeto inclui `_redirects` em `public/` e `dist/` para suportar SPA e rotas client-side:

```
/*  /index.html  200
```

- Em ambientes como Netlify, assegure que o `_redirects` esteja no diretório de publicação.
- Em Vercel, configure o fallback de SPA em `vercel.json` ou use o modo SPA do framework.

## Dúvidas comuns (FAQ)

- "Recebo 401/403 da TMDb": verifique se `VITE_TMDB_API_KEY` está definida e sendo usada nas requisições.
- "As rotas dão 404 no deploy": confirme que o `_redirects` de SPA está presente no diretório publicado.
- "As imagens não carregam": para pôsteres da TMDb, use os domínios de imagens oficiais (`image.tmdb.org`) com os tamanhos adequados (ex.: `w500`).

---

Feito com React, Vite e TMDb. Ajuste o código conforme sua necessidade e mantenha sua chave de API segura (não faça commit do `.env`).
