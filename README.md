# Consagração a São José

Aplicativo católico para Android e para a web (PWA, que funciona também no iPhone), com o projeto iOS disponível no GitHub. Acompanha o fiel na preparação de 33 dias para a consagração a São José e reúne formação, orações, calendário, acompanhamento de progresso e o ato de consagração em uma experiência visual inspirada na arte sacra: verde-musgo, dourado, marfim e iluminuras.

![Tela inicial](docs/screenshots/inicio.jpg)

## Organização do projeto

- [GitHub Project — Consagração a São José](https://github.com/users/paloma3315/projects/2)

## Android, web/PWA e iOS

- **Android:** APK gratuito publicado nas Releases. Veja o link abaixo.
- **Web/PWA (funciona também no iPhone):** **https://paloma3315.github.io/consagracao-sao-jose/** — gratuita, sem lojas e com funcionamento offline após o primeiro carregamento. Publicada no GitHub Pages pelo workflow `.github/workflows/web-pages.yml`. Veja [docs/web.md](docs/web.md).
- **iOS (projeto):** o projeto iOS fica apenas no GitHub como código-fonte e build de simulador. O workflow `.github/workflows/ios-simulator.yml` compila o app no macOS do GitHub Actions e foi validado com sucesso em 14/12/2026. O envio ao TestFlight/App Store foi cancelado e não faz parte do escopo atual. Veja [docs/ios.md](docs/ios.md).

## Usar no iPhone (versão web/PWA)

A forma gratuita de usar o aplicativo no iPhone é pela versão web/PWA:

**https://paloma3315.github.io/consagracao-sao-jose/**

1. Abra o link no **Safari** do iPhone.
2. Toque em **Compartilhar** (ícone de quadrado com seta).
3. Escolha **Adicionar à Tela de Início** e confirme em **Adicionar**.

O app passa a abrir em tela cheia, com ícone próprio. O progresso fica salvo no próprio aparelho e o conteúdo essencial continua disponível offline depois do primeiro carregamento. No Android, o link também funciona no Chrome, com opção de instalar o app ou adicionar à tela inicial.

![QR code da versão web/PWA para iPhone e Android](docs/qrcode-web.png)

Arquivo do QR code na release: `https://github.com/paloma3315/consagracao-sao-jose/releases/latest/download/qrcode-web.png`

Para gerar novamente o QR code: `node scripts/generate-qr.mjs web`. Detalhes técnicos e de manutenção estão em [docs/web.md](docs/web.md).

## Baixar o APK para Android

A versão para Android é publicada na página de Releases deste repositório:

**[Baixar o APK mais recente](https://github.com/paloma3315/consagracao-sao-jose/releases/latest)**

Link direto para o arquivo:

```text
https://github.com/paloma3315/consagracao-sao-jose/releases/latest/download/consagracao-sao-jose.apk
```

## QR code do APK Android

Aponte a câmera do celular para o código abaixo. Ele abre o download direto do APK:

![QR code para baixar o APK](docs/qrcode-apk.png)

O QR code também está disponível como arquivo na release:

```text
https://github.com/paloma3315/consagracao-sao-jose/releases/latest/download/qrcode-apk.png
```

## Imagem para Stories

Arte vertical 1080×1920 para Instagram Stories, WhatsApp Status ou outras redes:

<img src="docs/story-divulgacao.png" width="360" alt="Story de divulgação do aplicativo">

Arquivo na release:

```text
https://github.com/paloma3315/consagracao-sao-jose/releases/latest/download/story-divulgacao.png
```

Ao publicar no Instagram, adicione também o sticker de link com:

```text
https://github.com/paloma3315/consagracao-sao-jose/releases/latest
```

Depois de baixar, abra o arquivo no celular. O Android pode pedir permissão para instalar aplicativos de fontes desconhecidas; permita apenas para o navegador ou gerenciador de arquivos usado no download.

O APK é assinado com a chave de desenvolvimento do projeto, adequado para distribuição gratuita direta e testes. Para publicar na Play Store, é necessário configurar uma chave de produção e seguir as políticas da loja.

## O que o aplicativo oferece

- **Início** com menu completo, arte sacra e retomada da caminhada.
- **Conheça São José**: vida, missão, virtudes, símbolos e presença na Igreja.
- **O que é a consagração**: sentido, liberdade, compromissos e distinção entre adoração e veneração.
- **Preparação dos 33 dias**: 33 meditações originais, com Escritura, silêncio e prece diária.
- **Escolha da data**: calendário interativo; o início é calculado automaticamente.
- **Orações**: orações fundamentais, súplicas tradicionais, Ladainha de São José (com as invocações de 2021) e o Ato de Consagração.
- **Dúvidas frequentes**: respostas objetivas sobre a consagração, a preparação e a vida de fé.
- **Datas dedicadas**: 19 de março, 1º de maio, Sagrada Família, 23 de janeiro, devoções mensais e semanais.
- **Meu progresso**: dias concluídos, próximo dia, datas, grade de 33 dias e opção de recomeçar.
- **Dia da consagração**: orientações antes, durante e depois da entrega.
- **Ato de Consagração**: texto devocional completo e registro local da consagração.
- **Fontes, créditos e privacidade**: documentos, arte, nota editorial e informação sobre dados.

## Como rodar

Requisitos: Node.js 22.13 ou superior e npm.

```bash
npm install
npx expo start
```

No terminal do Expo, escolha:

- `w` para abrir a versão web;
- `a` para Android (emulador ou dispositivo com Expo Go);
- `i` para iOS (macOS com Xcode ou Expo Go).

Também é possível usar diretamente:

```bash
npm run web
npm run android
npm run ios
```

Para gerar a versão web/PWA de produção:

```bash
npm run web:export   # gera dist/ com 404.html, manifesto, service worker e pré-cache
```

A publicação no GitHub Pages é automática pelo workflow `.github/workflows/web-pages.yml` a cada envio para `main`. Veja [docs/web.md](docs/web.md).

## Validação já executada

```bash
npm run typecheck   # TypeScript sem erros
npm run lint        # ESLint sem erros
npm run web:export  # exportação de produção para web/PWA
```

A navegação, a criação da data, o cálculo dos 33 dias, a conclusão de dias, a persistência após recarregar, a alteração de data preservando o progresso, o recomeço e o registro da consagração foram testados na versão web. A versão web/PWA também foi validada no subcaminho `/consagracao-sao-jose/`: 48 rotas, fluxos de data/progresso/consagração, manifesto e ícones, instalabilidade no Chrome, service worker com 55 arquivos em pré-cache e carregamento offline da página inicial e de rotas diretas. Os testes nativos Android/iOS precisam ser feitos em um ambiente com Android Studio/Xcode ou via EAS Build.

Os scripts em `scripts/` (`capture.mjs`, `flow.mjs`, `date-flow.mjs`, `consecration-flow.mjs`, `smoke.mjs` e `generate-qr.mjs`) são ferramentas opcionais de desenvolvimento. Eles usam `puppeteer-core` e o Chrome instalado no computador; não fazem parte do aplicativo publicado. Os testes de navegação aceitam a variável `SMOKE_BASE` para apontar para outra URL (por exemplo, a versão publicada no GitHub Pages).

## Gerar o APK Android

O projeto usa **EAS Build** (nuvem), sem precisar manter pastas nativas no repositório. O APK também é gerado automaticamente pelo workflow `.github/workflows/android-apk.yml`.

```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android --profile preview
npx eas-cli@latest build --platform android --profile production
```

- O perfil `preview` gera um APK para teste; o perfil `production` gera o pacote para a Play Store.
- Os identificadores estão em `app.json`: `com.consagracaosaojose.app`. Altere-os antes de publicar, se necessário.
- A versão do app e os números de build também ficam em `app.json`; o `eas.json` está configurado com incremento automático no perfil de produção.
- Para o iOS, o projeto permanece apenas no GitHub (código e build de simulador); não há envio ao TestFlight/App Store.

## Estrutura

```text
src/app/                 Rotas do Expo Router
  index.tsx              Início
  conheca.tsx            Formação sobre São José
  consagracao.tsx        Explicação da consagração
  preparacao/            Lista e detalhe dos 33 dias
  data.tsx               Calendário e cálculo da data
  oracoes/               Lista e detalhe das orações
  duvidas.tsx            Perguntas frequentes
  datas.tsx              Calendário devocional
  progresso.tsx          Acompanhamento local
  dia-consagracao.tsx    Orientações do dia 33
  ato-consagracao.tsx    Ato de entrega
  fontes.tsx             Referências, arte e privacidade
  _layout.tsx            Fontes, splash e navegação

src/components/          Ornamentos vetoriais e componentes visuais
src/content/             Todo o conteúdo editorial
  dias.ts                33 meditações
  oracoes.ts             Orações e ladainha
  faq.ts                 Dúvidas frequentes
  datas.ts               Datas dedicadas
  jose.ts                Biografia, virtudes e símbolos
  consagracao.ts         Formação sobre a consagração
  fontes.ts              Referências, créditos e avisos
src/lib/dates.ts         Cálculos e formatação de datas
src/state/plan-context.tsx  Plano e progresso no AsyncStorage
src/theme.ts             Cores, fontes, espaçamentos e sombras
public/                  HTML do PWA, manifesto, service worker e ícones
  index.html             Metadados de iPhone/PWA e registro do service worker
  manifest.json          Manifesto do PWA
  sw.js                  Service worker (pré-cache e modo offline)
  icons/                 Ícones 192, 512, maskable e Apple Touch Icon
assets/art/              Reproduções de arte sacra em domínio público
assets/images/           Ícone, splash e favicon
docs/screenshots/        Capturas para documentação
docs/web.md              Publicação e manutenção da versão web/PWA
docs/ios.md              Projeto iOS e build de simulador
.github/workflows/       APK Android, iOS (simulador) e GitHub Pages
scripts/                 Ferramentas de captura/teste, QR e finalização do export web
```

## Como atualizar os conteúdos

Todo o texto está separado da interface, em `src/content/`:

- **Meditações:** edite `dias.ts`. Cada item tem dia, título, subtítulo, etapa, referência bíblica, citação, meditação, pergunta de silêncio, prece e fonte.
- **Orações:** edite `oracoes.ts`. A ladainha tem um campo próprio (`ladainha`) para exibir as invocações em duas colunas.
- **Dúvidas:** edite `faq.ts`, agrupadas por tema.
- **Datas:** edite `datas.ts`; datas móveis, como a Sagrada Família, são calculadas em `src/lib/dates.ts`.
- **Fontes:** mantenha `fontes.ts` atualizado sempre que acrescentar uma citação ou documento.

Depois de editar, rode `npm run typecheck` e `npm run lint`.

### Lógica dos 33 dias

O aplicativo segue o método mais difundido: **o 33º dia é o próprio dia da consagração**. Por isso, ao escolher uma data:

- o início é calculado como `data da consagração - 32 dias`;
- o dia 1 recebe a data de início;
- o dia 33 recebe a data escolhida para a consagração;
- o progresso é salvo localmente e pode ser retomado;
- alterar a data mantém os dias já concluídos; usar **Recomeçar** apaga o plano.

Essa escolha está explicada dentro do app, na seção de dúvidas, e pode ser adaptada no código se o projeto optar por outra forma de contagem.

## Persistência e privacidade

- O plano é salvo com `@react-native-async-storage/async-storage` no próprio dispositivo.
- Não há login, cadastro, analytics, anúncios ou envio de dados para servidores.
- A chave usada é `@consagracao-sao-jose/plano-v1`.
- O botão **Recomeçar** remove a data e os dias concluídos.
- Desinstalar o app ou limpar os dados do aparelho apaga o progresso.

Essas informações também aparecem na tela **Fontes, créditos e privacidade**.

## Conteúdo e referências

O roteiro de meditações, as preces diárias e os textos de apoio foram **redigidos originalmente para este projeto**, com base na Escritura, no Catecismo e nos documentos do Magistério. O app não reproduz o livro _Consagração a São José_, do Pe. Donald H. Calloway, nem outros materiais protegidos. As citações pontuais indicam a fonte.

Principais referências:

- Bíblia Sagrada (Mateus 1–2; Lucas 1–2; e demais passagens citadas).
- Catecismo da Igreja Católica.
- Papa Francisco, _Patris Corde_ (2020).
- São João Paulo II, _Redemptoris Custos_ (1989).
- Leão XIII, _Quamquam Pluries_ (1889) e _Rerum Novarum_ (1891).
- Pio IX, _Quemadmodum Deus_ (1870).
- Congregação para o Culto Divino, Ladainha de São José (1909; invocações de 2021; tradução brasileira da CNBB).
- Santa Teresa de Ávila, _Livro da Vida_, 6, 6-8 (citada por _Patris Corde_).

Links completos e descrições estão em `src/content/fontes.ts` e na tela de fontes do app.

### Arte sacra

As imagens são reproduções de obras em domínio público, obtidas no Wikimedia Commons:

- Bartolomé Esteban Murillo, _São José conduzindo o Menino Jesus_, c. 1670 (Museu Hermitage).
- Guido Reni, _São José e o Menino Jesus_, c. 1635-1640 (Museum of Fine Arts, Houston).
- Georges de La Tour, _São José, o carpinteiro_, c. 1642 (Museu do Louvre).
- Bartolomé Esteban Murillo, _A Fuga para o Egito_, c. 1647-1650 (Detroit Institute of Arts).

Os créditos completos estão na tela **Fontes, créditos e privacidade**.

### Ícone do aplicativo

O ícone é uma ilustração vetorial minimalista de São José com auréola, lírio e cajado, em verde-musgo e dourado, com a inscrição “Consagração a São José” em uma faixa inferior. Os arquivos finais são:

- `assets/images/icon.png` — 1024×1024;
- `assets/images/adaptive-icon.png` — foreground adaptativo do Android;
- `assets/images/splash-icon.png` — splash;
- `assets/images/favicon.png` — favicon;
- `public/icons/` — ícones do PWA (192×192, 512×512, maskable 512×512 e Apple Touch Icon 180×180);
- `assets/store/play-store-icon-512.png` — ícone 512×512 para a ficha da Play Store.

As fontes vetoriais estão em `assets/store/emblem-source.svg` e `assets/store/icon-source.svg`. Para regerar os PNGs depois de editar o SVG:

```bash
node scripts/render-icons.mjs
```

### Fontes tipográficas

Cinzel, EB Garamond e Pinyon Script são distribuídas pela Google Fonts sob a SIL Open Font License e carregadas pelos pacotes `@expo-google-fonts`.

## Observações importantes antes de publicar

1. **Revisão eclesial:** antes de publicar nas lojas, recomenda-se uma revisão teológica e editorial por pessoa habilitada da diocese ou comunidade. O conteúdo foi redigido com cuidado, mas um aplicativo de formação deve passar por essa leitura pastoral.
2. **Direitos de imagem:** as obras usadas são de domínio público. Se forem adicionadas novas imagens, confirme a licença e atualize os créditos.
3. **Identificadores:** altere `ios.bundleIdentifier` e `android.package` em `app.json` se o domínio ou a marca forem diferentes.
4. **Política de privacidade:** a tela de fontes contém a informação básica. Para as lojas, pode ser necessário publicar também uma política de privacidade em URL pública, mesmo quando o app não coleta dados.
5. **Versão:** atualize `version`, `ios.buildNumber` e `android.versionCode` a cada envio às lojas.
