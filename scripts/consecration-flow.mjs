import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: false });
page.on('pageerror', (error) => console.log(`PAGE EXCEPTION: ${error.message}`));
page.on('console', (message) => {
  if (message.type() === 'error') console.log(`PAGE ERROR: ${message.text()}`);
});

const base = process.env.SMOKE_BASE ?? 'http://localhost:8081';
const wait = (time) => new Promise((resolve) => setTimeout(resolve, time));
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
  if (!clicked) throw new Error(`Não encontrei: ${needle}`);
  await wait(800);
};
const bodyText = async () => page.evaluate(() => document.body.innerText);
const shot = async (name) =>
  page.screenshot({ path: `C:/Users/breno/AppData/Local/Temp/opencode/${name}.png` });

await page.goto(base, { waitUntil: 'networkidle2', timeout: 120000 });
await page.evaluate(() => {
  const plan = {
    version: 1,
    consecrationDate: '2026-12-14',
    startDate: '2026-11-12',
    completedDays: Array.from({ length: 32 }, (_, index) => index + 1),
    createdAt: new Date().toISOString(),
    consecratedAt: null,
  };
  window.localStorage.setItem('@consagracao-sao-jose/plano-v1', JSON.stringify(plan));
});
await page.reload({ waitUntil: 'networkidle2' });
await wait(1000);

await page.goto(`${base}/progresso`, { waitUntil: 'networkidle2' });
await wait(700);
let text = await bodyText();
console.log('Progresso 32 de 33:', text.includes('32 de 33 dias'));
await shot('consecration-01-progress-32');

await page.goto(`${base}/ato-consagracao`, { waitUntil: 'networkidle2' });
await wait(700);
text = await bodyText();
console.log('Ato disponível:', text.toLowerCase().includes('registrar minha consagração'));
await clickText('REGISTRAR MINHA CONSAGRAÇÃO');
await wait(900);
text = await bodyText();
console.log('Consagração registrada:', text.toLowerCase().includes('consagração registrada'));
await shot('consecration-02-registered');

await page.goto(`${base}/progresso`, { waitUntil: 'networkidle2' });
await wait(700);
text = await bodyText();
console.log('Progresso 33 de 33:', text.includes('33 de 33 dias'));
console.log('Mensagem de consagração:', text.includes('Sua consagração foi registrada'));
await shot('consecration-03-progress-33');

await page.reload({ waitUntil: 'networkidle2' });
await wait(900);
text = await bodyText();
console.log('Consecration persisted:', text.includes('33 de 33 dias'));

await page.goto(base, { waitUntil: 'networkidle2' });
await wait(700);
text = await bodyText();
console.log('Home finalizada:', text.includes('Caminhada concluída'));
await shot('consecration-04-home');

await browser.close();
