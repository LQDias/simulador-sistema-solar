# Publicação no Cloudflare Pages

## Configuração atual do projeto de testes

Este projeto Cloudflare Pages foi criado para validar a branch de preparação antes de alterar a publicação principal.

- **Framework preset:** Vite
- **Production branch atual:** `deploy/cloudflare-pages`
- **Root directory:** `/` (raiz do repositório)
- **Build command:** `npm run build`
- **Build output directory:** `dist`

O projeto utiliza `package-lock.json`; mantenha-o no repositório para que a instalação das dependências seja reproduzível. A versão do Node.js usada para compilar o projeto está definida em `.nvmrc` (Node.js 22.23.4).

## Fluxo de publicação seguro

1. Mantenha `deploy/cloudflare-pages` como **Production branch** deste projeto Pages temporário de validação.
2. Faça os ajustes e testes nessa branch; os pushes nela atualizam o deploy de validação.
3. Mantenha `main` como versão principal do código no GitHub, sem alterações durante esta etapa.
4. Após a aprovação, abra um Pull Request de `deploy/cloudflare-pages` para `main`.
5. Depois do merge e quando decidir publicar a versão principal, altere a **Production branch** do Cloudflare Pages para `main`.

Assim, a branch de preparação pode ser validada sem integrar alterações prematuramente à branch principal.

## Páginas esperadas após o build

- `/` ou `/index.html` — Simulador de Estações da Terra
- `/batalha-naval.html` — Batalha Naval Geográfica

As texturas do simulador ficam em `public/textures` e devem estar presentes em `dist/textures` após a compilação.

## Validação automatizada

O workflow em `.github/workflows/build.yml` executa `npm ci` e `npm run build` em pushes para `main` e `deploy/cloudflare-pages`, além de Pull Requests destinados a `main`.

O workflow usa `actions/checkout@v7` e `actions/setup-node@v7`, que executam com runtime Node.js 24. Isso é separado da versão do Node.js usada pelo projeto: `setup-node` lê `.nvmrc` e configura Node.js 22.23.4 para instalar dependências e compilar o Vite.
