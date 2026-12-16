import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';
import puppeteer from 'puppeteer-core';

const root = process.cwd();

const targets = {
  apk: {
    url: 'https://github.com/paloma3315/consagracao-sao-jose/releases/latest/download/consagracao-sao-jose.apk',
    eyebrow: 'Baixe o aplicativo',
    subtitle: 'Aponte a câmera do celular e baixe o APK gratuitamente.',
    download: 'Android <span>·</span> download gratuito',
    urlText: 'github.com/paloma3315/consagracao-sao-jose',
    output: 'docs/qrcode-apk.png',
  },
  web: {
    url: 'https://paloma3315.github.io/consagracao-sao-jose/',
    eyebrow: 'Use no iPhone ou Android',
    subtitle: 'Aponte a câmera do celular e abra a versão web gratuita.',
    download: 'iPhone e Android <span>·</span> acesso gratuito',
    urlText: 'paloma3315.github.io/consagracao-sao-jose',
    output: 'docs/qrcode-web.png',
  },
};

const targetName = process.argv[2] ?? 'apk';
const target = targets[targetName];

if (!target) {
  console.error(`Destino inválido: ${targetName}. Use "apk" ou "web".`);
  process.exit(1);
}

const { url } = target;

const readFont = (relativePath) =>
  fs.readFileSync(path.join(root, relativePath)).toString('base64');

const cinzel = readFont(
  'node_modules/@expo-google-fonts/cinzel/600SemiBold/Cinzel_600SemiBold.ttf',
);
const pinyon = readFont(
  'node_modules/@expo-google-fonts/pinyon-script/400Regular/PinyonScript_400Regular.ttf',
);
const garamond = readFont(
  'node_modules/@expo-google-fonts/eb-garamond/400Regular/EBGaramond_400Regular.ttf',
);

const qrSvg = (
  await QRCode.toString(url, {
    type: 'svg',
    errorCorrectionLevel: 'H',
    margin: 4,
    width: 720,
    color: {
      dark: '#081C12',
      light: '#FFFBF0',
    },
  })
).replace(/^<\?xml[^>]*>\s*/, '');

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: 'CardCinzel';
    src: url(data:font/ttf;base64,${cinzel}) format('truetype');
    font-weight: 600;
  }
  @font-face {
    font-family: 'CardPinyon';
    src: url(data:font/ttf;base64,${pinyon}) format('truetype');
    font-weight: 400;
  }
  @font-face {
    font-family: 'CardGaramond';
    src: url(data:font/ttf;base64,${garamond}) format('truetype');
    font-weight: 400;
  }
  * { box-sizing: border-box; }
  html, body {
    width: 1080px;
    height: 1350px;
    margin: 0;
    padding: 0;
    background: #081C12;
  }
  body {
    font-family: 'CardGaramond', serif;
  }
  .card {
    position: relative;
    width: 1080px;
    height: 1350px;
    padding: 62px 90px 52px;
    background:
      radial-gradient(ellipse at 50% 38%, #FBF5E7 0%, #F4EAD5 52%, #EAD9B9 100%);
    color: #243A2B;
    overflow: hidden;
  }
  .frame-outer, .frame-inner {
    position: absolute;
    border: 2px solid #C9A45C;
    pointer-events: none;
  }
  .frame-outer { inset: 34px; }
  .frame-inner { inset: 46px; border-width: 1px; border-color: rgba(148,112,47,0.45); }
  .corner {
    position: absolute;
    width: 54px;
    height: 54px;
    border-color: #C9A45C;
    pointer-events: none;
  }
  .corner.tl { top: 58px; left: 58px; border-top: 1px solid #C9A45C; border-left: 1px solid #C9A45C; }
  .corner.tr { top: 58px; right: 58px; border-top: 1px solid #C9A45C; border-right: 1px solid #C9A45C; }
  .corner.bl { bottom: 58px; left: 58px; border-bottom: 1px solid #C9A45C; border-left: 1px solid #C9A45C; }
  .corner.br { bottom: 58px; right: 58px; border-bottom: 1px solid #C9A45C; border-right: 1px solid #C9A45C; }
  .content { position: relative; z-index: 2; text-align: center; }
  .eyebrow {
    font-family: 'CardCinzel', serif;
    font-size: 20px;
    letter-spacing: 6px;
    color: #94702F;
    text-transform: uppercase;
    margin-top: 4px;
  }
  .title {
    font-family: 'CardCinzel', serif;
    font-size: 48px;
    letter-spacing: 3px;
    line-height: 1.12;
    color: #243A2B;
    margin-top: 18px;
    text-transform: uppercase;
  }
  .script {
    font-family: 'CardPinyon', cursive;
    font-size: 112px;
    line-height: 0.98;
    color: #94702F;
    margin-top: -2px;
  }
  .divider {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    margin: 12px auto 20px;
    width: 320px;
  }
  .divider .line { flex: 1; height: 1px; background: #C9A45C; opacity: .65; }
  .divider .diamond {
    width: 11px; height: 11px; transform: rotate(45deg);
    background: #C9A45C; opacity: .8;
  }
  .subtitle {
    font-size: 27px;
    line-height: 1.3;
    color: #4D5F51;
    margin: 0 0 17px;
  }
  .qr-panel {
    width: 760px;
    height: 760px;
    margin: 0 auto;
    padding: 26px;
    background: #FFFBF0;
    border: 2px solid #C9A45C;
    box-shadow: 0 8px 28px rgba(36, 58, 43, 0.14);
  }
  .qr-panel svg { display: block; width: 100%; height: 100%; }
  .download {
    font-family: 'CardCinzel', serif;
    font-size: 22px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #243A2B;
    margin-top: 22px;
  }
  .download span { color: #94702F; }
  .url {
    font-size: 17px;
    letter-spacing: 0.3px;
    color: #6A7869;
    margin-top: 12px;
    word-break: break-all;
  }
  .footer {
    font-family: 'CardCinzel', serif;
    font-size: 14px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #94702F;
    margin-top: 15px;
  }
</style>
</head>
<body>
  <div class="card">
    <div class="frame-outer"></div>
    <div class="frame-inner"></div>
    <div class="corner tl"></div><div class="corner tr"></div>
    <div class="corner bl"></div><div class="corner br"></div>
    <div class="content">
      <div class="eyebrow">${target.eyebrow}</div>
      <div class="title">Consagração a</div>
      <div class="script">São José</div>
      <div class="divider"><div class="line"></div><div class="diamond"></div><div class="line"></div></div>
      <div class="subtitle">${target.subtitle}</div>
      <div class="qr-panel">${qrSvg}</div>
      <div class="download">${target.download}</div>
      <div class="url">${target.urlText}</div>
      <div class="footer">Consagração a São José · 33 dias</div>
    </div>
  </div>
</body>
</html>`;

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--force-color-profile=srgb'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await new Promise((resolve) => setTimeout(resolve, 350));

const out = path.join(root, target.output);
await page.screenshot({ path: out, type: 'png' });
await browser.close();

console.log(`QR code gerado: ${path.relative(root, out)}`);
console.log(`Destino: ${url}`);
