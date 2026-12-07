// ============================================================
// ACESSIBILIDADE PARA LEITOR DE TELA (pessoas cegas / baixa visão)
// ============================================================
// ÚNICO arquivo a editar para mudar textos lidos por leitor de tela
// (tudo fica no objeto TEXTOS, logo abaixo). Basta incluir
// <script src="js/acessibilidade_sr_only.js"></script> numa página
// nova: ele injeta o próprio CSS e não depende da ordem das tags.
//
// Resumo do que faz: rotula botões mudos (aria-label), junta o
// texto dos botões de sala quebrado em várias linhas, marca popups
// e o modal de detalhes como "diálogo" (foco + Esc), e observa a
// página com MutationObserver para cobrir tudo que é criado depois.
// ============================================================

(function () {
    'use strict';

    // --------------------------------------------------------------
    // 1) TEXTOS — o único bloco que deve ser editado no dia a dia.
    // --------------------------------------------------------------
    const TEXTOS = {

        // Rótulo dos botões GRANDES e invisíveis que ficam por cima
        // dos blocos do mapa do térreo (clicar neles abre o "zoom"
        // daquele bloco). A chave é o mesmo caminho de imagem usado
        // no array "botoesparaverpopup", em
        // js/botoes_verdes_recortes_terreo.js.
        blocosDoMapaTerreo: {
            "imagens/biblioteca.png": "Ampliar bloco da Biblioteca",
            "imagens/quadra.png": "Ampliar bloco da Quadra Poliesportiva",
            "imagens/cineteatro.png": "Ampliar bloco do Cine Teatro",
            "imagens/hall.png": "Ampliar bloco do Hall de entrada",
            "imagens/cantina.png": "Ampliar bloco da Cantina",
            "imagens/refeitorio.png": "Ampliar bloco do Refeitório",
            "imagens/blocoAeB.png": "Ampliar bloco A e Bloco B",
            "imagens/blocoCeD.png": "Ampliar bloco C e Bloco D",
        },

        // Complemento lido junto com o rótulo acima, em todo botão de
        // recorte do térreo. Fica dentro do aria-label porque o
        // "toque duas vezes para ativar" do TalkBack/VoiceOver é uma
        // dica genérica do sistema que não dá pra reescrever.
        dicaBlocosDoMapaTerreo: 'Clicar duas vezes para ver os dados das salas dessa parte do mapa',

        // Rótulos fixos: seletor CSS -> texto lido pelo leitor de
        // tela. Só é aplicado se o elemento existir E ainda não tiver
        // aria-label (nunca sobrescreve um que o HTML já traga).
        // #searchInput (a barra de pesquisa, em pesquisa.html) fica
        // aqui também: o HTML não traz mais aria-label próprio de
        // propósito, pra esse ser o ÚNICO lugar do projeto onde se
        // edita esse texto.
        fixos: [
            { seletor: '.fechar-popup-modern', rotulo: 'Fechar' },
            { seletor: '#btnVoltarNormal', rotulo: 'Desmarcar salas destacadas no mapa' },
            { seletor: '.btn-destacar-mapa', rotulo: 'Destacar esta sala no mapa' },
        ],

        fecharModal: 'Fechar detalhes da sala',
        popupMapa: 'Detalhes do bloco do mapa',

        // Rótulo CURTO do corpo do modal (".modal-body") — ver
        // função agruparCorpoDoModalParaLeituraUnica() mais abaixo
        // pra entender por que ele precisa ser curto (é o texto que
        // o leitor de tela repete ao SAIR desse bloco).
        resumoCorpoModal: 'Detalhes da sala',
    };

    // --------------------------------------------------------------
    // 1.1) CSS — injetado na hora, sem precisar de arquivo .css
    // separado. É só a classe ".sr-only" (esconde visualmente sem
    // esconder do leitor de tela — NUNCA use display:none pra isso,
    // porque aí o leitor de tela também ignora o texto) e o contorno
    // de foco do "×" do modal, que o JS mais abaixo transforma em
    // botão de verdade.
    function injetarCSS() {
        const estilo = document.createElement('style');
        estilo.setAttribute('data-origem', 'acessibilidade_sr_only.js');
        estilo.textContent = `
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}
[data-a11y-botao]:focus-visible {
    outline: 2px solid var(--dark-green, #28a728);
    outline-offset: 2px;
}
`;
        document.head.appendChild(estilo);
    }

    // --------------------------------------------------------------
    // 2) FUNÇÕES AUXILIARES
    // --------------------------------------------------------------

    let contadorId = 0;

    // Só define aria-label se o elemento ainda não tiver um (nunca
    // sobrescreve um aria-label que já exista).
    function rotular(elemento, texto) {
        if (!elemento || !texto) return;
        if (!elemento.hasAttribute('aria-label')) {
            elemento.setAttribute('aria-label', texto);
        }
    }

    // Tira as quebras de linha usadas só pro texto caber no botão
    // (ex.: "Lab. de\nQuímica") e junta tudo com espaço — sem isso,
    // alguns leitores de tela leem palavra por palavra, com pausas
    // estranhas entre cada pedaço.
    function normalizarTexto(texto) {
        return (texto || '').replace(/(\S)([\/-])[ \t]*\n+\s*/g, '$1$2').replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
    }

    // Lê o texto de um botão tratando <br> como espaço. Não dá pra
    // usar "elemento.innerText" porque ele só enxerga as quebras de
    // linha depois que o navegador termina de desenhar o elemento —
    // e os botões de sala são rotulados antes disso, ainda com o
    // popup abrindo. "textContent" puro ignoraria o <br> e grudaria
    // as palavras (ex.: "Lab. deMáquinasElétricas").
    function textoComEspacos(elemento) {
        let texto = '';
        elemento.childNodes.forEach(function (no) {
            if (no.nodeType === 3) { // nó de texto
                texto += no.textContent;
            } else if (no.nodeName === 'BR') {
                texto += ' ';
            } else if (no.nodeType === 1) { // outro elemento (ex.: <span>)
                texto += textoComEspacos(no);
            }
        });
        return texto;
    }

    function aplicarTextosFixos() {
        TEXTOS.fixos.forEach(function (item) {
            document.querySelectorAll(item.seletor).forEach(function (el) {
                rotular(el, item.rotulo);
            });
        });
    }

    // Rotula os botões grandes e invisíveis do mapa do térreo
    // (array "botoesparaverpopup"). Eles são criados uma única vez,
    // sempre na mesma ordem do array, então dá pra casar índice a
    // índice com segurança.
    function rotularBlocosDoMapaTerreo() {
        if (typeof botoesparaverpopup === 'undefined') return;

        document.querySelectorAll('.ponto-mapa-terreo').forEach(function (btn, indice) {
            const info = botoesparaverpopup[indice];
            if (!info) return;
            const rotulo = TEXTOS.blocosDoMapaTerreo[info.imagem] || 'Ampliar bloco do mapa';
            rotular(btn, rotulo + '. ' + TEXTOS.dicaBlocosDoMapaTerreo);
        });
    }

    // Monta um dicionário "nome do botão -> nome completo da sala",
    // juntando todas as salas já conhecidas pelo site (dentro dos
    // popups do térreo, em "botoesDosPopups", + botões do 1º andar,
    // em "botoes1andar"). É assim que os botões de sala recebem o
    // nome completo (ex.: "Laboratório de Química") mesmo quando o
    // texto visível é abreviado (ex.: "Lab. de Química").
    function montarDicionarioDeSalas() {
        const dicionario = {};

        function registrar(lista) {
            if (!Array.isArray(lista)) return;
            lista.forEach(function (info) {
                const chave = normalizarTexto(info.nome);
                const completo = info.pesquisa || normalizarTexto(info.nome);
                if (chave) dicionario[chave] = completo;
            });
        }

        if (typeof botoesDosPopups !== 'undefined') {
            Object.keys(botoesDosPopups).forEach(function (imagem) {
                registrar(botoesDosPopups[imagem]);
            });
        }

        if (typeof botoes1andar !== 'undefined') {
            registrar(botoes1andar);
        }

        return dicionario;
    }

    let dicionarioDeSalas = {};

    // Rotula um botão de sala (dentro do popup do térreo ou no mapa
    // do 1º andar) usando o nome completo do dicionário quando
    // existir; senão, usa o próprio texto do botão sem quebras de
    // linha.
    function rotularBotaoDeSala(btn) {
        const textoVisivel = normalizarTexto(textoComEspacos(btn));
        rotular(btn, dicionarioDeSalas[textoVisivel] || textoVisivel);
    }

    // --------------------------------------------------------------
    // 2.1) EMOJIS DECORATIVOS (não devem ser lidos pelo leitor de tela)
    // --------------------------------------------------------------
    // O modal de detalhes da sala usa emojis só como enfeite (ex.:
    // "📍 LOCALIZAÇÃO", "🟢 Sempre Aberto"). Sem tratamento, o leitor
    // de tela lê cada emoji em voz alta antes do texto. A regex
    // também pega o seletor de variação (U+FE0F) e o zero-width
    // joiner (U+200D), que colam emojis compostos como 👨‍👩‍👧.
    const REGEX_EMOJI = /[\p{Extended_Pictographic}\uFE0F\u200D]/u;

    function esconderEmojisDoLeitor(raiz) {
        if (!raiz) return;

        // Object.keys não serve pra nós de texto: precisamos andar
        // pela árvore de nós manualmente (TreeWalker), pra achar cada
        // trecho de texto que tenha emoji dentro.
        const andarilho = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
        const nosComEmoji = [];

        let no;
        while ((no = andarilho.nextNode())) {
            if (REGEX_EMOJI.test(no.textContent)) {
                nosComEmoji.push(no);
            }
        }

        nosComEmoji.forEach(function (noTexto) {
            const fragmento = document.createDocumentFragment();
            // Quebra o texto em pedacinhos (1 "caractere" Unicode por
            // vez, respeitando emojis compostos) e agrupa cada emoji
            // num <span aria-hidden="true">, deixando o resto do
            // texto normal (lido pelo leitor de tela do jeito que já
            // era antes).
            const partes = Array.from(noTexto.textContent);
            let textoAcumulado = '';

            function esvaziarTextoAcumulado() {
                if (textoAcumulado) {
                    fragmento.appendChild(document.createTextNode(textoAcumulado));
                    textoAcumulado = '';
                }
            }

            partes.forEach(function (parte) {
                if (REGEX_EMOJI.test(parte)) {
                    esvaziarTextoAcumulado();
                    const span = document.createElement('span');
                    span.setAttribute('aria-hidden', 'true');
                    span.textContent = parte;
                    fragmento.appendChild(span);
                } else {
                    textoAcumulado += parte;
                }
            });

            esvaziarTextoAcumulado();
            noTexto.parentNode.replaceChild(fragmento, noTexto);
        });
    }

    // --------------------------------------------------------------
    // 2.2) LER O POP-UP DE DADOS DA SALA DE UMA VEZ SÓ
    // --------------------------------------------------------------
    // Por padrão, TalkBack/VoiceOver leem só o pedacinho tocado (ex.:
    // apenas a descrição), obrigando a tocar linha por linha. Aqui os
    // textos do corpo do modal ficam individualmente escondidos do
    // leitor (aria-hidden) e o texto completo deles vira a descrição
    // do ".modal-body" inteiro — tocar em qualquer ponto lê tudo de
    // uma vez. O botão "Destacar no mapa" fica de fora, com leitura própria.
    const REGEX_EMOJI_GLOBAL = /[\p{Extended_Pictographic}\uFE0F\u200D]/gu;

    function textoSemEmojiNormalizado(texto) {
        return normalizarTexto((texto || '').replace(REGEX_EMOJI_GLOBAL, ''));
    }

    // Junta o texto de uma seção do modal (ex.: HORÁRIOS) separando
    // cada item (<li>/<h4>/<p>) com ". " — sem isso os 7 dias da
    // semana ficavam colados sem pausa nenhuma na fala (ex.: "Domingo:
    // FechadoSegunda: 07:00..."), o que deixava a leitura confusa.
    function textoComSeparadores(elemento) {
        const itens = elemento.querySelectorAll('li, h4, p');
        if (itens.length > 0) {
            return Array.from(itens)
                .map(function (el) { return textoSemEmojiNormalizado(el.textContent); })
                .filter(Boolean)
                .join('. ');
        }
        return textoSemEmojiNormalizado(elemento.textContent);
    }

    // Monta "TÍTULO: conteúdo" a partir de uma ".modal-section" (ex.:
    // "LOCALIZAÇÃO: Bloco A, sala 12"), usando o <h3> como título.
    function textoDaSecaoDoModal(secao) {
        const titulo = secao.querySelector('h3');
        const tituloTexto = titulo ? textoSemEmojiNormalizado(titulo.textContent) : '';

        const clone = secao.cloneNode(true);
        const tituloClone = clone.querySelector('h3');
        if (tituloClone) tituloClone.remove();
        const restoTexto = textoComSeparadores(clone);

        if (tituloTexto && restoTexto) return tituloTexto + ': ' + restoTexto;
        return tituloTexto || restoTexto;
    }

    function agruparCorpoDoModalParaLeituraUnica(modal) {
        const corpo = modal.querySelector('.modal-body');
        if (!corpo || corpo.dataset.a11yAgrupado === 'sim') return;
        corpo.dataset.a11yAgrupado = 'sim';

        // O botão "Destacar no mapa" (adicionado depois, por
        // js/destaque_quadradinho_sala.js) fica de fora do
        // agrupamento — continua com sua própria leitura individual.
        const botaoDestacar = corpo.querySelector('.btn-destacar-mapa');
        let containerDoBotao = botaoDestacar;
        while (containerDoBotao && containerDoBotao.parentElement !== corpo) {
            containerDoBotao = containerDoBotao.parentElement;
        }

        const textos = [];
        Array.from(corpo.children).forEach(function (filho) {
            if (filho === containerDoBotao) return; // não entra no texto nem fica escondido
            textos.push(
                filho.classList.contains('modal-section')
                    ? textoDaSecaoDoModal(filho)
                    : textoSemEmojiNormalizado(filho.textContent)
            );
            filho.setAttribute('aria-hidden', 'true');
        });

        corpo.setAttribute('role', 'group');
        corpo.setAttribute('tabindex', '0');

        // ATENÇÃO: o aria-label de um grupo também é o que o leitor de
        // tela repete ao SAIR dele ("fora de <aria-label>"). Por isso
        // o aria-label fica curto e fixo ("Detalhes da sala") — o
        // texto completo é lido só ao ENTRAR, via aria-describedby
        // (aponta pro <div class="sr-only"> abaixo), que não repete ao sair.
        rotular(corpo, TEXTOS.resumoCorpoModal);

        contadorId += 1;
        const idDescricaoCompleta = 'a11y-detalhes-sala-' + contadorId;

        const descricaoCompleta = document.createElement('div');
        descricaoCompleta.className = 'sr-only';
        descricaoCompleta.id = idDescricaoCompleta;
        // aria-hidden aqui não impede o aria-describedby de usar este
        // texto (é a exceção prevista pela própria especificação de
        // ARIA para cálculo de nome/descrição) — só garante que este
        // <div> não vire uma parada extra separada ao navegar pela
        // página com o gesto de "próximo item" do leitor de tela.
        descricaoCompleta.setAttribute('aria-hidden', 'true');
        descricaoCompleta.textContent = textos.filter(Boolean).join('. ');
        corpo.appendChild(descricaoCompleta);

        corpo.setAttribute('aria-describedby', idDescricaoCompleta);
    }

    // --------------------------------------------------------------
    // 3) DIÁLOGOS (popup do mapa e modal de detalhes da sala)
    // --------------------------------------------------------------
    // Quem usa leitor de tela costuma navegar só pelo teclado. Sem
    // isso aqui, ao abrir um popup/modal a pessoa não teria como
    // saber que algo novo apareceu, não alcançaria o conteúdo pelo
    // Tab, e a tecla Esc não fecharia nada.

    // Guarda o que estava com foco ANTES do diálogo abrir, pra
    // devolver o foco pra lá quando ele fechar (senão o foco do
    // teclado "se perde" no meio da página).
    let ultimoFocoAntesDoDialogo = null;

    // ----------------------------------------------------------
    // 3.0) PILHA DE DIÁLOGOS
    // ----------------------------------------------------------
    // O modal de detalhes é aberto por um botão DENTRO do popup do
    // bloco do mapa — é normal ter os DOIS abertos ao mesmo tempo.
    // Com dois diálogos presentes, leitores de tela (ex.: NVDA) se
    // confundem sobre qual é "o" atual. Correção: o atributo "inert"
    // tira do alcance do teclado/leitor tudo que não for o topo da
    // pilha — só esconder visualmente não bastaria.
    let pilhaDialogos = [];

    function estaNaPilha(elemento) {
        return pilhaDialogos.indexOf(elemento) !== -1;
    }

    // Aplica/retira "inert" em tudo que é filho direto do <body>:
    // só o diálogo do TOPO da pilha (o mais recente aberto) fica
    // interativo; todo o resto — página de fundo + qualquer diálogo
    // mais antigo que ainda esteja aberto por baixo — vira inert.
    // Quando a pilha esvazia (nenhum diálogo aberto), tudo volta ao
    // normal.
    function atualizarInerciaDaPagina() {
        const topoDaPilha = pilhaDialogos[pilhaDialogos.length - 1];
        Array.from(document.body.children).forEach(function (el) {
            el.inert = !!topoDaPilha && el !== topoDaPilha;
        });
    }

    function empilharDialogo(dialogo) {
        if (estaNaPilha(dialogo)) return;
        pilhaDialogos.push(dialogo);
        atualizarInerciaDaPagina();
    }

    function desempilharDialogo(dialogo) {
        if (!estaNaPilha(dialogo)) return;
        pilhaDialogos = pilhaDialogos.filter(function (d) { return d !== dialogo; });
        atualizarInerciaDaPagina();
    }

    function prepararDialogo(dialogo, seletorFoco, aoFechar) {
        // Configuração feita só UMA vez por elemento (nunca muda
        // entre uma abertura e outra): papel de diálogo e a tecla Esc
        // para fechar. Importante para o popup do mapa do térreo, que
        // é reaproveitado (não recriado a cada clique) — só troca de
        // classe ("ativo") a cada abertura/fechamento.
        if (dialogo.dataset.a11yDialogo !== 'sim') {
            dialogo.dataset.a11yDialogo = 'sim';

            dialogo.setAttribute('role', 'dialog');
            dialogo.setAttribute('aria-modal', 'true');

            dialogo.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' || e.key === 'Esc') {
                    aoFechar();
                    if (ultimoFocoAntesDoDialogo) ultimoFocoAntesDoDialogo.focus();
                }
            });
        }

        // Isto precisa acontecer TODA VEZ que o diálogo abre (não só
        // na 1ª vez): sem isso, ao reabrir um popup já usado antes, o
        // foco não entrava mais nele — Esc parava de funcionar e quem
        // usa leitor de tela ficava sem conseguir sair da tela.
        ultimoFocoAntesDoDialogo = document.activeElement;
        empilharDialogo(dialogo);

        // Tenta focar de novo, quadro a quadro, até "pegar" (ou
        // desistir depois de algumas tentativas): um único
        // setTimeout(..., 0) às vezes disparava antes do navegador
        // terminar a transição de CSS do popup, quando o elemento
        // ainda não é focável — o .focus() falhava em silêncio.
        function tentarFocar(tentativasRestantes) {
            const alvo = dialogo.querySelector(seletorFoco);
            if (!alvo) return;
            alvo.focus();
            if (document.activeElement === alvo) return; // conseguiu
            if (tentativasRestantes <= 0) return;
            requestAnimationFrame(function () {
                tentarFocar(tentativasRestantes - 1);
            });
        }

        requestAnimationFrame(function () {
            tentarFocar(6);
        });
    }

    // Modal de detalhes da sala (criado em js/pesquisa.js). Usa um
    // <span class="close-modal"> em vez de <button>, então também
    // precisa virar focável e "clicável" pelo teclado (Enter/Espaço).
    function prepararModalDetalhes(modal) {
        if (modal.dataset.a11yDialogo === 'sim') return;

        esconderEmojisDoLeitor(modal);
        agruparCorpoDoModalParaLeituraUnica(modal);

        const titulo = modal.querySelector('.modal-header h2');
        if (titulo) {
            if (!titulo.id) {
                contadorId += 1;
                titulo.id = 'a11y-titulo-modal-' + contadorId;
            }
            modal.setAttribute('aria-labelledby', titulo.id);
        }

        const fechar = modal.querySelector('.close-modal');
        if (fechar) {
            fechar.setAttribute('role', 'button');
            fechar.setAttribute('tabindex', '0');
            fechar.setAttribute('data-a11y-botao', '');
            rotular(fechar, TEXTOS.fecharModal);
            fechar.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                    e.preventDefault();
                    fechar.click();
                }
            });
        }

        prepararDialogo(modal, '.close-modal', function () { modal.remove(); });
    }

    // Popup de "zoom" do bloco do mapa do térreo (criado uma única
    // vez em js/botoes_verdes_recortes_terreo.js e reaproveitado —
    // ganha/perde a classe "ativo" a cada abertura/fechamento).
    function prepararPopupMapa(popup) {
        if (!popup.classList.contains('ativo')) return;
        rotular(popup, TEXTOS.popupMapa);
        // Escondendo emojis aqui também: o popup do térreo é
        // reaproveitado e ganha botões de sala novos (.botao-popup) a
        // cada abertura — se algum dia um nome de sala vier com
        // emoji, isso já garante que o leitor de tela não vai lê-lo.
        esconderEmojisDoLeitor(popup);
        prepararDialogo(popup, '.fechar-popup-modern', function () {
            popup.classList.remove('ativo');
        });
    }

    // --------------------------------------------------------------
    // 3.1) BOTÃO DE MODO ESCURO (é um "interruptor": liga/desliga)
    // --------------------------------------------------------------
    // O botão já nasce com role="switch" e aria-label="Modo escuro"
    // (ver js/modo_escuro.js), mas isso só diz o que ele É, nunca se
    // o modo escuro está ligado ou desligado no momento — quem usa
    // leitor de tela não tinha como saber o estado atual.
    // "aria-checked" resolve isso: o leitor de tela passa a falar
    // "ativado" / "desativado" junto do rótulo, sempre que o foco
    // passa pelo botão ou o estado muda.
    function atualizarEstadoBotaoModoEscuro(btn) {
        if (!btn) return;
        const ligado = btn.classList.contains('ativo');
        btn.setAttribute('aria-checked', ligado ? 'true' : 'false');
    }

    function prepararBotaoModoEscuro() {
        const btn = document.getElementById('btnModoEscuro');
        if (!btn || btn.dataset.a11yModoEscuro === 'sim') return;
        btn.dataset.a11yModoEscuro = 'sim';
        atualizarEstadoBotaoModoEscuro(btn);
    }

    // --------------------------------------------------------------
    // 4) VARREDURA INICIAL + OBSERVADOR CONTÍNUO
    // --------------------------------------------------------------
    // A varredura inicial cobre tudo que já existe no DOM quando
    // este script roda; o MutationObserver cobre tudo que é criado
    // DEPOIS (abrir um popup, resultado de busca, redimensionar a
    // tela no 1º andar), sem precisar re-executar nada na mão.

    function varrerExistentes() {
        document.querySelectorAll('.botao-popup, .ponto-mapa:not(.ponto-mapa-terreo)')
            .forEach(rotularBotaoDeSala);
        document.querySelectorAll('.modal').forEach(prepararModalDetalhes);
        document.querySelectorAll('.popup-mapa').forEach(prepararPopupMapa);
        prepararBotaoModoEscuro();
    }

    function observarMudancas() {
        const observador = new MutationObserver(function (mutacoes) {
            mutacoes.forEach(function (mutacao) {

                mutacao.addedNodes.forEach(function (node) {
                    if (node.nodeType !== 1) return; // só elementos, ignora texto/comentário

                    if (node.matches && node.matches('.botao-popup, .ponto-mapa:not(.ponto-mapa-terreo)')) {
                        rotularBotaoDeSala(node);
                    }
                    if (node.querySelectorAll) {
                        node.querySelectorAll('.botao-popup, .ponto-mapa:not(.ponto-mapa-terreo)')
                            .forEach(rotularBotaoDeSala);
                    }

                    if (node.matches && node.matches('.modal')) {
                        prepararModalDetalhes(node);
                    }
                });

                // Detecta o FECHAMENTO do modal (destruído via
                // ".remove()" em vários lugares: botão "X", Esc,
                // clique fora) reagindo à remoção do nó do DOM, em
                // vez de duplicar "desempilharDialogo" em cada um.
                mutacao.removedNodes.forEach(function (node) {
                    if (node.nodeType !== 1) return;
                    if (estaNaPilha(node)) desempilharDialogo(node);
                });

                // O popup do mapa não é recriado — só troca de classe
                // (ganha/perde "ativo") — por isso também observamos
                // mudança de atributo, não só nós novos.
                if (mutacao.type === 'attributes' &&
                    mutacao.attributeName === 'class' &&
                    mutacao.target.classList &&
                    mutacao.target.classList.contains('popup-mapa')) {
                    if (mutacao.target.classList.contains('ativo')) {
                        prepararPopupMapa(mutacao.target);
                    } else {
                        // Perdeu a classe "ativo": foi fechado.
                        desempilharDialogo(mutacao.target);
                    }
                }

                // O botão de modo escuro também só troca de classe
                // (ganha "ativo" ao ligar) — atualiza o aria-pressed
                // sempre que isso mudar.
                if (mutacao.type === 'attributes' &&
                    mutacao.attributeName === 'class' &&
                    mutacao.target.id === 'btnModoEscuro') {
                    atualizarEstadoBotaoModoEscuro(mutacao.target);
                }
            });
        });

        observador.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class'],
        });
    }

    // --------------------------------------------------------------
    // 5) INÍCIO
    // --------------------------------------------------------------
    function iniciar() {
        dicionarioDeSalas = montarDicionarioDeSalas();
        aplicarTextosFixos();
        rotularBlocosDoMapaTerreo();
        varrerExistentes();
        observarMudancas();
    }

    // O CSS pode ser injetado assim que o script roda (document.head
    // já existe nesse momento, mesmo com o <script> antes de
    // </body>) — não precisa esperar o DOMContentLoaded.
    injetarCSS();

    // O "setTimeout(..., 0)" dentro do DOMContentLoaded garante que
    // este script rode DEPOIS de todos os outros scripts da página
    // (mesmo os que também escutam DOMContentLoaded) — assim não
    // importa em que ordem as tags <script> aparecem no HTML.
    document.addEventListener('DOMContentLoaded', function () {
        setTimeout(iniciar, 0);
    });

})();
