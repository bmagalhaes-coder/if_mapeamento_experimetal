
Site estático (HTML/CSS/JS puro) que mostra o mapa do campus em duas plantas, o **Térreo** (`index.html`) e o **1º Andar**
(`primeiro_andar.html`), com busca de salas, destaque de sala no mapa,
modo escuro, suporte a leitor de tela feito para pessoas com deficiência visual e uma
**área administrativa** (botão ⋮ no canto superior esquerdo) para editar salas, corredores e paredes
sem mexer no código — veja a seção 8.

---

## 1. Como o mapa é montado

`index.html` e `primeiro_andar.html` se linkam um ao outro pelo botão
"1º andar / Térreo", no canto inferior direito do mapa. Há também uma
terceira página, `pesquisa.html`, que mostra só a busca de salas, sem
mapa nenhum.

Cada mapa é montado em **camadas**, uma em cima da outra, dentro de uma
`<div class="mapa-wrapper">`:

1. **Fundo do mapa** — só a área em branco, com o tamanho e a proporção
   corretos.
2. **Quadradinhos** (`.camada-salas`) — quadrados que marcam onde fica
   cada sala e corredor. São usados para o clique e para o destaque
   (pintar de roxo) quando você busca uma sala.
3. **Paredes** (`.camada-paredes`) — traços pretos finos por cima dos
   quadradinhos, que dão o contorno visual do mapa.
4. **Botões verdes** (`.ponto-mapa`) — os botões clicáveis. Ao clicar,
   chamam `mostrarInfoSala()`, que abre o modal com os detalhes da sala.

O **1º Andar** é simples: os botões verdes já aparecem visíveis, com o
nome da sala escrito, e clicar neles abre o modal de detalhes na hora.

O **Térreo** tem um passo a mais. Lá, os botões verdes (mesma classe
`.ponto-mapa`, mais a classe `.ponto-mapa-terreo`) ficam **invisíveis**
e cobrem partes específicas do mapa (biblioteca, hall, blocos A/B etc.), em
vez de uma sala só. Clicar num desses não abre o modal direto, abre um **pop-up de recorte** que é o "zoom" daquele bloco, é dentro desse pop-up que aparecem os botões verdes visíveis (classe `.botao-popup`), um para cada sala dessa parte do mapa,
e são esses que abrem o modal.

Por isso, em várias pastas do projeto, você vai ver dois tipos de arquivo do térreo: um "normal" (ex. `quadradinhos_terreo.js`) para o mapa principal e um "_recortes_terreo" (ex.
`quadradinhos_recortes_terreo.js`) para o mapa ampliado dentro do pop-up.

---

## 2. O que cada arquivo CSS estiliza

| Arquivo | Para que serve | Usado em |
|---|---|---|
| `elementos_comuns_mapas.css` | Reset geral (tira margem/espaçamento padrão do navegador), estilo do botão verde do mapa (`.ponto-mapa`), dos botões "1º andar/Térreo" e da barra fixa "Pesquisar sala" no rodapé. Qualquer ajuste aqui vale para as duas páginas de mapa de uma vez. Modo escuro não entra aqui de propósito. | `index.html`, `primeiro_andar.html` |
| `tamanho_mapa_terreo.css` | Tamanho, proporção e centralização do mapa do **Térreo** na tela, incluindo o limite de zoom (78vh) em telas maiores. | `index.html` |
| `tamanho_mapa_primeiro_andar.css` | Tamanho, proporção e centralização do mapa do **1º Andar**, incluindo o giro do mapa (-90°) em telas a partir de 780px de largura. | `primeiro_andar.html` |
| `quadradinhos.css` | Aparência dos "quadradinhos" — cor de sala, cor de corredor e o desenho da escada. As **posições** de cada quadradinho ficam nos `.js`; aqui é só a aparência visual, compartilhada pelas duas plantas. | `index.html`, `primeiro_andar.html` |
| `paredes_mapas.css` | Estilo dos traços pretos finos ("paredes") desenhados por cima do mapa: cor, espessura e se a linha é horizontal ou vertical. | `index.html`, `primeiro_andar.html` |
| `botoes_verdes_recortes_terreo.css` | Estilo dos botões verdes invisíveis **do Térreo** e de tudo que aparece no pop-up de recorte que abre ao clicar neles: o fundo escurecido, a caixa da foto ampliada e o botão "×" de fechar. | `index.html` |
| `botoes_verdes_primeiro_andar.css` | Estilo dos botões verdes visíveis **do 1º Andar**, incluindo o giro do texto do botão quando o mapa gira em telas grandes. Define `.mapa-wrapper` de um jeito um pouco diferente do arquivo do térreo (ver seção 3.1). | `primeiro_andar.html` |
| `destaque_quadradinho_sala.css` | Cor do quadradinho quando uma sala está "destacada" (roxo) depois de uma busca, e o estilo do botão "Voltar ao normal" que aparece junto. | `index.html`, `primeiro_andar.html`, `pesquisa.html` |
| `logo_da_primeira_tela_do_site.css` | Tela de abertura (logo) em tela cheia que cobre o mapa por alguns segundos ao entrar no site, e trava a rolagem da página enquanto ela está visível. | `index.html` |
| `pesquisa.css` | Estilo da barra de busca, da lista de resultados e do modal (janela) que mostra local, horário, descrição e equipamentos de uma sala. Também estiliza a página `pesquisa.html` inteira. | `index.html`, `primeiro_andar.html`, `pesquisa.html` |
| `modo_escuro.css` | **Única** fonte de estilo do modo escuro: o botão de liga/desliga (com ícone de sol/lua) e o tema escuro inteiro, que é uma paleta própria definida em variáveis (`--e-fundo`, `--e-mapa-sala` etc., ver seção 9). Não deve ter nada de modo escuro em outro CSS (a única exceção é a área administrativa, que injeta o próprio CSS — seção 8). | Todas as páginas |

---

## 3. O que cada arquivo JS faz

| Arquivo | Para que serve |
|---|---|
| `pesquisa.js` | Guarda a lista de todas as salas (array `salas`) e os detalhes de cada uma (objeto `dadosSalas`: local, horário, descrição, equipamentos). Também tem toda a lógica da barra de busca, normaliza o texto digitado, monta a lista de resultados e abre o modal de detalhes. **É o "banco de dados" de texto das salas.** Também aplica, ao carregar, o que a área administrativa salvou no navegador: renomeações (`ifmRenomeios`, `ifmAplicarRenomeios`), salas novas na lista de busca e posições de salas (`ifmAplicarPosicoes`, seção 8). |
| `quadradinhos_terreo.js` | Posição, tamanho e tipo (`cor: "clara"` = sala, `"escura"` = corredor) de cada quadradinho do mapa do **Térreo**. Um quadradinho pode ter `semBorda: ["cima", "direita", "baixo", "esquerda"]` para esconder lados da borda (é assim que se faz sala que não é retangular). Também desenha os corredores criados na área administrativa. |
| `quadradinhos_primeiro_andar.js` | Mesma coisa, para o mapa do **1º Andar** (inclusive `cor: "escada"`). |
| `quadradinhos_recortes_terreo.js` | Posição, tamanho e tipo dos quadradinhos dentro dos pop-ups de recorte do térreo (biblioteca, quadra, cantina etc). |
| `botoes_verdes_recortes_terreo.js` | Cria os botões invisíveis em cima dos blocos do **Térreo** e controla a abertura/fechamento do pop-up de recorte: calcula o tamanho da foto ampliada, cria os botões verdes visíveis das salas dentro do pop-up e o botão "×" de fechar. |
| `botoes_verdes_primeiro_andar.js` | Posição e texto dos botões verdes visíveis em cima do mapa do **1º Andar**, incluindo girar o texto de volta quando o mapa gira em telas grandes. |
| `paredes_terreo.js` | Posição de cada traço de "parede" (horizontal ou vertical) desenhado no mapa do **Térreo**, mais as paredes criadas na área administrativa (mesma classe `.parede-mapa`, então ficam com a mesma espessura). |
| `paredes_primeiro_andar.js` | Mesma coisa, para o mapa do **1º Andar**. |
| `paredes_recortes_terreo.js` | Posição dos traços de "parede" dentro dos pop-ups de recorte do térreo. |
| `destaque_quadradinho_sala.js` | Lógica de "destacar sala": quando você busca uma sala e clica nela, esse script pinta o(s) quadradinho(s) dela de roxo — inclusive quando a sala é feita de vários quadradinhos, como a Biblioteca e suas salas "filhas" — guarda isso no `localStorage` (pra sobreviver a troca de página, ex. ir do 1º andar pro térreo), e também cuida do botão "voltar" e do anúncio pro leitor de tela. |
| `modo_escuro.js` | **Arquivo único** que controla o modo escuro: cria o botão, aplica/tira a classe `modo-escuro` do `<body>` e lembra a preferência no `localStorage` para a próxima visita. Não define cores — elas ficam em `css/modo_escuro.css`. |
| `area_administrativa.js` | Editor de salas, corredores e paredes (seção 8). Autossuficiente: injeta o próprio CSS e HTML. |
| `temporizador_logo_da_primeira_tela_do_site.js` | Controla quanto tempo a tela de logo de abertura fica visível antes de sumir (só na `index.html`), com um cuidado extra para não começar a contagem cedo demais quando o navegador pré-carrega a página em segundo plano (ex. resultado de busca do Google). |
| `acessibilidade_sr_only.js` | **Arquivo único** para tudo que é lido por leitor de tela: dá rótulo aos botões invisíveis do mapa, marca pop-ups e modais como "diálogo" (levando o foco pra dentro deles ao abrir e fechando com Esc), e continua funcionando mesmo para conteúdo criado depois da página carregar, porque observa a página o tempo todo (`MutationObserver`). Basta incluir esse script numa página nova — ele mesmo injeta o CSS que precisa. |

### 3.1 Segunda chance dos scripts e proteção contra duplicação

Às vezes um `<script src="...">` falha ao baixar devido a conexão ruim,
bloqueador de conteúdo, etc. Se isso acontecer com um dos scripts que
desenham o mapa (quadradinhos, paredes, botões verdes ou, no térreo, os
pop-ups de recorte), aquela parte do mapa simplesmente não aparece.

Para evitar isso, `index.html` e `primeiro_andar.html` têm, cada um, uma
cópia idêntica de um bloco `<script>` com a função
`tentarNovamenteSeFalhou(nomeFuncaoEsperada, src, aoRecarregarComSucesso)`.
Depois que a página termina de carregar (`window.load`), ela espera 1,5s
e confere se o script já criou a função que deveria criar (ex.
`desenharSalasTerreo`, criada por `quadradinhos_terreo.js`). Se a função
não existe, ela baixa o arquivo de novo (com `?retry=1` na URL, só pra
não pegar do cache) e chama a função na mão quando o download der certo.

**Se for adicionar um script novo e essencial pro mapa**, siga o mesmo
padrão: adicione o `<script src="...">` e, logo depois, chame
`tentarNovamenteSeFalhou('nomeDaFuncaoQueEleDeveCriar', 'caminho/do/arquivo.js', callback)`.

**Quem tem segunda chance e quem não tem**

O **1º Andar** tem essa segunda chance pra 3 scripts:
- `botoes_verdes_primeiro_andar.js` → função `renderBotoes`;
- `quadradinhos_primeiro_andar.js` → função `desenharSalasPrimeiroAndar`;
- `paredes_primeiro_andar.js` → função `desenharParedesPrimeiroAndar`.

O **Térreo** tem exatamente a mesma proteção para os equivalentes dele e mais duas, por causa do pop-up de recorte (zoom). Ao todo são 5 scripts com segunda chance:
- `quadradinhos_terreo.js` → função `desenharSalasTerreo`;
- `paredes_terreo.js` → função `desenharParedesTerreo`;
- `botoes_verdes_recortes_terreo.js` → função `inicializarBotoesRecortesTerreo`;
- `quadradinhos_recortes_terreo.js` → função `ligarQuadradinhosPopupsTerreo`
  (liga o clique de cada botão invisível do térreo ao desenho dos
  quadradinhos de dentro do pop-up correspondente);
- `paredes_recortes_terreo.js` → função `ligarParedesPopupsTerreo`
  (mesma ideia, para as paredes de dentro do pop-up).

O retry de `botoes_verdes_recortes_terreo.js` tem um detalhe a mais que
os outros: sem os botões invisíveis sobre os blocos do mapa, os
pop-ups não têm em que clicar, então `quadradinhos_recortes_terreo.js` e
`paredes_recortes_terreo.js` podem já ter rodado antes desse retry,
sem encontrar nenhum botão `.ponto-mapa-terreo` para ligar o clique
(porque esses botões só acabaram de ser criados agora, pelo retry). Por
isso, o callback desse retry específico chama `ligarQuadradinhosPopupsTerreo()`
e `ligarParedesPopupsTerreo()` de novo, se elas existirem, além de
`inicializarBotoesRecortesTerreo()`.

### 3.2 `obterOuCriarMapaWrapperTerreo()` duplicada de propósito

`quadradinhos_terreo.js` e `paredes_terreo.js` têm, cada um, sua própria
cópia idêntica da função `obterOuCriarMapaWrapperTerreo()` (que reaproveita
`.mapa-wrapper` se ele já existir, ou cria na hora). A mesma lógica também
aparece, inline, em `botoes_verdes_recortes_terreo.js`, que normalmente é
quem cria esse elemento primeiro.

**Isso é proposital, não esquecimento.** Se `botoes_verdes_recortes_terreo.js`
falhar ao carregar, os outros dois scripts ainda conseguem criar o wrapper
sozinhos e continuam desenhando sua parte do mapa. Se essa função virar um
arquivo `.js` único e compartilhado, os três passam a depender do
carregamento desse arquivo — e se ele falhar, os três quebram juntos, que é
exatamente o problema que essa duplicação evita.

**Se for mexer nessa função**, edite as duas (ou três) cópias juntas e
mantenha o texto idêntico. Não junte numa função só sem antes garantir
alguma forma de fallback equivalente.

### 3.3 Normalização de nome de sala duplicada de propósito

`js/pesquisa.js` (função `normalizar`) e `js/destaque_quadradinho_sala.js`
(função `normalizarNome`) têm cada um sua própria cópia da mesma lógica de
normalização (minúsculas, sem acento, `/` e quebra de linha viram espaço).
Existe assim porque são scripts carregados em momentos diferentes, e cada
um precisa funcionar de forma independente ao comparar nomes de sala.

**Não confundir com `normalizarTexto()`**, em `acessibilidade_sr_only.js` —
apesar do nome parecido, essa função faz outra coisa: só troca quebra de
linha por espaço, sem mexer em acento/maiúsculas, porque serve pra montar o
texto lido pelo leitor de tela (que precisa manter acento e capitalização).
Não é uma terceira cópia da mesma normalização.

**Quebra de linha no nome do botão.** Dá para escrever o nome de uma sala com
quebra de linha (`"Sala de Vivência\ndos Servidores"`) para o texto caber no
botão verde. Fora do botão (lista de busca, título do pop-up, leitor de tela)
o nome precisa voltar a ser uma linha só, e a regra é: a quebra vira **espaço**,
exceto logo depois de `/` ou `-` colados na palavra anterior, onde simplesmente
some (`"AEE/\nNAPNE"` → `AEE/NAPNE`, e não `AEE/ NAPNE`). Essa regra existe em
três cópias, que devem ser mantidas iguais: `ifmNomeEmUmaLinha()` em
`pesquisa.js`, `limpa()` em `area_administrativa.js` e `normalizarTexto()` em
`acessibilidade_sr_only.js`. (A comparação de nomes acima não é afetada, porque
já trata `/` e quebra de linha como espaço.)

**Se mudar como um nome de sala é comparado** (ex.: passar a ignorar
números, tratar hífen como espaço, etc.), atualize `normalizar()` e
`normalizarNome()` juntas, mantendo o comportamento idêntico.

---

## 4. Cuidados ao renomear salas

A área administrativa permite renomear salas sem editar manualmente todos os arquivos do mapa. Ao salvar, os dados do override são sincronizados pelo Supabase e o site mantém um identificador interno estável (`_id`) para reconhecer que a sala continua sendo a mesma, mesmo quando a chave/nome muda.

**Uma renomeação não é uma exclusão.** O histórico deve registrar o nome anterior → nome novo e não deve oferecer “Recuperar sala” para essa operação. A exclusão real remove a sala do conjunto de overrides e gera um snapshot recuperável, disponível enquanto o evento estiver entre as 100 atualizações mais recentes.

Para alterar os dados-base do projeto (os arquivos originais que definem as salas antes de qualquer override), ainda é necessário editar todos os pontos correspondentes:
1. `js/pesquisa.js`: array `salas` e objeto `dadosSalas`.
2. Arquivo de quadradinhos: `js/quadradinhos_primeiro_andar.js` para o 1º andar; `js/quadradinhos_terreo.js` e `js/quadradinhos_recortes_terreo.js` para salas do térreo.
3. Arquivo de botões verdes: `js/botoes_verdes_primeiro_andar.js` ou `js/botoes_verdes_recortes_terreo.js`.

Use o mesmo nome em todos os pontos. O leitor de tela obtém os nomes dos botões verdes; por isso, ao alterar o nome-base no código, confira também o rótulo que será lido. Para mudanças administrativas normais, prefira o editor: ele mantém a sincronização e registra a alteração no histórico.

---

## 5. Fluxo típico de manutenção

**Editar nome, local, descrição, equipamentos ou horários de uma sala**
→ área administrativa → **Editar sala existente**. O Supabase sincroniza a alteração entre os dispositivos autorizados.

**Adicionar uma sala que ainda não existe**
→ área administrativa → **Criar uma nova sala**. Informe os dados e posicione os quadradinhos/botões no mapa; depois recarregue a página para redesenhar os elementos.

**Criar uma janela independente no mapa**
→ área administrativa → **Criar pop-up**. Escolha o térreo ou o 1º andar e use a miniatura real do mapa para posicionar e dimensionar a área clicável invisível (X, Y, largura e altura). Em uma seção separada, defina largura e altura da janela que será aberta.

**Editar uma janela existente**
→ área administrativa → **Editar pop-up**. Escolha um pop-up na lista e edite o botão invisível e as dimensões da janela. A miniatura interna mostra as salas, botões, corredores e paredes daquele pop-up. A escala horizontal/vertical altera os elementos internos em conjunto, com ancoragem central ou em um dos quatro cantos.

**Consultar ou corrigir uma alteração**
→ área administrativa → **Histórico de atualizações**. Os detalhes ficam recolhidos para facilitar a leitura; abra “Ver detalhes” para consultar valores anteriores e novos. Uma sala excluída pode ser recuperada enquanto seu snapshot estiver disponível.

**Alterar os arquivos-base do mapa**
→ edite os arquivos descritos nas seções 2, 3 e 4. Essa manutenção é diferente de um override administrativo salvo no Supabase.

**Mudar o tamanho/posição do mapa na tela**
→ `css/tamanho_mapa_terreo.css` ou `css/tamanho_mapa_primeiro_andar.css`.

**Mudar a cor/aparência dos quadradinhos**
→ `css/quadradinhos.css` (vale para as duas plantas).

**Mudar algo do modo escuro**
→ só `css/modo_escuro.css` (cores nas variáveis do começo do tema, seção 9) e, se for o botão ou a lógica, `js/modo_escuro.js`.

**Mudar um rótulo de leitor de tela**
→ só `js/acessibilidade_sr_only.js`.

---

## 6. Instalação do site (PWA) e ícone de atalho

O site pode ser "instalado" (botão **Instalar**, no menu do navegador)
ou adicionado à tela inicial (**Criar atalho**), mostrando
`IF_imagem_resultados_pesquisa.png` como ícone. Isso é feito por dois
mecanismos, presentes nas três páginas html:

- **`manifest.json`** (na raiz do projeto) — é o que faz o navegador
  reconhecer o site como instalável e mostrar a opção **Instalar**
  (Chrome/Brave/Edge, principalmente Android). Declara nome, cor de
  tema/fundo, modo de exibição (`standalone`) e o ícone, apontando para `imagens/IF_imagem_resultados_pesquisa.png` é referenciado no `<head>` de cada
  página por `<link rel="manifest" href="/manifest.json">` e `<link rel="apple-touch-icon">`, a mesma imagem, é o que faz
  "Criar atalho"/"Adicionar à tela inicial" usar um ícone em vez de um print da
  página.

As páginas também têm `<meta name="theme-color">` (cor da barra do
navegador) e as meta tags `mobile-web-app-capable` /
`apple-mobile-web-app-capable` / `apple-mobile-web-app-title`, que
completam o comportamento de app instalado (nome curto exibido e tela
sem a barra de endereço).

**Se trocar o ícone**, troque só o arquivo
`imagens/IF_imagem_resultados_pesquisa.png` (mantendo o nome) ou, se
mudar de nome/dimensões, atualize também o campo `sizes` e o caminho
`src` dentro de `manifest.json`, além dos três `<link rel="icon">` e
`<link rel="apple-touch-icon">`.

**Se mudar nome do site ou cores**, edite só `manifest.json` — as três
páginas não precisam ser tocadas, exceto o `theme-color` de cada
`<head>`, que é independente do manifest (serve pra antes do manifest
carregar) e deve ser mantido igual ao `background_color`/`theme_color`
de lá.

---

## 7. Pasta `imagens/`

- `if.png` — logo do IF que aparece do lado da barra de pesquisa, na
  página `pesquisa.html` (`<img class="if-logo">`).
- `IF_imagem_resultados_pesquisa.png` — favicon do site
  (`<link rel="icon">` no `<head>` das três páginas). É o ícone que
  aparece nos resultados de busca, na lista de sites favoritos e é usada como
  ícone de instalação/atalho (`apple-touch-icon` e `manifest.json`).
- `imagem-de-compartilhamento.png` é a imagem que aparece quando alguém compartilhao o site em redes sociais como whatsapp e Instagram.
- `escada.png` — desenho da escada, usado como `background-image` no
  quadradinho de tipo "escada" (classe `.sala-escada` em
  `css/quadradinhos.css`), representando a escada que liga o hall ao
  1º andar.
- `logo.png` — a logo mostrada na tela de abertura do site
  (`css/logo_da_primeira_tela_do_site.css`).

Os pop-ups de recorte do térreo (biblioteca, quadra, cantina, hall,
cine teatro etc.) não carregam nenhuma foto real — são só caixas vazias
redimensionadas via JS (`aplicarTamanhoPopup`). Caminhos do tipo
`"imagens/biblioteca.png"`, que você vai ver em
`botoes_verdes_recortes_terreo.js`, `quadradinhos_recortes_terreo.js`
e `paredes_recortes_terreo.js`, não apontam para imagens reais — servem
só como texto/chave para ligar a configuração de proporção
(`proporcaoRecortes`), botões (`botoesDosPopups`) e paredes
(`paredesDosPopups`) de cada recorte. A antiga programadora do site
usava fotos das plantas do térreo, do 1º andar e dos recortes como
molde de referência, para calcular a posição (x, y, w, h) de cada
elemento. Essas fotos foram descartadas depois, e o código não depende
mais delas.

---

## 8. Área administrativa — `js/area_administrativa.js`

Botão **⋮** no canto superior esquerdo das duas páginas de mapa (some enquanto uma
sala está destacada). Abre uma janela com o menu:

| Opção | O que faz |
|---|---|
| **Editar sala existente** / **Criar nova sala** | Nome, local, descrição, equipamentos, observação, horários (simples ou por curso/turma) e **posição no mapa** (quadradinhos e botões verdes, no térreo, nos recortes e no 1º andar), com miniatura do mapa. É possível adicionar vários quadradinhos e botões à mesma sala. |
| **Criar pop-up** | Cria uma janela independente de imagens e um botão de abertura no andar escolhido. Permite definir formato, largura, altura e posição do botão; mostra prévias da janela e do botão no mapa. |
| **Editar pop-up** | Lista pop-ups originais e criados pelo editor. Permite alterar a área clicável invisível (X, Y, largura e altura), as dimensões da janela e a escala dos elementos internos. A escala é centralizada ou ancorada em um dos quatro cantos. |
| **Histórico de atualizações** | Mostra data, conta, resumo e detalhes das alterações. Renomeações são registradas como nome anterior → nome novo; exclusões reais podem oferecer **Recuperar sala** enquanto o snapshot estiver dentro das 100 atualizações mais recentes. |
| **Gerenciar e-mails autorizados** | Administradores autorizam ou revogam e-mails Google e definem os papéis `admin` e `editor`. |
| **Editar / Criar corredor** | X, Y, comprimento, espessura e direção de corredores (inclusive dentro de um recorte do térreo). A lista tem busca por nome, filtro Térreo / 1º andar / Recortes e um seletor de recorte específico. |
| **Editar / Criar parede** | X, Y, comprimento e direção de paredes (inclusive dentro de um recorte do térreo). A lista tem busca por nome, filtro Térreo / 1º andar / Recortes e um seletor de recorte específico. |
| **Restaurar configurações de fábrica** | Apenas administradores. Descarta os overrides administrativos compartilhados e volta à configuração-base; exige confirmação reforçada. |

### 8.1 Onde os dados ficam (leia isto antes de usar)

O botão ⋮ continua visível para todos, mas a janela administrativa exige login com
Google e validação do e-mail na tabela `authorized_users` do Supabase. Sem configurar
o Supabase, o editor permanece bloqueado. Com a integração configurada, os dados
administrativos são carregados e sincronizados pela tabela `site_state`; o
`localStorage` funciona apenas como cache de compatibilidade para os scripts atuais
do mapa. As políticas RLS também protegem as operações diretamente no banco. Consulte
`SUPABASE-E-LOGIN.md` antes de publicar.

| Chave do `localStorage` | Conteúdo | Quem lê |
|---|---|---|
| `ifm-admin-room-overrides` | Cache local dos overrides de sala: textos, horários, nome e posições. A fonte compartilhada é `site_state` no Supabase. | `pesquisa.js` (lista, textos e renomeações) e `ifmAplicarPosicoes()` (posições). |
| `ifm-admin-map-elements` | Cache local dos corredores, paredes e pop-ups dinâmicos; a fonte compartilhada é `site_state` no Supabase. | Scripts do mapa, editores de corredores/paredes e `popups-dinamicos.js`. |
| `ifm-admin-popup-scales` | Escala horizontal/vertical, ancoragem e dimensões da janela de cada pop-up; sincronizada pelo Supabase. | `area_administrativa.js`, `botoes_verdes_recortes_terreo.js` e `popups-dinamicos.js`. |
| `ifm-admin-popup-triggers` | Posição e dimensões da área clicável invisível dos pop-ups originais. | `area_administrativa.js` e `botoes_verdes_recortes_terreo.js`. |
| `modoEscuro` | Preferência do tema (não é da área administrativa). | `modo_escuro.js` |

Como as mudanças chegam ao mapa:

- **Salas:** `posicoes` tem cinco categorias, iguais às do formulário: `terreoSq`
  (quadradinho no mapa do térreo), `popupSq` e `popupBtn` (quadradinho e botão dentro de
  um recorte), `primSq` e `primBtn` (quadradinho e botão no 1º andar). No fim de cada
  arquivo de quadradinhos/botões há uma chamada `ifmAplicarPosicoes(<array>, "<categoria>")`
  (definida em `pesquisa.js`), que ajusta no lugar os itens do arquivo-fonte com o mesmo
  nome (mantendo escada, `grupo` etc.), acrescenta os que sobram e deixa de desenhar os
  que o editor removeu. **Depois de salvar uma sala, recarregue a página para vê-la no mapa.**
- **Corredores e paredes** são redesenhados na hora ao salvar. Os criados no editor usam
  as **mesmas classes** dos originais (`.sala-mapa.sala-escura` e `.parede-mapa`), então têm
  a mesma aparência e espessura; não existe camada especial para eles.
- **Corredores dentro dos recortes** (os `cor: "escura"` de `quadradinhos_recortes_terreo.js`) também são editáveis. O id é `corredor-original-popup-<imagem>-<posição>`, e a posição conta **todos** os itens do recorte (salas incluídas). Como `ifmAplicarPosicoes()` pode inserir/remover itens em tempo de execução, o arquivo grava a posição original em `_ifmIdx` logo depois de declarar o objeto, e é essa marca que o desenho do pop-up usa. Corredores criados para um recorte aparecem por baixo das salas. O recorte de um corredor/parede **original** não pode ser trocado na edição (crie um novo no outro recorte).
- Os elementos originais ganham um id pela posição no array (`corredor-original-terreo-3`,
  `parede-original-popup-<recorte>-0`…). **Se você inserir/remover/reordenar itens nesses
  arrays do código, as edições locais passam a apontar para o item errado** — limpe os
  dados locais do site depois de mexer na ordem.
- Deletar um original não apaga do arquivo: o item recebe `_deleted` e o mapa só deixa de
  desenhá-lo. Deletar uma sala remove apenas o registro local.
- Antes de remover um quadradinho, botão verde, linha de horário ou curso/turma, o editor
  pede confirmação. Corredores, paredes, salas, revogação de acesso e restauração da
  configuração também possuem confirmações próprias. Se a pessoa cancelar, a remoção não
  é executada.

### 8.2 Vários quadradinhos e botões verdes na mesma sala

- **Quadradinhos:** use **"+ Adicionar outro quadradinho"** para acrescentar outra área
  clicável/destacável à mesma sala. Em cada quadradinho há **"Bordas pretas a retirar"**
  (cima, direita, baixo, esquerda). Junte os pedaços e retire a borda onde eles se encostam
  para formar L, T etc. É o recurso `semBorda` que o código já usava (ex.: Camarim).
- **Botões verdes:** use **"+ Adicionar outro botão"** para acrescentar outro botão verde
  vinculado à mesma sala. Isso permite que uma sala tenha mais de uma área de clique ou
  mais de um botão visível, conforme o tipo de mapa/recorte.
- Depois de adicionar um elemento, selecione-o no seletor que aparece quando há mais de
  um e ajuste suas coordenadas, largura e altura na miniatura. A miniatura ajuda a conferir
  a posição antes de salvar.

### 8.3 Confirmação antes de remover

O editor pede confirmação antes de remover quadradinhos, botões verdes, linhas de horários
ou cursos/turmas. Também há confirmações nas operações de exclusão de salas, corredores e
paredes, na revogação do acesso de uma pessoa e na restauração da configuração-base.
Leia a mensagem antes de confirmar: algumas ações podem remover dados ou deixar de exibir
elementos no mapa. Se escolher cancelar, o item permanece.



### 8.4 Como o editor lê os dados

- O arquivo é autossuficiente (injeta o próprio CSS/HTML e tem o próprio modo escuro, em
  `body.modo-escuro #ifm-admin-panel`). Para usar numa página nova, basta incluir o `<script>`.
- Os dados vêm dos mesmos arrays do site. Como cada página só carrega os `.js` do próprio
  andar, o editor **baixa os que faltam como texto** (função `extrairLiteral`, sem executá-los)
  — por isso o site precisa ser aberto por `http(s)`, não por `file://`. Se parte dos dados
  não puder ser lida, o editor avisa, e salvar nesse estado pode gravar posições vazias.
- Uma sala é identificada pelo nome normalizado (igual a `normalizar()` do `pesquisa.js`,
  mais "Lab." = "Laboratório"), usando o campo `pesquisa` dos botões quando existir.
  Corredores (`cor: "escura"`) não aparecem na lista de salas (têm editor próprio).
- Uma sala pode ter vários quadradinhos/botões (ex.: Laboratório de Informática); quando houver
  mais de um, aparece um seletor para escolher qual editar.
- Nome com quebra de linha (Enter) vale só para o botão verde; no resto do site vira uma
  linha só (regra na seção 3.3).


### 8.5 Histórico de atualizações e recuperação

O histórico é gravado automaticamente pelo trigger do Supabase quando o estado compartilhado muda. Cada registro identifica a conta, a data, o resumo e os campos alterados. Os detalhes são apresentados sob **“Ver detalhes”** para que listas extensas de coordenadas não deixem a tela confusa.

- Alterar o nome de uma sala preserva o identificador interno \`_id\`; o banco compara esse identificador e registra uma **renomeação**, não uma exclusão.
- Excluir uma sala salva um snapshot dos dados anteriores. O botão **“Recuperar sala”** aparece somente quando há snapshot disponível.
- Os snapshots de recuperação são mantidos nas 100 atualizações mais recentes. Depois desse limite, o histórico continua como auditoria, mas o snapshot antigo é descartado.
- Registros criados antes da auditoria detalhada podem não conter os campos anteriores/novos nem um snapshot recuperável.

### 8.6 Criação e edição de pop-ups

Os pop-ups criados pela área administrativa ficam em ifm-admin-map-elements e são sincronizados pelo Supabase. A criação e a edição usam a mesma miniatura de mapa dos formulários de salas, corredores e paredes: o andar inteiro aparece ao fundo e a área clicável invisível fica destacada em verde translúcido.

- **Botão invisível:** X e Y indicam o centro da área clicável; largura e altura são percentuais do mapa. O botão não aparece visualmente para visitantes, mas recebe os cliques.
- **Janela:** largura e altura em pixels são configuradas separadamente da área clicável.
- **Editar pop-up:** a lista inclui os recortes originais e os pop-ups criados pelo editor. Ao escolher um, a prévia interna mostra os elementos que estão dentro dele.
- **Escala dos elementos internos:** os controles horizontais e verticais reduzem/ampliam salas, botões, corredores e paredes em conjunto. 100% mantém o tamanho; valores menores liberam espaço para inserir novos elementos.
- **Ancoragem:** o redimensionamento pode permanecer centralizado ou fixo no canto superior esquerdo, superior direito, inferior esquerdo ou inferior direito.
- As chaves ifm-admin-popup-scales e ifm-admin-popup-triggers guardam, respectivamente, escala/ancoragem/dimensões e posição/tamanho dos botões invisíveis dos pop-ups originais. Ambas são sincronizadas pelo Supabase.

---

## 9. Modo escuro

O tema escuro é uma paleta própria ("noite azulada"), não um simples fundo preto. Tudo está
em `css/modo_escuro.css`, na classe `body.modo-escuro`, e as cores ficam em variáveis no
começo do bloco — para ajustar o visual, mude só elas:

- **Interface:** `--e-fundo`, `--e-superficie`, `--e-superficie-2`, `--e-borda`, `--e-texto`,
  `--e-texto-suave`. Texto off-white (não `#fff` puro) sobre azul-ardósia escuro.
- **Marca:** `--e-verde` (botões, com texto branco), `--e-verde-hover`, `--e-verde-texto`
  (títulos verdes sobre fundo escuro) e `--e-coral`/`--e-coral-texto` no lugar do vermelho
  vivo (andar atual, "hoje" nos horários, botão de limpar a busca).
- **Mapas:** `--e-mapa-sala`, `--e-mapa-corredor`, `--e-mapa-linha` (paredes e bordas, que
  no claro são pretas e sumiriam), `--e-mapa-destaque` e `--e-mapa-destaque-linha` (sala
  destacada pela busca). A escada (`escada.png`, desenho preto sobre transparente) é clareada
  por um pseudo-elemento `::after`.

Detalhes que já causaram confusão:

- As regras de cor das salas usam `!important` porque os quadradinhos dos recortes recebem
  cor e borda **inline** via JS; a regra do destaque roxo vem depois, para continuar valendo.
- `modo_escuro.js` não pinta nada (nem a barra "Pesquisar sala"): estilo inline venceria o CSS.
- Ao criar um elemento novo na interface, coloque a versão escura dele em `modo_escuro.css`
  usando as variáveis, em vez de cores soltas.


## Login Google e Supabase (nova integração)

Consulte [`SUPABASE-E-LOGIN.md`](SUPABASE-E-LOGIN.md) para configurar o login Google, cadastrar administradoras/servidores, ativar sincronização entre celulares e usar a restauração da configuração-base IFMA 2025. Antes da configuração, o painel administrativo permanece bloqueado e o login não funciona.


## 10. Verificações antes de publicar

O projeto é estático e não possui etapa de build. Antes de mesclar uma alteração, confira:

1. Sintaxe de todos os scripts: execute \`node --check\` em cada arquivo de \`js/\`.
2. Referências locais de CSS, JavaScript e imagens nas páginas \`index.html\`, \`primeiro_andar.html\` e \`pesquisa.html\`.
3. Térreo: busca, destaque de sala, abertura/fechamento dos recortes, modal de detalhes e modo escuro.
4. 1º andar: busca, destaque, botões verdes, modal e alternância entre andares.
5. Área administrativa com conta autorizada: editar/criar sala, corredores, paredes, criar pop-up, editar pop-up, histórico, recuperação e sincronização entre dispositivos.
6. Acesso com conta Google não autorizada: a área administrativa deve permanecer bloqueada; as páginas públicas continuam acessíveis sem login.
7. Teste em tela estreita (celular) e em tela larga, incluindo orientação vertical/horizontal.

Os testes de interface que dependem de uma sessão Google real e de interação no navegador devem ser feitos com uma conta de teste autorizada e outra não autorizada. Não execute o recurso de restauração de fábrica como teste em produção.
