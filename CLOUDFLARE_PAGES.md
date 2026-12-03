# Publicação no Cloudflare Pages

## Configuração do projeto

Ao importar este repositório no Cloudflare Pages, utilize:

- **Framework preset:** Vite
- **Production branch:** `main`
- **Root directory:** `/` (raiz do repositório)
- **Build command:** `npm run build`
- **Build output directory:** `dist`

O projeto utiliza `package-lock.json`; mantenha-o no repositório para que a instalação das dependências seja reproduzível. A versão do Node.js está definida em `.nvmrc`.

## Fluxo de publicação seguro

1. Conecte `LQDias/simulador-sistema-solar` ao Cloudflare Pages.
2. Defina `main` como **Production branch**.
3. Faça os ajustes e testes na branch `deploy/cloudflare-pages`.
4. Use o deployment de Preview gerado para essa branch para validar as duas páginas e seus recursos estáticos.
5. Somente depois da aprovação, abra um Pull Request de `deploy/cloudflare-pages` para `main`.
6. A publicação de produção ocorrerá quando as alterações forem integradas à branch `main`.

## Páginas esperadas após o build

- `/` ou `/index.html` — Simulador de Estações da Terra
- `/batalha-naval.html` — Batalha Naval Geográfica

As texturas do simulador ficam em `public/textures` e devem estar presentes em `dist/textures` após a compilação.
