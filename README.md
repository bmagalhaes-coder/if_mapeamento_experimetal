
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

> **Atalho:** para alterações normais, use a área administrativa (seção 8).
> Ela grava os dados compartilhados no Supabase e mantém o `localStorage`
> apenas como cache para os scripts atuais do mapa. Não é necessário editar
> vários arquivos JS nem copiar manualmente as alterações para cada celular.
>
> Os arquivos JS continuam contendo a configuração-base do mapa. Edite-os
> quando quiser alterar essa base do projeto, não para as mudanças rotineiras
> feitas pela administração.

Os dados-base das salas continuam distribuídos entre os arquivos JS
(textos de pesquisa, quadradinhos e botões verdes). As alterações feitas
pelo editor ficam em `ifm-admin-room-overrides`, no estado compartilhado
do Supabase. O editor mantém o identificador interno `_id` da sala ao
renomeá-la, permitindo que o histórico reconheça a operação como
**renomeação**, e não como exclusão seguida de criação.

O nome de uma sala (ex. `"Biblioteca"`) é repetido, como texto igual,
em até 3 lugares:

1. **`js/pesquisa.js`** — no array `salas` (faz a sala aparecer na
   busca) e como chave do objeto `dadosSalas` (local, horário,
   descrição, equipamentos).
2. Campo `nome` do quadradinho daquela sala (é o que permite
   destacá-la ao buscar), em um destes arquivos, dependendo de onde a
   sala fica:
   - **`js/quadradinhos_primeiro_andar.js`**, se for sala do 1º andar;
   - **`js/quadradinhos_terreo.js`** e **também**
     **`js/quadradinhos_recortes_terreo.js`**, se for sala do térreo
     (as duas, porque uma é o quadradinho do mapa principal e a outra
     é o quadradinho dela dentro do pop-up de recorte — ver seção 1).
3. **`js/botoes_verdes_recortes_terreo.js`** ou
   **`js/botoes_verdes_primeiro_andar.js`** — campo `nome` do botão
   verde visível daquela sala.

O `js/acessibilidade_sr_only.js` fica de fora dessa lista: ele não
guarda nome de sala em lugar nenhum, só lê os nomes direto dos arquivos
do item 3 para montar um dicionário "nome abreviado → nome completo".
Ou seja, renomeando a sala nos arquivos do item 3, o leitor de tela já
passa a ler certo, sem precisar tocar nesse arquivo. A única coisa fixa
nele são os rótulos dos **blocos** do térreo (ex. `"Ampliar bloco da
Biblioteca"`), que identificam o bloco clicável — não uma sala — então
não precisam bater com nenhum nome de sala.

**Se for renomear uma sala**, busque o nome antigo (`Ctrl+Shift+F`) nos
arquivos dos itens 1 a 3 e troque em todos os lugares onde aparecer.
Esquecer um lugar dá um sintoma bem específico: a busca encontra a sala
normalmente, mas o destaque no mapa não funciona — porque o nome usado
pela busca deixou de ser idêntico (mesmos acentos, maiúsculas etc.) ao
nome usado no quadradinho do mapa.

---

## 5. Fluxo típico de manutenção

**Editar o mapa no uso normal**
→ área administrativa (seção 8). Depois de salvar, a alteração é enviada ao Supabase e compartilhada com os demais dispositivos. Recarregue a página para redesenhar os elementos do mapa quando a mensagem do editor solicitar.

**Alterar a configuração-base do projeto**
→ edite os arquivos JS correspondentes e teste antes de publicar. Essas mudanças de código são diferentes dos overrides administrativos armazenados no Supabase.

**Mudar o texto/horário/descrição de uma sala no uso normal**
→ área administrativa. Edite `js/pesquisa.js` diretamente apenas quando a intenção for mudar os dados-base distribuídos com o código.

**Adicionar uma sala nova**
→ 1) adicionar o nome no array `salas` e um bloco em `dadosSalas`,
ambos em `pesquisa.js`; 2) adicionar o quadradinho (posição) em
`quadradinhos_primeiro_andar.js` (1º andar) ou em
`quadradinhos_terreo.js` **e também** em
`quadradinhos_recortes_terreo.js` (térreo — as duas, ver seção 4);
3) se quiser um botão verde visível, adicionar em
`botoes_verdes_primeiro_andar.js` (1º andar) ou em
`botoes_verdes_recortes_terreo.js` (térreo).
Use exatamente o mesmo texto de nome em todos os lugares (ver seção 4).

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
| **Editar sala existente** / **Criar nova sala** | Nome, local, descrição, equipamentos, observação, horários (simples ou por curso/turma) e **posição no mapa** (quadradinhos e botões verdes, no térreo, nos recortes e no 1º andar), com miniatura do mapa que acompanha o que é digitado. É possível adicionar vários quadradinhos e vários botões verdes à mesma sala. Na miniatura, o que está sendo editado aparece em verde translúcido, sempre por cima, então dá para ver o que há embaixo (ex.: um corredor sob uma sala). |
| **Criar pop-up** | Cria uma janela independente de imagens no térreo ou no 1º andar. Permite escolher nome, andar, formato (quadrado, horizontal, vertical ou personalizado), largura/altura e posição do botão que abre a janela. Pop-ups criados ficam disponíveis para posicionar salas, corredores e paredes. |
| **Redimensionar pop-ups** | Ajusta largura e altura separadamente para cada pop-up original ou criado pelo editor. A escala vai de 20% a 300%, mostra uma prévia e é sincronizada pelo Supabase. Também permite restaurar o tamanho padrão daquele pop-up. |
| **Editar / Criar corredor** | X, Y, comprimento, espessura e direção de corredores (inclusive dentro de um recorte do térreo). A lista tem busca por nome, filtro Térreo / 1º andar / Recortes e um seletor de recorte específico; cada item mostra uma etiqueta com o local. |
| **Editar / Criar parede** | X, Y, comprimento e direção de paredes (inclusive dentro de um recorte do térreo). A lista tem busca por nome, filtro Térreo / 1º andar / Recortes e um seletor de recorte específico; cada item mostra uma etiqueta colorida com o local (Térreo, 1º andar ou Recorte · nome). |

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
| `ifm-admin-map-elements` | Cache local dos pop-ups dinâmicos, corredores e paredes; a fonte compartilhada é `site_state` no Supabase. | `popups-dinamicos.js`, `quadradinhos_*.js` e `paredes_*.js`. |
| `ifm-admin-popup-scales` | Escalas independentes de largura (`scaleX`) e altura (`scaleY`) de cada pop-up, original ou dinâmico. | `area_administrativa.js` e `popups-dinamicos.js`. |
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
- Deletar um corredor ou parede original não apaga o item do arquivo: ele recebe
  `_deleted` e o mapa deixa de desenhá-lo. A exclusão de uma sala remove seu override
  administrativo do estado compartilhado; o histórico guarda uma cópia recuperável
  quando há um registro de sala para restaurar.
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



### 8.4 Histórico de atualizações e recuperação de salas

A opção **Histórico de atualizações** consulta `public.site_state_history`
no Supabase e mostra as 100 alterações mais recentes, com data/hora e conta
responsável. Cada registro inclui uma descrição e uma lista de campos
alterados, com o valor anterior e o novo.

- Renomear uma sala mantém seu identificador interno `_id`. O gatilho do
  banco compara esse identificador entre os estados e registra a mudança
  como **renomeação**, sem oferecer um botão falso de recuperação.
- Quando uma sala é realmente removida dos overrides administrativos, o
  histórico guarda um snapshot dos dados anteriores e mostra **Recuperar sala**.
- O snapshot de recuperação é mantido enquanto a exclusão estiver entre as
  100 atualizações mais recentes. Ao ultrapassar esse limite, somente o
  snapshot é descartado; o registro de auditoria permanece.
- Recuperar uma sala cria uma nova atualização no histórico. A operação
  exige uma conta autorizada e não sobrescreve uma sala que já exista com
  a mesma chave.
- O histórico começa a registrar eventos depois da instalação do recurso;
  ele não recria automaticamente alterações anteriores.

O código SQL da correção que diferencia renomeação de exclusão está em
`supabase/fix_room_rename_history.sql` e já foi aplicado ao projeto Supabase.

### 8.5 Como o editor lê os dados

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

Consulte [`SUPABASE-E-LOGIN.md`](SUPABASE-E-LOGIN.md) para configurar o login Google, cadastrar administradoras/servidores, ativar sincronização entre celulares e usar a restauração da configuração-base IFMA 2025. O site público continua acessível sem login; somente as ferramentas administrativas exigem uma conta Google cadastrada em `authorized_users`.
