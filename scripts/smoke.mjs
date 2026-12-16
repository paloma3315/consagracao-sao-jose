import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: false });
const failures = [];
page.on('pageerror', (error) => failures.push(`pageerror: ${error.message}`));
page.on('console', (message) => {
  if (message.type() === 'error') failures.push(`console: ${message.text()}`);
});

const base = process.env.SMOKE_BASE ?? 'http://localhost:8081';
const routes = [
  '/',
  '/conheca',
  '/consagracao',
  '/preparacao',
  '/data',
  '/oracoes',
  '/oracoes/pai-nosso',
  '/oracoes/ladainha-sao-jose',
  '/oracoes/ato-consagracao',
  '/duvidas',
  '/datas',
  '/progresso',
  '/dia-consagracao',
  '/ato-consagracao',
  '/fontes',
  ...Array.from({ length: 33 }, (_, index) => `/preparacao/${index + 1}`),
];

for (const route of routes) {
  try {
    await page.goto(base + route, { waitUntil: 'networkidle2', timeout: 30000 });
    await page.waitForFunction(() => document.body.innerText.trim().length > 20, {
      timeout: 10000,
    });
    if (route.startsWith('/preparacao/')) {
      const day = route.split('/').pop();
      const text = await page.evaluate(() => document.body.innerText);
      if (!text.toUpperCase().includes(`DIA ${day} DE 33`)) {
        failures.push(`${route}: número do dia não encontrado`);
      }
    }
    if (route === '/oracoes/ladainha-sao-jose') {
      const text = await page.evaluate(() => document.body.innerText);
      if (!text.includes('Protetor da Santa Igreja')) {
        failures.push(`${route}: conteúdo da ladainha incompleto`);
      }
    }
  } catch (error) {
    failures.push(`${route}: ${error.message}`);
  }
}

console.log(`Rotas verificadas: ${routes.length}`);
if (failures.length) {
  console.log('Falhas:');
  console.log([...new Set(failures)].join('\n'));
  process.exitCode = 1;
} else {
  console.log('Todas as rotas carregaram sem erros.');
}
await browser.close();
