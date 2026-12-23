// Fotografa as paginas do site em codigo (computador 1440 e celular 390) e confere rolagem lateral.
// Uso (Windows): node ferramentas/fotografar.cjs [index,produto]   (PUPPETEER_CORE como no banners.cjs)
const path = require('path'), fs = require('fs');
const { pathToFileURL } = require('url');
const puppeteer = require(process.env.PUPPETEER_CORE || 'puppeteer-core');
const CHROME = process.env.CHROME || 'C:\\Users\\luere\\.cache\\puppeteer\\chrome\\win64-154.0.8037.57\\chrome-win64\\chrome.exe';
const RAIZ = path.join(__dirname, '..');
const SAIDA = process.env.SAIDA || path.join(process.env.USERPROFILE || RAIZ, 'Downloads', 'Fatto - site em codigo');
fs.mkdirSync(SAIDA, { recursive: true });
const PAGINAS = (process.argv[2] || 'index,produto').split(',');

(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--disable-gpu', '--allow-file-access-from-files'] });
  let erros = 0;
  for (const pg of PAGINAS) {
    const [arq, qs] = pg.split('?');
    for (const [disp, vp] of [['computador', { width: 1440, height: 900, deviceScaleFactor: 1 }], ['celular', { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]]) {
      const p = await b.newPage();
      const falhas = [];
      p.on('pageerror', (e) => falhas.push('JS: ' + e.message));
      p.on('requestfailed', (r) => falhas.push('falhou: ' + r.url().split('/').slice(-2).join('/')));
      await p.setViewport(vp);
      await p.goto(pathToFileURL(path.join(RAIZ, arq + '.html')).href + (qs ? '?' + qs : ''), { waitUntil: 'networkidle0', timeout: 90000 });
      await p.evaluate(() => document.fonts.ready);
      // rola ate o fim para carregar as imagens com loading=lazy
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
      await p.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))));
      const med = await p.evaluate(() => ({ janela: innerWidth, rolagem: document.documentElement.scrollWidth, quebradas: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src.split('/').pop()) }));
      // na foto de pagina inteira, o que e fixo na tela sairia no meio: solta o cabecalho e esconde barras fixas
      await p.evaluate(() => { const h = document.querySelector('.head-main'); if (h) h.style.position = 'relative'; document.querySelectorAll('.btn-whatsapp,.product-mobile-bar').forEach((e) => { e.style.display = 'none'; }); });
      const nome = `${arq}${qs ? '-' + qs.replace(/[^a-z0-9]+/gi, '-') : ''}-${disp}`;
      await p.screenshot({ path: path.join(SAIDA, nome + '.png'), fullPage: true });
      const ok = med.rolagem <= med.janela && !med.quebradas.length && !falhas.length;
      if (!ok) erros++;
      console.log(nome, `janela ${med.janela} rolagem ${med.rolagem}`, med.quebradas.length ? 'IMAGENS QUEBRADAS: ' + med.quebradas.join(', ') : '', falhas.join(' | '), ok ? 'OK' : 'PROBLEMA');
      await p.close();
    }
  }
  await b.close();
  process.exit(erros ? 1 : 0);
})().catch((e) => { console.error('ERRO', e.message); process.exit(1); });
