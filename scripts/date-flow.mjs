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
const clickLabel = async (label) => {
  const clicked = await page.evaluate((value) => {
    const target = document.querySelector(`[aria-label="${value}"]`);
    if (!target) return false;
    target.click();
    return true;
  }, label);
  if (!clicked) throw new Error(`Não encontrei aria-label: ${label}`);
  await wait(500);
};
const bodyText = async () => page.evaluate(() => document.body.innerText);
const screenshot = async (name) =>
  page.screenshot({ path: `C:/Users/breno/AppData/Local/Temp/opencode/${name}.png` });

await page.goto(`${base}/data`, { waitUntil: 'networkidle2', timeout: 120000 });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'networkidle2' });
await wait(900);

await clickLabel('20 de março de 2027');
await wait(400);
await screenshot('date-selected-20-march');
await clickText('CONFIRMAR ESTA DATA');
await page.waitForFunction(() => location.pathname.includes('/progresso'), { timeout: 15000 });
await wait(700);
let text = await bodyText();
console.log('Data 20 março aplicada:', text.includes('20 de março de 2027'));
console.log('Início 16 fevereiro:', text.includes('16 de fevereiro de 2027'));

await page.goto(`${base}/progresso`, { waitUntil: 'networkidle2' });
await wait(600);
await clickText('CONTINUAR DIA 1');
await page.waitForFunction(() => location.pathname.includes('/preparacao/1'), { timeout: 15000 });
await wait(600);
await clickText('CONCLUIR ESTE DIA');
await wait(800);
console.log('Dia 1 concluído:', (await bodyText()).includes('Dia concluído'));

await page.goto(`${base}/data`, { waitUntil: 'networkidle2' });
await wait(700);
await clickText('1º de maio');
await wait(500);
await screenshot('date-selected-may');
await clickText('ATUALIZAR MINHA DATA');
await page.waitForFunction(() => location.pathname.includes('/progresso'), { timeout: 15000 });
await wait(700);
text = await bodyText();
console.log('Nova data 1 maio:', text.includes('1 de maio de 2027'));
console.log('Progresso preservado:', text.includes('1 de 33 dias'));
await screenshot('progress-preserved-after-date-change');

await clickText('RECOMEÇAR');
await wait(400);
await screenshot('progress-reset-confirm');
await clickText('SIM, APAGAR MINHA CAMINHADA');
await wait(700);
text = await bodyText();
console.log('Reset concluído:', text.includes('Sua caminhada ainda não começou'));
await screenshot('progress-after-reset');

await browser.close();
