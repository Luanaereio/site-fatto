# site-fatto

Novo visual da loja **Fatto a Mano** (fattoamano.com.br), feito em código no formato do tema **Rio** da Nuvemshop. A ideia é que tudo aqui possa ser reproduzido no painel da loja.

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | página inicial, com as seções na mesma ordem do tema Rio |
| `produto.html?p=<id>` | página de produto (ids em `js/loja.js`: `polo-95`, `camisa-100`, `calca-ajuste`, `polo-poliamida`, `camisa-social`, `calca-poliamida`, `costume`) |
| `carrinho.html` | sacola: quantidade, remover, cupom FATTO10, CEP de exemplo |
| `checkout.html` | finalizar compra em 3 etapas (dados, entrega, pagamento) e pedido confirmado. **Só o visual**: não cobra |
| `conta.html` | entrar, criar conta e "Minha conta". **Só o visual**: os dados ficam no navegador |
| `img/produtos/<id>/<cor>.webp` | foto de cada cor de cada produto, baixada da loja; a página de produto troca a foto ao clicar na cor |
| `ferramentas/testar-cliques.cjs` | testa no navegador: troca de foto por cor, sacola, cupom, checkout e criar conta |
| `css/paginas.css` | estilo da sacola, checkout e conta |
| `css/fatto-rio.css` | **a identidade visual**: o mesmo arquivo vale para o site e para colar no CSS do tema Rio |
| `css/rio-base.css` | esqueleto que imita o tema Rio; só para o site em código, **não** vai para a Nuvemshop |
| `js/loja.js` | cabeçalho, rodapé, carrossel e os produtos (nome, preço e link reais da loja) |
| `nuvemshop/banners/` | banners prontos para subir no painel, nos tamanhos certos |
| `nuvemshop/GUIA.md` | passo a passo para aplicar na Nuvemshop |
| `ferramentas/banners.cjs` | gera os banners a partir de HTML (fontes do catálogo) |
| `ferramentas/fotografar.cjs` | fotografa as páginas no computador e no celular e confere a rolagem lateral |
| `img/` | fotos dos produtos, fotos de campanha e logo |

## Regerar banners e fotos (Windows)

```powershell
$env:PUPPETEER_CORE = "<pasta do puppeteer-core>"
node ferramentas/banners.cjs                  # todos, ou: node ferramentas/banners.cjs slide-cupom,promo-lookbook
node ferramentas/fotografar.cjs "index,produto?p=polo-95"
```

As fotos de modelo (`img/fotos/2601*-modelo.webp`) têm a logo gravada no canto de cima à direita. Os banners mostram só os 69% da esquerda dessas fotos (classe `sem-logo`).
