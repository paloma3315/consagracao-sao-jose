import puppeteer from 'puppeteer-core';

const url = process.argv[2] ?? 'http://localhost:8081';
const out = process.argv[3] ?? 'C:/Users/breno/AppData/Local/Temp/opencode/capture.png';
const scrollTarget = Number(process.argv[4] ?? 0);
const fullPage = process.argv[4] === 'full';
const width = Number(process.env.CAPTURE_WIDTH ?? 390);
const height = Number(process.env.CAPTURE_HEIGHT ?? 844);

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
});

const page = await browser.newPage();
await page.setViewport({
  width,
  height,
  deviceScaleFactor: 2,
  isMobile: false,
  hasTouch: true,
});

page.on('console', (message) => {
  if (message.type() === 'error') console.log(`PAGE ERROR: ${message.text()}`);
});
page.on('pageerror', (error) => console.log(`PAGE EXCEPTION: ${error.message}`));

await page.goto(url, { waitUntil: 'networkidle2', timeout: 120000 });
await new Promise((resolve) => setTimeout(resolve, 1800));

const metrics = await page.evaluate((scroll) => {
  const scrollables = [...document.querySelectorAll('*')]
    .filter((element) => {
      const style = getComputedStyle(element);
      return (
        /(auto|scroll)/.test(style.overflowY) &&
        element.scrollHeight > element.clientHeight + 20
      );
    })
    .sort((a, b) => b.scrollHeight - a.scrollHeight);
  const scroller = scrollables[0];
  if (scroller) scroller.scrollTop = scroll;
  return {
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    bodyHeight: document.body.scrollHeight,
    title: document.title,
    scrollTop: scroller?.scrollTop ?? 0,
    scrollHeight: scroller?.scrollHeight ?? 0,
    clientHeight: scroller?.clientHeight ?? 0,
  };
}, scrollTarget);

await page.screenshot({ path: out, fullPage });
console.log(JSON.stringify(metrics, null, 2));
await browser.close();
