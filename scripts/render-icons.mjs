import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const root = process.cwd();
const emblemPath = path.join(root, 'assets/store/emblem-source.svg');
const emblem = fs.readFileSync(emblemPath, 'utf8');
const inner = emblem
  .slice(emblem.indexOf('>', emblem.indexOf('<svg')) + 1, emblem.lastIndexOf('</svg>'))
  .trim();

const cinzel = fs
  .readFileSync(
    path.join(root, 'node_modules/@expo-google-fonts/cinzel/600SemiBold/Cinzel_600SemiBold.ttf'),
  )
  .toString('base64');
const pinyon = fs
  .readFileSync(
    path.join(
      root,
      'node_modules/@expo-google-fonts/pinyon-script/400Regular/PinyonScript_400Regular.ttf',
    ),
  )
  .toString('base64');

const fontStyle = `
  <style>
    @font-face {
      font-family: 'IconCinzel';
      src: url(data:font/ttf;base64,${cinzel}) format('truetype');
      font-weight: 600;
      font-style: normal;
    }
    @font-face {
      font-family: 'IconPinyon';
      src: url(data:font/ttf;base64,${pinyon}) format('truetype');
      font-weight: 400;
      font-style: normal;
    }
  </style>`;

const backgroundDefs = `
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#22573C"/>
      <stop offset="0.52" stop-color="#123322"/>
      <stop offset="1" stop-color="#081C12" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#E8C77E" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#E8C77E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="titleGold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F6E3B0"/>
      <stop offset="0.55" stop-color="#E1C077"/>
      <stop offset="1" stop-color="#B88F49"/>
    </linearGradient>
  </defs>`;

function bandSvg(fill = '#081C12') {
  return `
  <g id="title-band">
    <rect x="0" y="796" width="1024" height="228" fill="${fill}"/>
    <rect x="0" y="796" width="1024" height="4" fill="url(#gold)"/>
    <rect x="0" y="807" width="1024" height="1.5" fill="#EAD08F" opacity="0.30"/>
    <g stroke="#CDA75E" stroke-width="2" opacity="0.65">
      <line x1="214" y1="850" x2="282" y2="850"/>
      <line x1="742" y1="850" x2="810" y2="850"/>
    </g>
    <circle cx="204" cy="850" r="4" fill="#CDA75E" opacity="0.85"/>
    <circle cx="820" cy="850" r="4" fill="#CDA75E" opacity="0.85"/>
    <text x="512" y="863" text-anchor="middle" font-family="IconCinzel" font-weight="600" font-size="37" letter-spacing="4.5" fill="#EED79E">CONSAGRAÇÃO A</text>
    <text x="512" y="968" text-anchor="middle" font-family="IconPinyon" font-weight="400" font-size="92" fill="url(#titleGold)">São José</text>
    <rect x="0" y="1020" width="1024" height="264" fill="#081C12"/>
  </g>`;
}

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
${fontStyle}
${backgroundDefs}
<rect width="1024" height="1024" fill="#081C12"/>
<ellipse cx="512" cy="430" rx="570" ry="570" fill="url(#bgGlow)"/>
<circle cx="512" cy="408" r="330" fill="url(#glow)"/>
${inner}
${bandSvg()}
</svg>`;

const adaptiveSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
${fontStyle}
${backgroundDefs}
<g transform="translate(512 512) scale(0.68) translate(-512 -512)">
${inner}
${bandSvg('#081C12')}
</g>
</svg>`;

fs.writeFileSync(path.join(root, 'assets/store/icon-source.svg'), iconSvg, 'utf8');

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--force-color-profile=srgb'],
});

async function render(svg, outPath, size, transparent = false) {
  const page = await browser.newPage();
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await page.setContent(
    `<!doctype html><html><head><style>
      html, body { margin: 0; padding: 0; background: transparent; }
      svg { display: block; width: ${size}px; height: ${size}px; }
    </style></head><body>${svg}</body></html>`,
    { waitUntil: 'load' },
  );
  await page.evaluate(() => document.fonts.ready);
  await new Promise((resolve) => setTimeout(resolve, 250));
  const fontsOk = await page.evaluate(() => ({
    cinzel: document.fonts.check('600 37px IconCinzel'),
    pinyon: document.fonts.check('400 92px IconPinyon'),
  }));
  if (!fontsOk.cinzel || !fontsOk.pinyon) {
    console.warn(`Atenção: fontes do ícone não carregaram em ${path.basename(outPath)}`, fontsOk);
  }
  await page.screenshot({
    path: outPath,
    omitBackground: transparent,
    clip: { x: 0, y: 0, width: size, height: size },
  });
  await page.close();
  console.log(`Gerado: ${path.relative(root, outPath)} (${size}x${size})`);
}

await render(iconSvg, path.join(root, 'assets/images/icon.png'), 1024);
await render(iconSvg, path.join(root, 'assets/images/splash-icon.png'), 512);
await render(iconSvg, path.join(root, 'assets/images/favicon.png'), 64);
await render(iconSvg, path.join(root, 'assets/store/play-store-icon-512.png'), 512);
await render(adaptiveSvg, path.join(root, 'assets/images/adaptive-icon.png'), 1024, true);

await browser.close();
