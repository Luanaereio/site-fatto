# Como aplicar o novo visual na Nuvemshop (tema Rio)

A loja usa o tema **Rio** (conferido em 23/12/2026). Este guia leva o visual do site em código para o painel, na mesma ordem das seções. Siga um passo por vez e confira a loja depois de cada um.

Quase tudo se faz em: **Loja online > Layout > Editar layout**.

Antes de começar, tire prints da tela de cada seção do layout atual. Assim dá para voltar atrás se precisar.

---

## 1. Cores

Em **Editar layout > Cores**. Os nomes dos campos podem variar um pouco. Use a cor da direita no campo equivalente.

| Campo do painel | Cor | Nome |
|---|---|---|
| Fundo da loja | `#FAF7F1` | marfim |
| Textos | `#1E1915` | tinta |
| Cor principal / botões | `#1E1915` | tinta |
| Destaques / links | `#8F5F35` | café |
| Fundo do cabeçalho | `#FAF7F1` | marfim |
| Textos do cabeçalho | `#1E1915` | tinta |
| Barra de anúncio: fundo | `#2E2119` | café escuro |
| Barra de anúncio: texto | `#EADFCB` | areia |
| Fundo do rodapé | `#2E2119` | café escuro |
| Textos do rodapé | `#D9CDB9` | areia clara |

## 2. Tipografia

Em **Editar layout > Tipografia**:

- **Títulos:** **EB Garamond**. Se não estiver na lista, use a serifada clássica mais parecida, como Lora ou Cormorant.
- **Textos:** **Poppins**. Se não estiver na lista, use **Montserrat**.

Se o passo 7 (CSS) funcionar, a EB Garamond e a Poppins entram automaticamente, e esta escolha vira só a reserva.

## 3. Cabeçalho

- **Logo:** suba `img/marca/lockup-escuro.png`, com o símbolo, o nome e "Alfaiataria Contemporânea".
- **Barra de anúncio:** ligue e escreva `10% OFF em todo o site com o cupom FATTO10`.
- **Menu**, em **Loja online > Menus**, nesta ordem: Roupas, Polos, Camisas, Calças, Costumes, Acessórios, Atacado / Uniformes.

## 4. Página inicial

Em **Editar layout > Página inicial**. Coloque as seções nesta ordem e use os arquivos da pasta `nuvemshop/banners/`.

**Importante:** o texto já vai gravado na imagem. Nos campos de **título, descrição e botão** de cada banner, **deixe vazio**. Preencha só o **link**.

| Ordem | Seção do Rio | Imagem (computador) | Imagem (celular) | Link |
|---|---|---|---|---|
| 1 | Carrossel de imagens, slide 1 | `slide-colecao.jpg` | `slide-colecao-cel.jpg` | `/masculino/` |
| 1 | Carrossel de imagens, slide 2 | `slide-cupom.jpg` | `slide-cupom-cel.jpg` | `/masculino/` |
| 2 | Banners informativos (frete, pagamento, segurança), se o tema mostrar | textos abaixo | | |
| 3 | Banners de categorias, 4 imagens | `categoria-polos.jpg`, `categoria-camisas.jpg`, `categoria-calcas.jpg`, `categoria-costumes.jpg` | as mesmas | `/masculino/polos1/`, `/masculino/camisas/`, `/masculino/calcas-1tf8d/`, `/masculino/costumes-13ykz/` |
| 4 | Produtos em destaque | título: `Peças que resolvem o guarda-roupa` | | |
| 5 | Banner promocional | `promo-lookbook.jpg` | `promo-lookbook-cel.jpg`, se o campo existir | `/masculino/` |
| 6 | Lançamentos | título: `Do escritório ao fim de semana` | | |
| 7 | Banners de novidades, 2 imagens | `novidade-look.jpg`, `novidade-atacado.jpg` | as mesmas | `/masculino/`, `/atacado/` |
| 8 | Newsletter | título: `Receba as novidades primeiro`; texto: `Lançamentos, reposições e condições exclusivas, sem excesso de e-mails.` | | |

**Como fica o carrossel:**
- Saem os slides antigos ("Casual & Urbano").
- Nos banners de novidades, as imagens "Linha Premium" e "Fatto Tech" são substituídas pelas duas novas.

**Banners informativos**, se a seção existir:
- `Entrega em até 2 dias úteis`: São Paulo Capital.
- `Até 18x no cartão`: Pix, boleto e cartão.
- `Compra 100% segura`: pagamento pelo Mercado Pago.
- `Atendimento no WhatsApp`: tire dúvidas de tamanho.

**Para a vitrine aparecer:**
1. Em **Produtos**, abra cada peça e marque **Destaque**: Polo 95% Algodão, Camisa 100% Algodão, Calça Algodão com Ajuste e Costume PV.
2. Marque **Lançamento** em: Polo Poliamida, Camisa Social e Calça Poliamida.

## 5. Listas de produtos e página de produto

Em **Editar layout > Listado de produtos** e **Detalhe do produto**, ligue estas opções, se existirem:

- mostrar as **cores** disponíveis no cartão do produto;
- mostrar a **segunda foto** ao passar o mouse;
- mostrar as **variações como botões**, e não como lista suspensa;
- mostrar a **calculadora de frete** na página do produto;
- botão do **WhatsApp** com o número `5511920526328`.

**Foto que troca com a cor:** isso é nativo da Nuvemshop. Funciona quando cada foto está ligada à sua cor no cadastro:
1. Em **Produtos**, abra a peça e vá em **Variações**.
2. Em cada cor, escolha a foto daquela cor.

Em 23/12/2026, a **Camisa 100% Algodão** estava com a cor **Azul Escuro** ligada à mesma foto da **Vinho**. É preciso subir a foto certa da Azul Escuro e ligá-la.

## 5b. Sacola, checkout e conta

As telas `carrinho.html`, `checkout.html` e `conta.html` mostram **como devem ficar** a sacola, a finalização da compra e o entrar/criar conta. Elas não cobram e não criam pedido.

Na Nuvemshop:
- a **sacola** e a **conta** seguem o tema Rio, com o CSS do passo 7;
- o **checkout** é o da própria plataforma e aceita basicamente a **logo** e as **cores**, nas opções de checkout do painel. As telas servem de referência para esses ajustes e para quem for desenvolver.

## 6. Rodapé

- **Menu do rodapé:** Polos, Camisas, Calças, Costumes, Acessórios, Atacado / Uniformes, Trocas e devoluções.
- **Contato:**
  - WhatsApp (11) 92052-6328;
  - fattoamanovendas@gmail.com;
  - Loja física: Cantareira Norte Shopping.
- **Redes:** Instagram e Facebook.

## 7. CSS (o acabamento fino)

Em **Editar layout**, procure **Edição avançada** ou **Editar CSS**. Nem todo plano mostra essa opção.

- **Se aparecer:**
  1. Abra `css/fatto-rio.css`.
  2. Copie **todo** o conteúdo e cole no campo de CSS.
  3. Salve.
  4. Ele aplica as fontes do catálogo, os títulos com o rótulo em café, os cartões de produto, os botões quadrados e o rodapé café.
- **Se não aparecer:** os passos 1 a 6 já deixam a loja bem parecida. O CSS é o acabamento.

## 8. Conferir

Abra a loja **no celular** e no computador e compare com as fotos em `Downloads\Fatto - site em codigo`. Se algo sair diferente, mande o print.

---

### Pendências da Fatto

- **Guia de medidas:** a tabela da página de produto está sem números. É preciso pegar as medidas reais da modelagem (tórax, comprimento e ombro; nas calças, cintura, quadril e comprimento).
- **"Até 18x no cartão":** confirme no Mercado Pago quantas parcelas a loja realmente oferece. Se for outro número, troque nos banners informativos.
- **Pixel da Meta:** a loja ainda não tem pixel instalado. Ele é instalado pelo app "Facebook e Instagram" da Nuvemshop.
