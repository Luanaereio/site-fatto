// Fatto a Mano - partes comuns do site em codigo (cabecalho, rodape, vitrines, carrossel).
// A marcacao segue os nomes do tema Rio da Nuvemshop, para o css/fatto-rio.css valer nos dois.
const LOJA = 'https://fattoamano.com.br';
const ZAP = 'https://wa.me/5511920526328';

// Produtos ativos na loja em 23/12/2026: nome, preco, endereco, cores e tamanhos lidos da Nuvemshop.
// cores: [nome na loja, cor da bolinha, foto daquela cor em img/produtos/<id>/ (null = loja sem foto certa)]
// A primeira cor e a que abre a pagina e aparece no cartao; a segunda aparece ao passar o mouse.
const PRODUTOS = [
  { id: 'polo-95', nome: 'Polo 95% Algodão', preco: 236, cat: 'Polos', cod: '2601102', url: '/produtos/polo-95-algodao-fatto-a-mano-k0lq6/', tams: 'P M G GG EXG',
    cores: [['Marrom', '#8a5a3c', 'marrom.webp'], ['Azul Marinho', '#1f2a4d', 'azul-marinho.webp'], ['Cinza Mescla', '#b9b6b0', 'cinza-mescla.webp'], ['Branco', '#f5f5f5', 'branco.webp'], ['Preto', '#1a1a1a', 'preto.webp']],
    desc: 'Malha 95% algodão com toque macio e caimento slim. Vai bem com calça de alfaiataria no escritório e com chino no fim de semana.' },
  { id: 'camisa-100', nome: 'Camisa 100% Algodão', preco: 300, cat: 'Camisas', cod: '2601201', url: '/produtos/camisa-100-algodao-fatto-a-mano-1ci6q/', tams: '2 3 4 5 6', selo: 'Novo',
    // na loja, "Azul Escuro" esta ligada a mesma foto da Vinho: fica sem foto ate corrigirem o cadastro
    cores: [['Vinho', '#7a1420', 'vinho.webp'], ['Branco', '#f4f4f2', 'branco.webp'], ['Azul Marinho', '#1d2742', 'azul-marinho.webp'], ['Bege', '#d8c8ad', 'bege.webp'], ['Cinza Escuro', '#5d5853', 'cinza-escuro.webp'], ['Azul Escuro', '#1f3f7a', null]],
    desc: 'Tecido 100% algodão, colarinho firme e modelagem slim. A camisa que resolve da reunião ao jantar.' },
  { id: 'calca-ajuste', nome: 'Calça Algodão com Elastano Bolso Faca com Ajuste', preco: 436, cat: 'Calças', url: '/produtos/calca-algodao-com-elastano-bolso-faca-com-ajuste-fatto-a-mano-1wmow/', tams: '38 40 42 44 46 48 50',
    cores: [['Kaki', '#b8a17d', 'kaki.webp'], ['Preto', '#1a1a1a', 'preto.webp'], ['Azul Marinho', '#1d2742', 'azul-marinho.webp']],
    desc: 'Algodão com elastano, bolso faca e ajuste lateral na cintura. Conforto de verdade com cara de alfaiataria.' },
  { id: 'polo-poliamida', nome: 'Polo Poliamida com Elastano', preco: 236, cat: 'Polos', cod: '2601101', url: '/produtos/polo-poliamida-com-elastano-fatto-a-mano-15h89/', tams: 'P M G GG EXG',
    cores: [['Azul Marinho', '#1d2742', 'azul-marinho.webp'], ['Preto', '#1a1a1a', 'preto.webp']],
    desc: 'Poliamida com elastano: leve, fresca e sem amassar. Caimento slim que acompanha o corpo.' },
  { id: 'camisa-social', nome: 'Camisa Social Algodão com Elastano', preco: 300, cat: 'Camisas', cod: '2601200', url: '/produtos/camisa-social-algodao-com-elastano-fatto-a-mano-181ib/', tams: '2 3 4 5 6',
    cores: [['Azul Médio', '#a9c3e0', 'azul-medio.webp'], ['Branco', '#f4f4f2', 'branco.webp'], ['Preto', '#1a1a1a', 'preto.webp'], ['Azul Marinho', '#1d2742', 'azul-marinho.webp'], ['Cinza', '#9a9a9a', 'cinza.webp'], ['Bege', '#d6c7ab', 'bege.webp']],
    desc: 'Algodão com elastano para a camisa social que se move com você. Caimento slim e acabamento de alfaiataria.' },
  { id: 'calca-poliamida', nome: 'Calça Poliamida com Elastano Bolso Faca', preco: 436, cat: 'Calças', url: '/produtos/calca-poliamida-com-elastano-bolso-faca-fatto-a-mano-1kkmv/', tams: '38 40 42 44 46 48 50',
    cores: [['Cinza Escuro', '#4a4a4a', 'cinza-escuro.webp'], ['Preto', '#1a1a1a', 'preto.webp'], ['Areia', '#cdbb9b', 'areia.webp']],
    desc: 'Poliamida com elastano e bolso faca. Leve, não amassa e fica impecável o dia todo.' },
  { id: 'costume', nome: 'Costume PV com Elastano', preco: 1120, cat: 'Costumes', cod: '2601105', url: '/produtos/costume-pv-com-elastano-fatto-a-mano-oiict/', tams: '46 48 50 52 54 56 58',
    cores: [['Cinza', '#8b8b8b', 'cinza.webp'], ['Preto', '#1a1a1a', 'preto.webp'], ['Azul', '#22305a', 'azul.webp']],
    desc: 'Paletó e calça em PV com elastano. O costume completo para casamentos, reuniões e ocasiões especiais.' },
];
const fotoCor = (p, i) => { const c = p.cores[i] || p.cores[0]; return c[2] ? `img/produtos/${p.id}/${c[2]}` : null; };

// Sacola de demonstracao (fica so no navegador; na loja real quem cuida e a Nuvemshop)
const SACOLA = {
  ler() { try { return JSON.parse(localStorage.getItem('fm-sacola')) || []; } catch (e) { return []; } },
  gravar(itens) { try { localStorage.setItem('fm-sacola', JSON.stringify(itens)); } catch (e) { /* sem armazenamento: a demo segue sem guardar */ } SACOLA.contar(); },
  por(id, cor, tam, qtd = 1) { const it = SACOLA.ler(); const x = it.find((y) => y.id === id && y.cor === cor && y.tam === tam); if (x) x.qtd += qtd; else it.push({ id, cor, tam, qtd }); SACOLA.gravar(it); },
  contar() { const n = SACOLA.ler().reduce((s, x) => s + x.qtd, 0); document.querySelectorAll('.cart-count span').forEach((e) => { e.textContent = n; }); },
  itens() { return SACOLA.ler().map((x) => ({ ...x, p: PRODUTOS.find((p) => p.id === x.id) })).filter((x) => x.p); },
};

const brl = (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const IC = {
  busca: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  conta: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  sacola: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 13H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
  zap: '<svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 2.1.9 3 1 4 .8.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3z"/></svg>',
};

function cabecalho() {
  return `<div class="section-advertising"><b>10% OFF</b> em todo o site com o cupom <b>FATTO10</b></div>
<header class="head-main"><div class="container head-row">
  <button class="btn-menu" aria-label="Menu">${IC.menu.replace('<svg', '<svg style="width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.4"')}</button>
  <a class="head-logo" href="index.html"><img src="img/marca/lockup-escuro.png" alt="Fatto a Mano - Alfaiataria Contemporânea"></a>
  <div class="head-utilities">
    <form class="search-form" role="search" onsubmit="return false">${IC.busca}<input class="search-input" placeholder="O que você está buscando?" aria-label="Buscar"></form>
    <a href="conta.html" aria-label="Minha conta">${IC.conta}</a>
    <a class="cart-count" href="carrinho.html" aria-label="Sacola">${IC.sacola}<span>0</span></a>
  </div></div>
  <nav class="nav-desktop"><ul class="nav-desktop-list">
    ${[['Roupas', '/masculino/'], ['Polos', '/masculino/polos1/'], ['Camisas', '/masculino/camisas/'], ['Calças', '/masculino/calcas-1tf8d/'], ['Costumes', '/masculino/costumes-13ykz/'], ['Acessórios', '/acessorios/'], ['Atacado / Uniformes', '/atacado/']]
      .map(([t, u]) => `<li class="nav-item"><a class="nav-list-link" href="${LOJA}${u}">${t}</a></li>`).join('')}
  </ul></nav></header>`;
}

function rodape() {
  return `<footer class="js-footer"><div class="container">
  <div class="footer-row">
    <div><h4>Assine nossa newsletter</h4>
      <form class="newsletter-form footer-newsletter" onsubmit="return false"><input placeholder="Seu e-mail" aria-label="E-mail"><button class="newsletter-btn">Assinar</button></form>
      <p class="footer-text">Alfaiataria contemporânea para o homem que se veste com intenção, do escritório ao fim de semana.</p></div>
    <div><h4>Departamentos</h4><ul>${['Polos', 'Camisas', 'Calças', 'Costumes', 'Acessórios', 'Atacado / Uniformes', 'Trocas e devoluções'].map((t) => `<li class="footer-menu-item"><a class="footer-menu-link" href="#">${t}</a></li>`).join('')}</ul></div>
    <div><h4>Entre em contato</h4><ul>
      <li class="footer-menu-item"><a class="footer-menu-link" href="${ZAP}">WhatsApp (11) 92052-6328</a></li>
      <li class="footer-menu-item"><a class="footer-menu-link" href="mailto:fattoamanovendas@gmail.com">fattoamanovendas@gmail.com</a></li>
      <li class="footer-menu-item">Loja física: Cantareira Norte Shopping</li></ul></div>
  </div>
  <div class="footer-legal"><span>Copyright Fatto a Mano · CNPJ 32.163.067/0001-33 · 2026. Todos os direitos reservados.</span><span>Instagram · Facebook</span></div>
</div></footer>
<a class="btn-whatsapp" href="${ZAP}" aria-label="WhatsApp">${IC.zap}</a>`;
}

function cartao(p) {
  return `<div class="item-product js-item-product">
  <a class="item-link" href="produto.html?p=${p.id}"><div class="item-image">
    <img class="item-image-featured" src="${fotoCor(p, 0)}" alt="${p.nome}" loading="lazy">
    ${fotoCor(p, 1) ? `<img class="item-image-secondary" src="${fotoCor(p, 1)}" alt="" loading="lazy">` : ''}
    ${p.selo ? `<span class="label label-accent" style="position:absolute;left:12px;top:12px;padding:6px 10px">${p.selo}</span>` : ''}
  </div></a>
  <div class="item-description">
    <a href="produto.html?p=${p.id}"><div class="item-name js-item-name">${p.nome}</div></a>
    <div class="item-price-container"><span class="item-price js-price-display">${brl(p.preco)}</span></div>
    <div class="item-installments">em até 18x no cartão</div>
    <div class="item-colors">${p.cores.slice(0, 4).map(([n, c]) => `<span class="item-colors-bullet" title="${n}" style="background:${c}"></span>`).join('')}${p.cores.length > 4 ? `<span class="item-colors-bullet-more">+${p.cores.length - 4}</span>` : ''}</div>
  </div></div>`;
}

function carrossel(el) {
  const trilho = el.querySelector('.swiper-wrapper');
  const n = trilho.children.length;
  const pontos = el.querySelector('.swiper-pagination');
  let i = 0, t;
  pontos.innerHTML = Array.from({ length: n }, (_, k) => `<button class="swiper-pagination-bullet" aria-label="Slide ${k + 1}"></button>`).join('');
  const vai = (k) => {
    i = (k + n) % n;
    trilho.style.transform = `translateX(-${i * 100}%)`;
    [...pontos.children].forEach((b, k2) => b.classList.toggle('swiper-pagination-bullet-active', k2 === i));
    clearTimeout(t); t = setTimeout(() => vai(i + 1), 6000);
  };
  [...pontos.children].forEach((b, k) => b.addEventListener('click', () => vai(k)));
  el.querySelector('.swiper-button-prev').addEventListener('click', () => vai(i - 1));
  el.querySelector('.swiper-button-next').addEventListener('click', () => vai(i + 1));
  let x0 = null;
  el.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', (e) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) vai(i + (d < 0 ? 1 : -1)); x0 = null; });
  vai(0);
}

// paginas com a classe "sem-moldura" (o checkout) montam o proprio cabecalho enxuto, sem menu e sem rodape
if (!document.body.classList.contains('sem-moldura')) document.body.insertAdjacentHTML('afterbegin', cabecalho());
if (!document.body.classList.contains('sem-moldura')) document.body.insertAdjacentHTML('beforeend', rodape());
// ?demo=1 enche a sacola vazia com duas pecas (para mostrar sacola e checkout sem precisar clicar)
if (new URLSearchParams(location.search).get('demo') && !SACOLA.ler().length) SACOLA.gravar([{ id: 'polo-95', cor: 'Marrom', tam: 'M', qtd: 1 }, { id: 'calca-ajuste', cor: 'Kaki', tam: '42', qtd: 1 }]);
SACOLA.contar();
