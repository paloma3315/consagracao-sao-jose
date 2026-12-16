# Versão web/PWA (GitHub Pages)

A versão web do aplicativo fica publicada gratuitamente em:

**https://paloma3315.github.io/consagracao-sao-jose/**

Ela funciona em iPhone, iPad, Android e computador pelo navegador, sem loja de aplicativos e sem TestFlight. No iPhone, pode ser adicionada à Tela de Início pelo Safari e passa a abrir em tela cheia.

## Como usar no iPhone

1. Abra **https://paloma3315.github.io/consagracao-sao-jose/** no **Safari**.
2. Toque em **Compartilhar** (ícone de quadrado com seta).
3. Escolha **Adicionar à Tela de Início** e confirme em **Adicionar**.

No Android, o mesmo link funciona no Chrome, que também oferece a opção **Instalar aplicativo** ou **Adicionar à tela inicial**.

## O que é a versão web/PWA

- **Código:** o mesmo aplicativo Expo/React Native, exportado para web com `npm run web:export`.
- **Subcaminho:** `experiments.baseUrl` em `app.json` está definido como `/consagracao-sao-jose`, porque o GitHub Pages publica o projeto em `https://paloma3315.github.io/consagracao-sao-jose/`.
- **Roteamento:** `web.output` é `single` (SPA). O script `scripts/finalize-web-export.mjs` copia `dist/index.html` para `dist/404.html`; assim, rotas diretas como `/preparacao/12` também abrem no GitHub Pages.
- **Manifesto e ícones:** `public/manifest.json` e `public/icons/` (192, 512, maskable 512 e Apple Touch Icon 180). Os metadados para iOS ficam em `public/index.html`.
- **Offline:** `public/sw.js` é um service worker que guarda em cache o HTML, os bundles, as fontes, as imagens e os ícones. O script de finalização gera a lista de pré-cache e um hash de build no service worker a cada exportação. Depois do primeiro carregamento, o app continua abrindo sem internet.
- **Progresso:** continua salvo localmente no navegador/aparelho (AsyncStorage/IndexedDB). Limpar os dados do site ou remover o app da Tela de Início pode apagar o progresso.
- **Privacidade:** a versão web não envia dados de uso para servidores; o GitHub Pages apenas entrega os arquivos estáticos.

## Publicação automática

O workflow `.github/workflows/web-pages.yml` é executado a cada push em `main` que altere o app, os assets, o conteúdo, o `public/`, o script de exportação ou o próprio workflow. Ele:

1. instala as dependências com `npm ci`;
2. exporta o app com `npm run web:export`;
3. envia `dist/` como artefato do GitHub Pages;
4. publica no ambiente `github-pages`.

Também é possível disparar manualmente pela aba **Actions** do repositório (workflow **Publicar versão web (GitHub Pages)**).

Se o repositório for copiado para outra conta ou outro nome, ajuste:

- `experiments.baseUrl` em `app.json` (ex.: `/novo-nome`);
- os caminhos absolutos em `public/index.html`, `public/manifest.json`, `public/sw.js` e `scripts/finalize-web-export.mjs`;
- o workflow para apontar para o novo repositório.

## Testar localmente

```bash
npm run web:export
npx expo serve
```

O `expo serve` atende na raiz; para simular exatamente o GitHub Pages (subcaminho `/consagracao-sao-jose/` e fallback `404.html` com status 404), sirva a pasta `dist/` com um servidor que monte esse subcaminho. Os scripts `scripts/smoke.mjs`, `scripts/flow.mjs`, `scripts/date-flow.mjs` e `scripts/consecration-flow.mjs` aceitam a variável `SMOKE_BASE`:

```bash
SMOKE_BASE=http://127.0.0.1:4173/consagracao-sao-jose node scripts/smoke.mjs
```

No PowerShell:

```powershell
$env:SMOKE_BASE='http://127.0.0.1:4173/consagracao-sao-jose'
node scripts/smoke.mjs
```

O service worker só é registrado automaticamente em HTTPS (o GitHub Pages fornece HTTPS). Em `http://127.0.0.1` também é possível testar o registro manualmente pelo console do navegador.

## Solução de problemas

- **Página em branco ou sem estilos:** confirme que `baseUrl` e os caminhos em `public/index.html`, `public/manifest.json`, `public/sw.js` e `scripts/finalize-web-export.mjs` correspondem ao nome do repositório.
- **Mudanças não aparecem:** aguarde a conclusão do workflow e recarregue; o service worker usa rede primeiro para a página e cache primeiro para arquivos com hash, então atualizações são buscadas online.
- **Ícone antigo na Tela de Início:** remova o atalho e adicione novamente após a atualização.
- **Progresso sumiu:** os dados ficam no armazenamento do próprio aparelho/navegador; limpar dados do site, usar navegação privada ou trocar de aparelho começa um novo progresso.
