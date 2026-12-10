// Cria os botões (invisíveis) em cima dos blocos do mapa do térreo e os botões das salinhas

// Largura de referência (px) usada para converter os "fs" de
// botoesDosPopups em cqw (tamanho relativo à foto do pop-up). Se o
// texto ficar grande/pequeno demais em todos os pop-ups, ajuste só
// este número (maior = texto menor).
const REFERENCIA_LARGURA_POPUP_PX = 300;

const botoesparaverpopup = [

    { nome:" ",  x:7.7,  y:37.7,  w:15.5, h:27.5,   scale: 1.4, scalecelular: 1, imagem:"imagens/biblioteca.png" },
    { nome:" ",  x:54.5,y:12.5,   w:55.5, h:21.2, scale: 1.4, scalecelular: 1.3, imagem:"imagens/quadra.png" },
    { nome:" ",  x:11.1, y:88.5,  w:15, h:16,   scale: 1.2, scalecelular: 0.9, imagem:"imagens/cineteatro.png" },
    { nome:" ",  x:13.5,  y:66, w:19, h:23,   scale: 1.26,scalecelular: 1.1, imagem:"imagens/hall.png" },
    { nome:" ",  x:34.8,   y:65.99, w:14, h:25.5,   scale: 1.2, scalecelular: 0.9, imagem:"imagens/cantina.png" },
    { nome:" ",  x:36.2,   y:87.1,  w:10.5,   h:12, scale: 1.4, scalecelular: 1.4, imagem:"imagens/refeitorio.png" },
    { nome:" ",  x:59, y:66.15,  w:23.5,   h:44.5, scale: 1,   scalecelular: 1, imagem:"imagens/blocoAeB.png" },
    { nome:" ",  x:87.2, y:67.4,  w:21,   h:36,   scale: 0.9,   scalecelular: 1, imagem:"imagens/blocoCeD.png" },

];

// Botões das salas sobre os recortes do mapa do térreo
const botoesDosPopups = {

    "imagens/cineteatro.png": [
        { nome:"Cine Teatro",            x:40.2, y:53, w:38.5, h:9, fs:20 },
        { nome:"Camarim",                x:81.35, y:93.2, w:15.7, h:6, fs:10 },
        { nome:"Cabine de Controle",     x:39.45, y:14.5, w:32.2, h:5, fs:10 },
    ],

    "imagens/biblioteca.png": [
        { nome:"Biblioteca",                x:65.5, y:70, w:42, h:6, fs:20 },
        { nome:"Sala de Repouso\ndos Terceirizados",            x:27, y:6, w:38, h:5.5, fs:11 },
        { nome:"Livros fora\ndo sistema",   x:39.9, y:36.65, w:17.1, h:5.7, fs:9.2 },
        { nome:"Livros fora\ndo sistema",   x:39.9, y:45.25, w:17.1, h:5.7, fs:9.2 },
        { nome:"Sala de\nEstudos",          x:39.9, y:54.35, w:17.1, h:5.7, fs:9.2 },
    ],

    "imagens/blocoAeB.png": [

        {
            nome:"Lab. de\nMáquinas\nElétricas",
            pesquisa:"Laboratório de Máquinas Elétricas",
            x:22.9, y:6, w:20, h:6.5, fs:10
        },

        {
            nome:"Lab. de\nMedidas\nElétricas",
            pesquisa:"Laboratório de Medidas Elétricas",
            x:22.9, y:15.2, w:20, h:6.5, fs:10
        },

        {
            nome:"Lab. de\nFísica e\nEletrônica",
            pesquisa:"Laboratório de Física e Eletrônica",
            x:22.9, y:24.4, w:20, h:6.5, fs:10
        },

        {
            nome:"Lab. de\nInformática\n(Superior)",
            pesquisa:"Laboratório de Informática (Superior)",
            x:22.9, y:33.5, w:20, h:6.6, fs:10
        },

        {
            nome:"Fábrica de\nInovações",
            x:22.9, y:42.8, w:20, h:4.5, fs:10
        },

        {
            nome:"Lab. de\nQuímica",
            pesquisa:"Laboratório de Química",
            x:22.9, y:58.2, w:20, h:4.5, fs:10
        },

        {
            nome:"Lab. de\nBiologia",
            pesquisa:"Laboratório de Biologia",
            x:22.9, y:67.2, w:20, h:4.5, fs:10
        },

        {
            nome:"Lab. de\nDesenho\nTécnico",
            pesquisa:"Laboratório de Desenho Técnico",
            x: 22.9, y:76.4, w:20, h:6.5, fs:10
        },

        {
            nome:"Lab. de\nInformática",
            pesquisa:"Laboratório de Informática",
            x:22.9, y:85.65, w:20, h:4.5, fs:10
        },

        {
            nome:"Lab. de\nInformática",
            pesquisa:"Laboratório de Informática",
            x:22.9, y:94.8, w:20, h:4.5, fs:10
        },

        { nome:"Sala 46", x:78.2, y:9.4, w:17, h:3, fs:10 },
        { nome:"Sala 47", x:78.2, y:18.5, w:17, h:3, fs:10 },
        { nome:"Sala 48", x:78.2, y:27.5, w:17, h:3, fs:10 },
        { nome:"Sala 49", x:78.2, y:36.5, w:17, h:3, fs:10 },

        { nome:"Banheiro M.\ne Acessível", 
        pesquisa:"Banheiro Masculino e Acessível",
        x:78.2, y:44, w:20, h:4.75, fs:10 },
        { nome:"Banheiro F.\ne Acessível",
        pesquisa:"Banheiro Feminino e Acessível",
        x:78.2, y:56.6, w:20, h:4.75, fs:10 },

        { nome:"Sala 50", x:78.2, y:64.84, w:17, h:3, fs:10 },
        { nome:"Sala 51", x:78.2, y:73.8, w:17, h:3, fs:10 },
        { nome:"Sala 52", x:78.2, y:83, w:17, h:3, fs:10 },
        { nome:"Sala 53", x:78.2, y:92.15, w:17, h:3, fs:10 },
    ],

    "imagens/blocoCeD.png": [

        {
            nome:"Lab. de\nProdução\nMecânica",
            pesquisa:"Laboratório de Produção Mecânica",
            x:24.1, y:6.1, w:20.2, h:7.5, fs:10
        },

        {
            nome:"SAA",
            x:24.1, y:18.3, w:20.2, h:4.5, fs:10
        },

        {
            nome:"Lab. de\nSoldagem",
            pesquisa:"Laboratório de Soldagem",
            x:24.1, y:30, w:20.2, h:6, fs:10
        },

        {
            nome:"Banheiro M.\ne Acessível",
            pesquisa:"Banheiro Masculino e Acessível",
            x:24.1, y:39.27, w:21, h:4.5, fs:9
        },

        {
            nome:"Banheiro F.\ne Acessível",
            pesquisa:"Banheiro Feminino e Acessível",
            x:24.1, y:53.45, w:21, h:4.5, fs:9
        },

        {
            nome:"Sala 58",
            x:24.1, y:62.6, w:20.2, h:4.5, fs:10
        },

        {
            nome:"Sala 59",
            x:24.1, y:74.5, w:20.2, h:4.5, fs:10
        },

        {
            nome:"Sala 60",
            x:24.1, y:86.5, w:20.2, h:4.5, fs:10
        },
        {
            nome:"Lab. de Informática",
            pesquisa: "Laboratório de Informática",
            x:77.9, y:9.8, w:20.6, h:5, fs:10
        },
        {
            nome:"Lab. de Informática",
            pesquisa: "Laboratório de Informática",
            x:77.9, y:21.5, w:20.6, h:5, fs:10
        },
        {
            nome:"Lab. de Informática",
            pesquisa: "Laboratório de Informática",
            x:77.9, y:33.24, w:20.6, h:5, fs:10
        },
        {
            nome:"SAA",
            x:71.02, y:49.8, w:11, h:3, fs:9
        },
        {
            nome:"Almoxarifado",
            x:84.9, y:45.74, w:14, h:2.1, fs:6
        },
        {
            nome:"Circulação\nInstrumental\nPesagem\nSala Quente",
            pesquisa: "Circulação/Instrumental/Pesagem/Sala Quente",
            x:84.8, y:51.2, w:13.3, h:6.7, fs:6.3
        },
        {
            nome:"Lab. de Química",
            pesquisa: "Laboratório de Química",
            x:77.9, y:61, w:20.2, h:4.8, fs:9
        },
        {
            nome:"Lab. de Meio Ambiente",
            pesquisa: "Laboratório de Meio Ambiente",
            x:77.9, y:72.5, w:22.5, h:5, fs:9
        },
        //{
          //  nome:"Sala 2 sem dados",
            //x:85.2, y:94.8, w:20.2, h:5.2, fs:9
       // },
    ],

    "imagens/refeitorio.png": [
        { nome:"Refeitório", x:59, y:24, w:18, h:7, fs:9 },
        { nome:"Cozinha", x:79.7, y:64, w:18, h:7, fs:9 },
        { nome:"Dispensa do Refeitório", x:75, y:91.7, w:20, h:7, fs:8 },
        { nome:"Nutricionista", x:50.115, y:62, w:18.5, h:7, fs:8 },
         { nome:"Vestuário Feminino", x:33.5, y:76, w:18, h:7, fs:8 },
        { nome:"Vestuário Masculino", x:33.5, y:91.9, w:18, h:7, fs:8 },
        { nome:"DML", x:93.7, y:91.7, w:8, h:6.3, fs:8 },
        { nome:"Sala dos\nFuncionários", x:53.7, y:84, w:13, h:7, fs:5.95 },
        
    ],

    "imagens/quadra.png": [
        { nome:"Quadra\nPoliesportiva",     x:85.6, y:46.1, w:22, h:19, fs:9 },
        { nome:"Dispensa\nda Quadra",       x:56.85, y:35.8, w:14, h:11.7, fs:5.7 },
        { nome:"Vestuário Feminino",        x:56.85, y:50.9, w:14, h:12, fs: 5.7 },
        { nome:"Vestuário Masculino",       x:56.85, y:65.7, w:14, h:12, fs: 5.7 },
        { nome:"Piscina",                   x:24.35, y:50.6, w:16.5, h:14, fs:10 },
    ],

    "imagens/hall.png": [
        { nome: "Espaço Infantil", x: 43.85, y: 61.7, w: 13, h: 5, fs: 7},
      
        { nome:"Banheiro\nMasculino\ne Acessível",
          x:43.25, y:8.25, w:14.55, h:7.5, fs:7 },

        { nome:"E - Games", x:62.35, y:8.2, w:13.5, h:3, fs:7 },
        { nome:"CAE", x:86.5, y:8.2, w:10, h:3, fs:7 },
        { nome:"Serviço Social", x:89, y:20.7, w:17.5, h:3.5, fs:7 },

        {
            nome:"Sala dos\nProfessores",
            x:89.15, y:30.53, w:17, h:5, fs:7
        },

        {
            nome:"Protocolo com\nalmoxarifado",
            x:89.08, y:40.72, w:18, h:6.5, fs:7
        },

        {
            nome:"DRCA\nControle\nAcadêmico", 
            pesquisa: "DRCA/Controle Acadêmico", 
            x:89, y:62.1, w:15.5, h:7, fs:7
        },

        { nome:"Departamento\nde Ensino\nSetor Pedagógico\nDERI/DRPPGI", 
            pesquisa:"Departamento de Ensino/Setor Pedagógico/DERI/DRPPGI", 
            x:89, y:75.3, w:20, h:10.5, fs:6.6 },

        {
            nome:"Almoxarifado\nde Material\nde Expediente",
            x:86.6, y:92.4, w:19, h:7.5, fs:7
        },

        { nome:"Gabinete da Diretoria", x:62.35, y:92.69, w:15.5, h:5.4, fs:7 },

        {
            nome:"Banheiro\nFeminino\ne Acessível",
            x:43.25, y:92.55, w:14.55, h:7.5, fs:7
        },
    ],

    "imagens/cantina.png": [
        { nome:"Cantina", x:49.3, y:13.4, w:26, h:4.4, fs:17 },

        {
            nome:"Sala de Robótica",
            x:74.8, y:90.6, w:38.5, h:5, fs:13.5
        },

        {
            nome:"Sala de Línguas",
            x:25.2, y:90.6, w:37, h:5, fs:13.5
        },

        {
            nome:"AEE/\nNAPNE",
            pesquisa:"AEE/NAPNE",
            x:86.8, y:73.1, w:19.5, h:7, fs:12
        },

        {
            nome:"Incubadora",
            x:13, y:79, w:23, h:4.4, fs:12
        },

        {
            nome:"IFCast",
            x:13, y:66.75, w:19, h:4.4, fs:12
        },

        {
          nome:"Banheiro\nFeminino\ncom\nChuveiro\ne Acessível",
            x:19.35, y:13.3, w:18.13, h:12.7, fs:9
        },

        {
          nome:"Banheiro\nMasculino\ncom\nChuveiro\ne Acessível",
            x:79.85, y:13.3, w:18.13, h:12.7, fs:9
        },
    ],

};

// Proporção real (largura/altura em px) de cada foto de recorte, usada
// pra calcular o tamanho da caixa do popup em px (ver função
// "aplicarTamanhoPopup" abaixo) — a caixa não depende de nenhum PNG.
// Trocou a imagem original? Atualize a proporção aqui.
const proporcaoRecortes = {
    "imagens/biblioteca.png": "75 / 150",
    "imagens/quadra.png": "1254 / 552",
    "imagens/cineteatro.png": "1059 / 1120",
    "imagens/hall.png": "376 / 534",
    "imagens/cantina.png": "250 / 498",
    "imagens/refeitorio.png": "307 / 330",
    "imagens/blocoAeB.png": "460 / 1091",
    "imagens/blocoCeD.png": "435 / 915",
};

// Tamanho (px) de referência do botão de fechar quando a caixa do popup
// está na largura de referência (REFERENCIA_LARGURA_POPUP_PX). O botão
// escala junto com o resto do popup a partir daí — ver aplicarTamanhoPopup.
const TAMANHO_FECHAR_REFERENCIA_PX = 38;
// Nunca fica menor que isso, pra não virar um alvo de toque minúsculo em
// telas bem pequenas/giradas.
const TAMANHO_FECHAR_MINIMO_PX = 23;

// Calcula e aplica o tamanho (px) da caixa do popup, respeitando a
// proporção da foto dentro do limite de 420px de largura / 85vh de
// altura. "escala" é o zoom aplicado depois via transform:scale() no
// .popup-conteudo (alguns pop-ups ampliam até 1.4x) — precisa ser
// descontado aqui, senão a caixa cabe sem zoom mas vaza da tela depois.
// "btnFechar" é opcional: quando informado, o X é redimensionado junto
// (em telas giradas/baixas a caixa do popup encolhe bem mais que nas
// verticais, e sem isso o X ficava com o tamanho fixo de sempre — enorme
// perto de um popup pequeno).
function aplicarTamanhoPopup(elemento, wrapperElemento, proporcao, escalaX, escalaY, btnFechar, dimensoesBase) {

    const [razaoLargura, razaoAltura] = proporcao
        .split('/')
        .map(parte => parseFloat(parte.trim()));

    // O limite da tela é aplicado sem alterar a proporção original do pop-up.
    const folga = 2 * (20 + 14);
    // Coincide com o limite CSS de .popup-imagem-wrapper:
    // max-width/height: calc(95vw/95vh - 68px). Usar 100vw aqui fazia
    // o CSS cortar só a largura no celular, mantendo a altura antiga.
    const larguraDisponivel = Math.max(1, (window.innerWidth * 0.95 - folga) / escalaX);
    const alturaDisponivel = Math.max(1, (window.innerHeight * 0.95 - folga) / escalaY);
    const larguraMaxima = Math.min(dimensoesBase && Number(dimensoesBase.width) > 0 ? 900 : 420, larguraDisponivel);
    const alturaMaxima = Math.min((window.innerHeight * 0.85) / escalaY, alturaDisponivel);

    let largura = larguraMaxima;
    let altura = largura * (razaoAltura / razaoLargura);
    if (altura > alturaMaxima) {
        altura = alturaMaxima;
        largura = altura * (razaoLargura / razaoAltura);
    }
    if (dimensoesBase && Number(dimensoesBase.width) > 0 && Number(dimensoesBase.height) > 0) {
        // Em celulares, limitar largura e altura separadamente deformava o
        // pop-up. Aplicamos um único fator para preservar a proporção original.
        const fatorAjuste = Math.min(
            1,
            larguraMaxima / Number(dimensoesBase.width),
            alturaMaxima / Number(dimensoesBase.height)
        );
        largura = Number(dimensoesBase.width) * fatorAjuste;
        altura = Number(dimensoesBase.height) * fatorAjuste;
    }

    elemento.style.width = `${largura}px`;
    elemento.style.height = `${altura}px`;
    if (wrapperElemento) {
        wrapperElemento.style.width = `${largura}px`;
        wrapperElemento.style.height = `${altura}px`;
    }
    if (btnFechar) {
        const tamanhoFechar = Math.max(TAMANHO_FECHAR_MINIMO_PX, Math.min(
            TAMANHO_FECHAR_REFERENCIA_PX,
            largura * (TAMANHO_FECHAR_REFERENCIA_PX / REFERENCIA_LARGURA_POPUP_PX)
        ));
        btnFechar.style.width = `${tamanhoFechar}px`;
        btnFechar.style.height = `${tamanhoFechar}px`;
        btnFechar.style.fontSize = `${tamanhoFechar * (18 / TAMANHO_FECHAR_REFERENCIA_PX)}px`;
    }
}

// Cria os botões invisíveis + a infraestrutura do pop-up (foto ampliada
// com os botões das salas). Isolado numa função nomeada (em vez de só um
// callback anônimo do DOMContentLoaded) para poder ser chamado de novo
// pelo bloco de segurança no fim do index.html, caso este arquivo falhe
// ao baixar na primeira tentativa.
function inicializarBotoesRecortesTerreo() {

    const img = document.querySelector('.mapa');

    // Reaproveita o ".mapa-wrapper" se ele já existir — pode ter sido
    // criado por quadradinhos_terreo.js (salvaguarda dele, ver
    // obterOuCriarMapaWrapperTerreo) caso este script tenha demorado ou
    // falhado na 1ª tentativa. Sem essa checagem, rodar esta função de
    // novo (via retry) criaria um wrapper duplicado dentro do outro.
    let wrapper = document.querySelector('.mapa-wrapper');

    if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.className = 'mapa-wrapper';
        img.parentNode.insertBefore(wrapper, img);
        wrapper.appendChild(img);
    }

    // Remove os botões invisíveis e o pop-up de uma execução anterior desta
    // função (ex.: retry rodando depois de uma 1ª tentativa lenta que
    // também deu certo) antes de recriar tudo do zero — mesma lógica de
    // "limpar antes de desenhar" usada em desenharSalasTerreo() e
    // desenharParedesTerreo(). Sem isso, rodar esta função duas vezes
    // duplicava os botões dos blocos e criava um segundo pop-up na página.
    wrapper.querySelectorAll('.ponto-mapa-terreo').forEach(btn => btn.remove());
    const popupAntigo = document.querySelector('.popup-mapa');
    if (popupAntigo) popupAntigo.remove();

    const popup = document.createElement('div');

    popup.className = 'popup-mapa';

    popup.innerHTML = `
    <div class="popup-conteudo">

        <button class="fechar-popup-modern">✕</button>

        <div class="popup-imagem-wrapper">
            <div class="imagem-popup"></div>
        </div>

    </div>
`;

    const btnFechar = popup.querySelector('.fechar-popup-modern');
    btnFechar.addEventListener('click', () => {
        popup.classList.remove('ativo');
        popupAberto = null;
    });

    document.body.appendChild(popup);

    const imagemPopup = popup.querySelector('.imagem-popup');
    const popupConteudo = popup.querySelector('.popup-conteudo');
    const popupImagemWrapper = popup.querySelector('.popup-imagem-wrapper');

    // Guarda qual foto/escala está aberta, para recalcular o tamanho
    // se a janela for redimensionada (ou o celular girado) com o
    // pop-up já aberto.
    let popupAberto = null;

    // Remove o listener de "resize" de uma execução anterior desta função
    // (ex.: retry rodando depois de uma 1ª tentativa lenta que também deu
    // certo) antes de registrar um novo — mesma lógica de "limpar antes de
    // recriar" usada acima para os botões e o pop-up. Sem isso, rodar esta
    // função de novo deixava um listener "morto" (referenciando o pop-up
    // antigo, já removido do DOM) acumulado no window a cada execução.
    if (window.__resizeListenerPopupTerreo) {
        window.removeEventListener('resize', window.__resizeListenerPopupTerreo);
    }

    window.__resizeListenerPopupTerreo = () => {

        if (!popupAberto) return;

        aplicarTamanhoPopup(
            imagemPopup,
            popupImagemWrapper,
            proporcaoRecortes[popupAberto.imagem] || "1 / 1",
            1, 1,
            btnFechar,
            popupAberto.dimensoes
        );
        const camadaEscalada = popupImagemWrapper.querySelector('.ifm-popup-elements-transform');
        if (camadaEscalada) {
            camadaEscalada.style.transform = `scale(${popupAberto.escalaFinalX}, ${popupAberto.escalaFinalY})`;
            camadaEscalada.style.transformOrigin = popupAberto.origemPopup || 'center center';
        }

    };

    window.addEventListener('resize', window.__resizeListenerPopupTerreo);

    if (window.__ifmPopupTriggerUpdateListener) {
        window.removeEventListener('ifm:popup-triggers-updated', window.__ifmPopupTriggerUpdateListener);
    }
    window.__ifmPopupTriggerUpdateListener = () => {
        // A mudança de andar exige remover o gatilho do mapa atual e
        // recriá-lo no mapa de destino quando essa página estiver aberta.
        inicializarBotoesRecortesTerreo();
        if (typeof ligarQuadradinhosPopupsTerreo === 'function') ligarQuadradinhosPopupsTerreo();
        if (typeof ligarParedesPopupsTerreo === 'function') ligarParedesPopupsTerreo();
    };
    window.addEventListener('ifm:popup-triggers-updated', window.__ifmPopupTriggerUpdateListener);

    // Fecha o pop-up do recorte também pela tecla Esc. O listener anterior
    // é removido antes de registrar outro, evitando duplicação caso o
    // inicializador seja executado novamente por uma tentativa de retry.
    if (window.__escapeListenerPopupTerreo) {
        document.removeEventListener('keydown', window.__escapeListenerPopupTerreo);
    }
    window.__escapeListenerPopupTerreo = (e) => {
        if (e.key !== 'Escape' || !popup.classList.contains('ativo')) return;
        e.preventDefault();
        popup.classList.remove('ativo');
        popupAberto = null;
    };
    document.addEventListener('keydown', window.__escapeListenerPopupTerreo);

    // fechar popup ao clicar fora
    popup.addEventListener('click', e => {

        if(e.target === popup){

            popup.classList.remove('ativo');
            popupAberto = null;

        }

    });

    function criarBotao(info, classe){

        const btn = document.createElement('button');

        btn.className = classe;

        btn.innerText = info.nome;

        btn.style.left = `${info.x}%`;
        btn.style.top = `${info.y}%`;
        btn.style.width = `${info.w}%`;
        btn.style.height = `${info.h}%`;

        if(info.fs){
            // cqw = % da largura real da foto do pop-up, mesma
            // referência de x/y/w/h — texto acompanha o botão em
            // qualquer tamanho de tela.
            btn.style.fontSize = `${(info.fs / REFERENCIA_LARGURA_POPUP_PX) * 100}cqw`;
        }

        btn.style.fontWeight = 'bold';

        return btn;
    }

    let gatilhosEditados = {};
    try { gatilhosEditados = JSON.parse(localStorage.getItem('ifm-admin-popup-triggers') || '{}') || {}; } catch (_) {}
    let popupsExcluidos = {};
    try { popupsExcluidos = JSON.parse(localStorage.getItem('ifm-admin-popup-deleted') || '{}') || {}; } catch (_) {}
    const andarAtual = location.pathname.includes('primeiro_andar') ? 'primeiro' : 'terreo';
    botoesparaverpopup.filter(infoBase => !popupsExcluidos[infoBase.imagem] &&
        ((gatilhosEditados[infoBase.imagem] || {}).andar || 'terreo') === andarAtual).forEach(infoBase => {
        const info = Object.assign({}, infoBase, gatilhosEditados[infoBase.imagem] || {});
        info.w = Number(info.botaoLargura) || infoBase.w;
        info.h = Number(info.botaoAltura) || infoBase.h;

        const btn = criarBotao(
            info,
            'ponto-mapa ponto-mapa-terreo'
        );
        btn.dataset.popupImage = info.imagem;

        btn.addEventListener('click', () => {

            // Escala desktop x celular (precisa vir antes do tamanho
            // da caixa, ver aplicarTamanhoPopup)
            let configuracoesEscala = {};
            try { configuracoesEscala = JSON.parse(localStorage.getItem('ifm-admin-popup-scales') || '{}') || {}; } catch (_) {}
            const ajustePopup = configuracoesEscala[info.imagem] || {};
            const legado = Math.min(3, Math.max(0.2, Number(ajustePopup.scale) || 1));
            const multiplicadorX = Math.min(3, Math.max(0.2, Number(ajustePopup.scaleX === undefined ? legado : ajustePopup.scaleX) || 1));
            const multiplicadorY = Math.min(3, Math.max(0.2, Number(ajustePopup.scaleY === undefined ? legado : ajustePopup.scaleY) || 1));
            const escalaFinalX = multiplicadorX;
            const escalaFinalY = multiplicadorY;
            const origensValidas = ['center center','left top','center top','right top','right center','right bottom','center bottom','left bottom','left center'];
            const origemPopup = origensValidas.includes(ajustePopup.anchor) ? ajustePopup.anchor : 'center center';

            // Tamanho (px) da caixa do pop-up, respeitando largura e altura.
            const dimensoesBase = { width: Number(ajustePopup.widthPx) || 0, height: Number(ajustePopup.heightPx) || 0 };
            aplicarTamanhoPopup(imagemPopup, popupImagemWrapper, proporcaoRecortes[info.imagem] || "1 / 1", 1, 1, btnFechar, dimensoesBase);
            popupAberto = { imagem: info.imagem, escalaFinalX, escalaFinalY, origemPopup, dimensoes: dimensoesBase };
            // A imagem de fundo permanece no lugar; somente as salas, botões,
            // corredores e paredes internos recebem a transformação escolhida.
            setTimeout(() => {
                let camada = popupImagemWrapper.querySelector('.ifm-popup-elements-transform');
                if (!camada) {
                    camada = document.createElement('div');
                    camada.className = 'ifm-popup-elements-transform';
                    camada.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;transform-origin:center center;pointer-events:none;z-index:8';
                    popupImagemWrapper.appendChild(camada);
                }
                const salasLayer = popupImagemWrapper.querySelector('.camada-salas-popup');
                const paredesLayer = popupImagemWrapper.querySelector('.camada-paredes-popup');
                if (salasLayer) camada.appendChild(salasLayer);
                if (paredesLayer) camada.appendChild(paredesLayer);
                popupImagemWrapper.querySelectorAll('.botao-popup').forEach(el => { el.style.pointerEvents = 'auto'; camada.appendChild(el); });
                camada.style.transform = `scale(${escalaFinalX}, ${escalaFinalY})`;
                camada.style.transformOrigin = origemPopup;
            }, 0);

            popup.querySelectorAll('.botao-popup')
                .forEach(btn => btn.remove());

            const botoes = botoesDosPopups[info.imagem];

            if (botoes) {

                botoes.forEach(infoBtn => {

                    const novoBotao = criarBotao(
                        infoBtn,
                        'botao-popup'
                    );

                    novoBotao.addEventListener('click', (e) => {

                        e.stopPropagation();

                        mostrarInfoSala(
                            infoBtn.pesquisa || infoBtn.nome
                        );

                    });

                    popupImagemWrapper.appendChild(novoBotao);

                });

            }

            popup.classList.add('ativo');

        });

        wrapper.appendChild(btn);

    });

}

document.addEventListener("DOMContentLoaded", inicializarBotoesRecortesTerreo);


// Sala renomeada no modo administrativo: troca o nome antigo pelo novo (ver pesquisa.js).
if (typeof ifmAplicarRenomeios === "function") ifmAplicarRenomeios(botoesDosPopups);

// Posições salvas no modo administrativo (salas criadas/editadas): ver pesquisa.js.
if (typeof ifmAplicarPosicoes === "function") ifmAplicarPosicoes(botoesDosPopups, "popupBtn");

window.IFMAdminSource = window.IFMAdminSource || {};
window.IFMAdminSource.botoesDosPopups = botoesDosPopups;
