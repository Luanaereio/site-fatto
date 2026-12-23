// Testa no navegador: trocar a cor troca a foto; Comprar soma na sacola; sacola mostra a foto da cor certa.
// Uso (Windows): node ferramentas/testar-cliques.cjs   (PUPPETEER_CORE como no banners.cjs)
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require(process.env.PUPPETEER_CORE || 'puppeteer-core');
const CHROME = process.env.CHROME || 'C:\\Users\\luere\\.cache\\puppeteer\\chrome\\win64-154.0.8037.57\\chrome-win64\\chrome.exe';
const url = (arq) => pathToFileURL(path.join(__dirname, '..', arq)).href;
let falhas = 0;
const confere = (ok, msg) => { console.log(ok ? 'OK   ' : 'FALHA', msg); if (!ok) falhas++; };

(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--disable-gpu', '--allow-file-access-from-files'] });
  const p = await b.newPage();
  const erros = []; p.on('pageerror', (e) => erros.push(e.message));
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(url('produto.html') + '?p=polo-95', { waitUntil: 'networkidle0' });
  await p.evaluate(() => localStorage.clear());
  await p.reload({ waitUntil: 'networkidle0' });
  const foto = () => p.$eval('#fotos img', (i) => i.getAttribute('src'));
  confere((await foto()).endsWith('polo-95/marrom.webp'), 'abre na cor Marrom: ' + await foto());
  confere(await p.$eval('#aviso', (e) => getComputedStyle(e).display === 'none'), 'aviso "na sacola" escondido antes de comprar');
  for (const [n, arq] of [['Cinza Mescla', 'cinza-mescla'], ['Preto', 'preto'], ['Azul Marinho', 'azul-marinho']]) {
    await p.click(`#cores [data-v="${n}"]`);
    confere((await foto()).endsWith(`polo-95/${arq}.webp`), `clicar ${n} troca a foto: ${await foto()}`);
    confere((await p.$eval('#cor-nome', (e) => e.textContent)) === n, `nome da cor mostra ${n}`);
  }
  await p.click('#tamanhos [data-v="G"]');
  await p.click('#comprar');
  confere(!(await p.$eval('#aviso', (e) => e.hidden)), 'aviso "na sacola" aparece');
  confere((await p.$eval('.cart-count span', (e) => e.textContent)) === '1', 'contador da sacola vai para 1');
  await p.goto(url('carrinho.html'), { waitUntil: 'networkidle0' });
  confere((await p.$eval('.item-sacola .var', (e) => e.textContent)).includes('Azul Marinho · Tamanho: G'), 'sacola guarda cor e tamanho');
  confere((await p.$eval('.item-sacola img', (i) => i.getAttribute('src'))).endsWith('polo-95/azul-marinho.webp'), 'sacola mostra a foto da cor escolhida');
  await p.click('[data-a="mais"]');
  confere((await p.$eval('.linha-total.grande b', (e) => e.textContent)).includes('472,00'), 'mais 1 unidade: total R$ 472,00');
  await p.type('#cupom', 'fatto10'); await p.click('[data-a="cupom"]');
  confere((await p.$eval('.linha-total.grande b', (e) => e.textContent)).includes('424,80'), 'cupom FATTO10 tira 10%: R$ 424,80');
  // camisa 100%: a cor sem foto certa na loja nao troca a imagem
  await p.goto(url('produto.html') + '?p=camisa-100', { waitUntil: 'networkidle0' });
  await p.click('#cores [data-v="Bege"]'); const antes = await foto();
  await p.click('#cores [data-v="Azul Escuro"]');
  confere((await foto()) === antes, 'Azul Escuro (sem foto certa) mantem a foto anterior');
  // checkout ate o fim
  await p.goto(url('checkout.html'), { waitUntil: 'networkidle0' });
  await p.type('#email', 'teste@email.com'); await p.type('#nome', 'Cliente Teste');
  await p.click('[data-a="dados"]'); await p.click('[data-a="entrega"]'); await p.click('[data-a="finalizar"]');
  confere(!!(await p.$('.confirmado')), 'checkout chega na tela de pedido confirmado');
  // conta
  await p.goto(url('conta.html') + '?aba=criar', { waitUntil: 'networkidle0' });
  await p.type('#nome', 'Cliente Teste'); await p.type('#email', 'teste@email.com'); await p.type('#senha', '123456'); await p.type('#senha2', '123456');
  await p.click('[data-a="criar"]');
  confere(!!(await p.$('.painel-conta')), 'criar conta abre o painel Minha conta');
  confere(!erros.length, 'sem erro de JavaScript ' + erros.join(' | '));
  await p.evaluate(() => localStorage.clear());
  await b.close();
  console.log(falhas ? `${falhas} FALHA(S)` : 'TUDO OK');
  process.exit(falhas ? 1 : 0);
})().catch((e) => { console.error('ERRO', e.message); process.exit(1); });
