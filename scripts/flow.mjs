import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
});

const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: false });
page.on('pageerror', (error) => console.log(`PAGE EXCEPTION: ${error.message}`));

const base = process.env.SMOKE_BASE ?? 'http://localhost:8081';
const shot = async (name) => {
  await page.screenshot({
    path: `C:/Users/breno/AppData/Local/Temp/opencode/${name}.png`,
  });
};
const text = async () => page.evaluate(() => document.body.innerText);
const clickText = async (needle) => {
  const clicked = await page.evaluate((value) => {
    const candidates = [...document.querySelectorAll('[role="button"], [role="link"], button, a')];
    const target = candidates.find((element) =>
      (element.textContent ?? '').toUpperCase().includes(value.toUpperCase()),
    );
    if (!target) return false;
    target.click();
    return true;
  }, needle);
  if (!clicked) throw new Error(`Não encontrei o elemento: ${needle}`);
  await new Promise((resolve) => setTimeout(resolve, 900));
};
const waitForText = async (needle) => {
  await page.waitForFunction(
    (value) => (document.body.innerText ?? '').toUpperCase().includes(value.toUpperCase()),
    { timeout: 20000 },
    needle,
  );
};

await page.goto(base, { waitUntil: 'networkidle2', timeout: 120000 });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'networkidle2' });
await new Promise((resolve) => setTimeout(resolve, 1200));

await page.goto(`${base}/data`, { waitUntil: 'networkidle2' });
await new Promise((resolve) => setTimeout(resolve, 800));
await shot('flow-01-data');
await clickText('CONFIRMAR ESTA DATA');
await page.waitForFunction(() => location.pathname.includes('/progresso'), { timeout: 15000 });
await new Promise((resolve) => setTimeout(resolve, 900));
await shot('flow-02-progress-empty');
let body = await text();
console.log('Após confirmar data:', body.includes('0 de 33 dias') || body.includes('0 DE 33 DIAS'));

await clickText('CONTINUAR DIA 1');
await page.waitForFunction(() => location.pathname.includes('/preparacao/1'), { timeout: 15000 });
await new Promise((resolve) => setTimeout(resolve, 900));
await shot('flow-03-day1');
await clickText('CONCLUIR ESTE DIA');
await waitForText('DIA CONCLUÍDO');
await shot('flow-04-day1-done');
body = await text();
console.log('Dia concluído:', body.toLowerCase().includes('dia concluído'));

await page.goto(`${base}/progresso`, { waitUntil: 'networkidle2' });
await new Promise((resolve) => setTimeout(resolve, 900));
await shot('flow-05-progress-one');
body = await text();
console.log('Progresso 1 de 33:', body.includes('1 de 33 dias') || body.includes('1 DE 33 DIAS'));

await page.reload({ waitUntil: 'networkidle2' });
await new Promise((resolve) => setTimeout(resolve, 1200));
body = await text();
console.log('Persistiu após recarregar:', body.includes('1 de 33 dias') || body.includes('1 DE 33 DIAS'));
await shot('flow-06-progress-reload');

await page.goto(`${base}/`, { waitUntil: 'networkidle2' });
await new Promise((resolve) => setTimeout(resolve, 900));
await shot('flow-07-home-progress');
body = await text();
console.log('Home mostra continuar:', body.includes('CONTINUAR DIA 2'));

await browser.close();
