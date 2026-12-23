// Gera os banners da loja (JPG) a partir de HTML, com as fontes do catalogo.
// Os mesmos arquivos servem para o site em codigo e para subir no painel da Nuvemshop (tema Rio).
// Uso (Windows): node ferramentas/banners.cjs [nome1,nome2]
// Precisa do puppeteer-core: defina PUPPETEER_CORE com o caminho da pasta, ou instale no projeto.
const path = require('path'), fs = require('fs');
const { pathToFileURL } = require('url');
const puppeteer = require(process.env.PUPPETEER_CORE || 'puppeteer-core');
const CHROME = process.env.CHROME || 'C:\\Users\\luere\\.cache\\puppeteer\\chrome\\win64-154.0.8037.57\\chrome-win64\\chrome.exe';
const RAIZ = path.join(__dirname, '..');
const SAIDA = path.join(RAIZ, 'nuvemshop', 'banners');
fs.mkdirSync(SAIDA, { recursive: true });

const FONTES = 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Poppins:wght@400;500;600&display=swap';
const BASE = `
:root{--papel:#F2ECE2;--marfim:#FAF7F1;--tinta:#1E1915;--tinta-2:#5A5048;--cafe:#8F5F35;--cafe-esc:#2E2119;--ouro:#B08D5B}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Poppins,Arial,sans-serif;color:var(--tinta);-webkit-font-smoothing:antialiased}
.b{position:relative;overflow:hidden}
.rot{font-size:15px;font-weight:500;letter-spacing:.34em;text-transform:uppercase;color:var(--cafe)}
.serif{font-family:'Bodoni Moda',Georgia,serif;font-weight:400}
em{font-style:italic;color:var(--cafe)}
.lead{font-family:'EB Garamond',Georgia,serif;color:var(--tinta-2)}
.bt{display:inline-flex;align-items:center;gap:18px;height:72px;padding:0 44px;font-size:16px;font-weight:500;letter-spacing:.28em;text-transform:uppercase;background:var(--tinta);color:var(--marfim)}
.bt.cafe{background:var(--cafe)}
.bt.vazado{background:none;border:1.5px solid currentColor;color:inherit}
.seta{width:30px;height:1.5px;background:currentColor;position:relative;display:inline-block}
.seta::after{content:'';position:absolute;right:0;top:-4px;width:9px;height:9px;border-top:1.5px solid currentColor;border-right:1.5px solid currentColor;transform:rotate(45deg)}
.foto{position:absolute;overflow:hidden;background:#E9E2D6}
/* fotos de modelo tem a logo no canto de cima a direita: mostrar so os 69% da esquerda */
.foto img.sem-logo{position:absolute;left:0;width:145%;max-width:none}
.foto img.cobre{width:100%;height:100%;object-fit:cover}
`;
const F = (arq) => pathToFileURL(path.join(RAIZ, 'img', arq)).href;
const modelo = (cod, topo = 0) => `<img class="sem-logo" style="top:${topo}px" src="${F('fotos/' + cod + '-modelo.webp')}">`;

const ticket = (esc = 1) => `<div style="transform:scale(${esc}) rotate(-4deg);transform-origin:center;width:520px;background:#F5EEE2;color:var(--tinta);display:flex;box-shadow:0 40px 90px rgba(0,0,0,.45);position:relative">
  <div style="flex:1;padding:50px 46px;border-right:2px dashed rgba(30,25,21,.25)"><div class="rot" style="font-size:13px">Cupom de desconto</div>
  <div class="serif" style="font-size:132px;line-height:.9;margin-top:18px">10<sup style="font-size:.4em;vertical-align:.95em">%</sup></div>
  <div style="font-size:14px;letter-spacing:.3em;margin-top:14px">EM TODO O SITE</div></div>
  <div style="width:136px;display:flex;align-items:center;justify-content:center"><span class="serif" style="transform:rotate(90deg);font-size:36px;letter-spacing:.18em;white-space:nowrap">FATTO10</span></div>
  <i style="position:absolute;right:122px;top:-15px;width:30px;height:30px;border-radius:50%;background:#2D1F16"></i><i style="position:absolute;right:122px;bottom:-15px;width:30px;height:30px;border-radius:50%;background:#2D1F16"></i></div>`;

const cat = (n, nome, cod, topo) => ({
  w: 800, h: 1100,
  html: `<div class="b" style="width:800px;height:1100px">
    <div class="foto" style="inset:0">${modelo(cod, topo)}</div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,14,10,.15) 0%,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 55%,rgba(20,14,10,.68))"></div>
    <div class="serif" style="position:absolute;left:52px;top:46px;color:#fff;font-size:28px;letter-spacing:.2em">${n}</div>
    <div style="position:absolute;left:52px;right:52px;bottom:56px;color:#fff;display:flex;justify-content:space-between;align-items:flex-end">
      <div class="serif" style="font-size:96px;line-height:1">${nome}</div>
      <div style="font-size:17px;font-weight:500;letter-spacing:.3em;border-bottom:1.5px solid rgba(255,255,255,.8);padding-bottom:8px;margin-bottom:12px">COMPRAR</div></div></div>`,
});

const BANNERS = {
  // carrossel principal - computador
  'slide-colecao': { w: 1920, h: 860, html: `<div class="b" style="width:1920px;height:860px;background:var(--papel)">
    <div style="position:absolute;left:150px;top:0;bottom:0;width:820px;display:flex;flex-direction:column;justify-content:center">
      <div class="rot">Alfaiataria contemporânea</div>
      <h1 class="serif" style="font-size:124px;line-height:1;letter-spacing:-.015em;margin-top:34px">O corte certo<em style="display:block;padding-left:120px">muda tudo.</em></h1>
      <p class="lead" style="font-size:31px;line-height:1.42;max-width:640px;margin-top:40px">Polos, camisas, calças e costumes com caimento slim, elastano e acabamento de alfaiataria.</p>
      <div style="margin-top:54px"><span class="bt">Ver a coleção <i class="seta"></i></span></div></div>
    <div class="foto" style="left:1020px;top:0;width:900px;height:860px">${modelo('2601102', -30)}</div></div>` },
  // carrossel principal - celular
  'slide-colecao-cel': { w: 800, h: 1000, html: `<div class="b" style="width:800px;height:1000px;background:var(--papel)">
    <div class="foto" style="left:0;top:0;width:800px;height:560px">${modelo('2601102', -40)}</div>
    <div style="position:absolute;left:56px;right:56px;top:612px">
      <div class="rot" style="font-size:15px">Alfaiataria contemporânea</div>
      <h1 class="serif" style="font-size:84px;line-height:1;margin-top:22px">O corte certo<em style="display:block;padding-left:60px">muda tudo.</em></h1>
      <div style="margin-top:34px"><span class="bt" style="height:66px;font-size:15px">Ver a coleção <i class="seta"></i></span></div></div></div>` },
  'slide-cupom': { w: 1920, h: 860, html: `<div class="b" style="width:1920px;height:860px;background:var(--cafe-esc);color:#EADFCB">
    <div style="position:absolute;left:150px;top:0;bottom:0;width:860px;display:flex;flex-direction:column;justify-content:center">
      <div class="rot" style="color:var(--ouro)">Boas-vindas</div>
      <h1 class="serif" style="font-size:118px;line-height:1;margin-top:30px;color:#fff">Vista bem,<em style="display:block;color:#D9B98A;padding-left:110px">pague menos.</em></h1>
      <p class="lead" style="font-size:31px;line-height:1.42;color:#CDBFA8;max-width:640px;margin-top:38px">Use o cupom FATTO10 no carrinho e ganhe 10% em qualquer peça da coleção.</p>
      <div style="margin-top:52px;color:#fff"><span class="bt vazado">Escolher minha peça <i class="seta"></i></span></div></div>
    <div style="position:absolute;left:1020px;top:0;width:900px;height:860px;display:grid;place-items:center;background:radial-gradient(circle at 50% 45%,#4A3424,#241912 70%)">${ticket(1.05)}</div></div>` },
  'slide-cupom-cel': { w: 800, h: 1000, html: `<div class="b" style="width:800px;height:1000px;background:var(--cafe-esc);color:#EADFCB">
    <div style="position:absolute;left:0;top:0;width:800px;height:470px;display:grid;place-items:center;background:radial-gradient(circle at 50% 50%,#4A3424,#241912 72%)">${ticket(0.82)}</div>
    <div style="position:absolute;left:56px;right:56px;top:540px">
      <div class="rot" style="color:var(--ouro)">Boas-vindas</div>
      <h1 class="serif" style="font-size:84px;line-height:1;margin-top:22px;color:#fff">Vista bem,<em style="display:block;color:#D9B98A;padding-left:60px">pague menos.</em></h1>
      <div style="margin-top:36px;color:#fff"><span class="bt vazado" style="height:66px;font-size:15px">Escolher minha peça <i class="seta"></i></span></div></div></div>` },
  // banners de categoria (4)
  'categoria-polos': cat('01', 'Polos', '2601101', -10),
  'categoria-camisas': cat('02', 'Camisas', '2601201', -10),
  'categoria-calcas': cat('03', 'Calças', '2601401', -10),
  'categoria-costumes': cat('04', 'Costumes', '2601105', -10),
  // banner promocional (largura total)
  'promo-lookbook': { w: 1920, h: 1060, html: `<div class="b" style="width:1920px;height:1060px;background:var(--papel)">
    <div class="foto" style="left:0;top:0;width:1920px;height:820px"><img class="cobre" style="object-position:50% 50%" src="${F('fotos/seis-modelos.webp')}"></div>
    <div style="position:absolute;left:150px;right:150px;top:820px;bottom:0;display:grid;grid-template-columns:auto 1fr auto;gap:80px;align-items:center">
      <div><div class="rot">Lookbook 2026</div><h2 class="serif" style="font-size:62px;line-height:1.02;margin-top:16px;white-space:nowrap">Seis estilos. <em>Uma assinatura.</em></h2></div>
      <p class="lead" style="font-size:25px;line-height:1.4">Do social ao casual, a mesma alfaiataria em cada peça: elastano, caimento slim e acabamento cuidadoso.</p>
      <span class="bt vazado">Ver a coleção <i class="seta"></i></span></div></div>` },
  'promo-lookbook-cel': { w: 800, h: 1000, html: `<div class="b" style="width:800px;height:1000px;background:var(--papel)">
    <div class="foto" style="left:0;top:0;width:800px;height:600px"><img class="cobre" style="object-position:46% 70%" src="${F('fotos/seis-modelos.webp')}"></div>
    <div style="position:absolute;left:56px;right:56px;top:650px">
      <div class="rot">Lookbook 2026</div><h2 class="serif" style="font-size:74px;line-height:1.02;margin-top:16px">Seis estilos.<em style="display:block">Uma assinatura.</em></h2>
      <div style="margin-top:30px"><span class="bt vazado" style="height:64px;font-size:15px">Ver a coleção <i class="seta"></i></span></div></div></div>` },
  // banners de novidades (2 lado a lado)
  'novidade-atacado': { w: 960, h: 720, html: `<div class="b" style="width:960px;height:720px;background:var(--papel)">
    <div style="position:absolute;left:64px;top:0;bottom:0;width:470px;display:flex;flex-direction:column;justify-content:center">
      <div class="rot" style="font-size:13px">Para empresas</div>
      <h2 class="serif" style="font-size:64px;line-height:1.02;margin-top:18px">Atacado e <em>uniformes</em></h2>
      <div style="margin-top:28px;display:grid;gap:12px;font-size:17px">${['Grade em PACK', 'Bordado, silk e DTF', 'Orçamento pelo WhatsApp'].map((t) => `<div style="display:flex;gap:14px;align-items:center"><i style="width:22px;height:1.5px;background:var(--cafe)"></i>${t}</div>`).join('')}</div>
      <div style="margin-top:38px"><span class="bt cafe" style="height:62px;padding:0 32px;font-size:14px">Pedir orçamento</span></div></div>
    <div class="foto" style="left:560px;top:0;width:400px;height:720px"><img class="cobre" style="object-position:38% 50%" src="${F('fotos/lookbook-modelo-2.webp')}"></div></div>` },
  'novidade-look': { w: 960, h: 720, html: `<div class="b" style="width:960px;height:720px;background:var(--cafe-esc);color:#EADFCB">
    <div style="position:absolute;left:64px;top:0;bottom:0;width:400px;display:flex;flex-direction:column;justify-content:center">
      <div class="rot" style="font-size:13px;color:var(--ouro)">Look pronto</div>
      <h2 class="serif" style="font-size:64px;line-height:1.02;margin-top:18px;color:#fff">Polo + calça, <em style="color:#D9B98A">pronto para sair.</em></h2>
      <p class="lead" style="font-size:23px;color:#CDBFA8;margin-top:20px">A combinação mais pedida da loja.</p>
      <div style="margin-top:36px;color:#fff"><span class="bt vazado" style="height:62px;padding:0 32px;font-size:14px">Montar o look <i class="seta"></i></span></div></div>
    <div class="foto" style="left:500px;top:90px;width:200px;height:540px;background:#F1EEE9"><img class="cobre" style="object-position:50% 20%" src="${F('produtos/polo95-1.webp')}"></div>
    <div class="foto" style="left:716px;top:90px;width:200px;height:540px;background:#F1EEE9"><img class="cobre" style="object-position:50% 30%" src="${F('produtos/calcapoli-1.webp')}"></div></div>` },
};

(async () => {
  const quais = process.argv[2] ? process.argv[2].split(',') : Object.keys(BANNERS);
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--disable-gpu', '--allow-file-access-from-files'] });
  const p = await b.newPage();
  const tmp = path.join(__dirname, '_banner.html');
  for (const nome of quais) {
    const x = BANNERS[nome];
    fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>${BASE}</style></head><body>${x.html}</body></html>`);
    await p.setViewport({ width: x.w, height: x.h, deviceScaleFactor: 1 });
    await p.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle0', timeout: 90000 });
    await p.evaluate(() => document.fonts.ready);
    const arq = path.join(SAIDA, nome + '.jpg');
    await p.screenshot({ path: arq, type: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: x.w, height: x.h } });
    console.log(nome, x.w + 'x' + x.h, (fs.statSync(arq).size / 1024).toFixed(0) + ' KB');
  }
  fs.unlinkSync(tmp);
  await b.close();
})().catch((e) => { console.error('ERRO', e.message); process.exit(1); });
