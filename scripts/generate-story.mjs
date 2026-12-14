import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';
import puppeteer from 'puppeteer-core';

const root = process.cwd();
const apkUrl =
  'https://github.com/paloma3315/consagracao-sao-jose/releases/latest/download/consagracao-sao-jose.apk';

const readBase64 = (relativePath) =>
  fs.readFileSync(path.join(root, relativePath)).toString('base64');

const cinzel = readBase64(
  'node_modules/@expo-google-fonts/cinzel/600SemiBold/Cinzel_600SemiBold.ttf',
);
const pinyon = readBase64(
  'node_modules/@expo-google-fonts/pinyon-script/400Regular/PinyonScript_400Regular.ttf',
);
const garamond = readBase64(
  'node_modules/@expo-google-fonts/eb-garamond/400Regular/EBGaramond_400Regular.ttf',
);
const garamondItalic = readBase64(
  'node_modules/@expo-google-fonts/eb-garamond/400Regular_Italic/EBGaramond_400Regular_Italic.ttf',
);
const art = readBase64('assets/art/sao-jose-murillo.jpg');

const qrSvg = (
  await QRCode.toString(apkUrl, {
    type: 'svg',
    errorCorrectionLevel: 'H',
    margin: 3,
    width: 320,
    color: {
      dark: '#081C12',
      light: '#FFFBF0',
    },
  })
).replace(/^<\?xml[^>]*>\s*/, '');

const rays = Array.from({ length: 36 }, (_, index) => {
  const angle = (index / 36) * Math.PI * 2;
  const inner = 145;
  const outer = index % 2 === 0 ? 178 : 166;
  return {
    x1: 200 + Math.cos(angle) * inner,
    y1: 200 + Math.sin(angle) * inner,
    x2: 200 + Math.cos(angle) * outer,
    y2: 200 + Math.sin(angle) * outer,
    width: index % 3 === 0 ? 1.2 : 0.7,
  };
});

const halo = `<svg width="960" height="960" viewBox="0 0 400 400">
  <circle cx="200" cy="200" r="132" fill="none" stroke="#C9A45C" stroke-width="1.2"/>
  <circle cx="200" cy="200" r="124" fill="none" stroke="#C9A45C" stroke-width="0.6"/>
  ${rays
    .map(
      (ray) =>
        `<line x1="${ray.x1.toFixed(2)}" y1="${ray.y1.toFixed(2)}" x2="${ray.x2.toFixed(2)}" y2="${ray.y2.toFixed(2)}" stroke="#C9A45C" stroke-width="${ray.width}"/>`,
    )
    .join('')}
</svg>`;

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: 'StoryCinzel';
    src: url(data:font/ttf;base64,${cinzel}) format('truetype');
    font-weight: 600;
  }
  @font-face {
    font-family: 'StoryPinyon';
    src: url(data:font/ttf;base64,${pinyon}) format('truetype');
    font-weight: 400;
  }
  @font-face {
    font-family: 'StoryGaramond';
    src: url(data:font/ttf;base64,${garamond}) format('truetype');
    font-weight: 400;
  }
  @font-face {
    font-family: 'StoryGaramond';
    src: url(data:font/ttf;base64,${garamondItalic}) format('truetype');
    font-weight: 400;
    font-style: italic;
  }
  * { box-sizing: border-box; }
  html, body {
    width: 1080px;
    height: 1920px;
    margin: 0;
    padding: 0;
    background: #06160E;
  }
  body { font-family: 'StoryGaramond', serif; }
  .story {
    position: relative;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background:
      radial-gradient(circle at 50% 25%, #1A4A31 0%, #0D2B1C 44%, #06160E 100%);
    color: #F4EAD5;
  }
  .halo {
    position: absolute;
    top: -165px;
    left: 50%;
    transform: translateX(-50%);
    opacity: 0.16;
  }
  .frame-outer, .frame-inner {
    position: absolute;
    border: 2px solid #C9A45C;
    pointer-events: none;
  }
  .frame-outer { inset: 34px; opacity: .8; }
  .frame-inner { inset: 48px; border-width: 1px; border-color: rgba(201,164,92,.36); }
  .corner {
    position: absolute;
    width: 62px;
    height: 62px;
    border-color: #C9A45C;
    opacity: .65;
  }
  .corner.tl { top: 62px; left: 62px; border-top: 1px solid #C9A45C; border-left: 1px solid #C9A45C; }
  .corner.tr { top: 62px; right: 62px; border-top: 1px solid #C9A45C; border-right: 1px solid #C9A45C; }
  .corner.bl { bottom: 62px; left: 62px; border-bottom: 1px solid #C9A45C; border-left: 1px solid #C9A45C; }
  .corner.br { bottom: 62px; right: 62px; border-bottom: 1px solid #C9A45C; border-right: 1px solid #C9A45C; }

  .eyebrow {
    position: absolute;
    top: 94px;
    left: 0;
    right: 0;
    text-align: center;
    font-family: 'StoryCinzel', serif;
    font-size: 18px;
    letter-spacing: 6px;
    color: #EED79E;
    text-transform: uppercase;
  }
  .title {
    position: absolute;
    top: 138px;
    left: 0;
    right: 0;
    text-align: center;
    font-family: 'StoryCinzel', serif;
    font-size: 58px;
    line-height: 1.1;
    letter-spacing: 2.5px;
    color: #F4EAD5;
    text-transform: uppercase;
  }
  .script {
    position: absolute;
    top: 210px;
    left: 0;
    right: 0;
    text-align: center;
    font-family: 'StoryPinyon', cursive;
    font-size: 166px;
    line-height: .95;
    color: #EED79E;
    text-shadow: 0 3px 20px rgba(201,164,92,.18);
  }
  .divider {
    position: absolute;
    top: 405px;
    left: 50%;
    transform: translateX(-50%);
    width: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 13px;
  }
  .divider .line { flex: 1; height: 1px; background: #C9A45C; opacity: .6; }
  .divider .diamond {
    width: 10px; height: 10px; transform: rotate(45deg); background: #C9A45C; opacity: .85;
  }
  .subtitle {
    position: absolute;
    top: 438px;
    left: 140px;
    right: 140px;
    text-align: center;
    font-family: 'StoryGaramond', serif;
    font-style: italic;
    font-size: 30px;
    line-height: 1.35;
    color: rgba(244,234,213,.78);
  }
  .art-frame {
    position: absolute;
    top: 540px;
    left: 270px;
    width: 540px;
    height: 762px;
    padding: 6px;
    border: 2px solid #C9A45C;
    border-radius: 270px 270px 14px 14px;
    background: #06160E;
    box-shadow: 0 18px 40px rgba(0,0,0,.35);
  }
  .art-frame img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 264px 264px 9px 9px;
    border: 1px solid rgba(238,215,158,.42);
  }
  .qr-card {
    position: absolute;
    top: 1325px;
    left: 90px;
    width: 900px;
    height: 370px;
    padding: 21px;
    display: flex;
    gap: 25px;
    background: linear-gradient(135deg, #FBF5E7 0%, #F1E3C7 100%);
    border: 2px solid #C9A45C;
    border-radius: 16px;
    box-shadow: 0 18px 44px rgba(0,0,0,.28);
    color: #243A2B;
  }
  .qr-box {
    width: 326px;
    height: 326px;
    padding: 12px;
    flex: 0 0 326px;
    background: #FFFBF0;
    border: 1px solid #C9A45C;
  }
  .qr-box svg { display: block; width: 100%; height: 100%; }
  .qr-copy { flex: 1; padding: 8px 4px 0 0; }
  .qr-eyebrow {
    font-family: 'StoryCinzel', serif;
    font-size: 14px;
    letter-spacing: 3px;
    color: #94702F;
    text-transform: uppercase;
  }
  .qr-title {
    font-family: 'StoryCinzel', serif;
    font-size: 30px;
    line-height: 1.18;
    color: #243A2B;
    margin-top: 5px;
  }
  .qr-desc {
    font-size: 21px;
    line-height: 1.35;
    color: #4D5F51;
    margin-top: 8px;
  }
  .qr-tag {
    display: inline-block;
    margin-top: 10px;
    padding: 5px 10px 4px;
    border: 1px solid rgba(148,112,47,.4);
    border-radius: 99px;
    font-family: 'StoryCinzel', serif;
    font-size: 10px;
    letter-spacing: 2px;
    color: #94702F;
    text-transform: uppercase;
  }
  .qr-url {
    margin-top: 13px;
    font-size: 15.5px;
    line-height: 1.25;
    color: #6A7869;
    word-break: break-all;
  }
  .qr-url strong {
    display: block;
    font-family: 'StoryCinzel', serif;
    font-weight: 600;
    font-size: 10px;
    letter-spacing: 2px;
    color: #94702F;
    text-transform: uppercase;
    margin-bottom: 3px;
  }
  .bottom {
    position: absolute;
    top: 1740px;
    left: 0;
    right: 0;
    text-align: center;
    font-family: 'StoryCinzel', serif;
    font-size: 14px;
    letter-spacing: 3px;
    color: #C9A45C;
    text-transform: uppercase;
    opacity: .85;
  }
  .bottom .small {
    display: block;
    margin-top: 8px;
    font-family: 'StoryGaramond', serif;
    font-style: italic;
    font-size: 20px;
    letter-spacing: 0.2px;
    color: rgba(244,234,213,.58);
    text-transform: none;
  }
</style>
</head>
<body>
  <div class="story">
    <div class="halo">${halo}</div>
    <div class="frame-outer"></div>
    <div class="frame-inner"></div>
    <div class="corner tl"></div><div class="corner tr"></div>
    <div class="corner bl"></div><div class="corner br"></div>

    <div class="eyebrow">Aplicativo católico · Android</div>
    <div class="title">Consagração a</div>
    <div class="script">São José</div>
    <div class="divider"><div class="line"></div><div class="diamond"></div><div class="line"></div></div>
    <div class="subtitle">33 dias de oração, silêncio e entrega<br>sob a proteção do guardião do Redentor.</div>

    <div class="art-frame">
      <img src="data:image/jpeg;base64,${art}" alt="São José conduzindo o Menino Jesus">
    </div>

    <div class="qr-card">
      <div class="qr-box">${qrSvg}</div>
      <div class="qr-copy">
        <div class="qr-eyebrow">Baixe gratuitamente</div>
        <div class="qr-title">Leve São José<br>com você</div>
        <div class="qr-desc">Aponte a câmera do celular para baixar o APK e começar a preparação.</div>
        <div class="qr-tag">Android · 33 dias</div>
        <div class="qr-url"><strong>Link para baixar</strong>github.com/paloma3315/consagracao-sao-jose/releases/latest</div>
      </div>
    </div>

    <div class="bottom">
      Consagração a São José · 33 dias
      <span class="small">São José, rogai por nós.</span>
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
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await new Promise((resolve) => setTimeout(resolve, 400));

const out = path.join(root, 'docs/story-divulgacao.png');
await page.screenshot({ path: out, type: 'png' });
await browser.close();

console.log(`Story gerado: ${path.relative(root, out)}`);
console.log(`QR aponta para: ${apkUrl}`);
