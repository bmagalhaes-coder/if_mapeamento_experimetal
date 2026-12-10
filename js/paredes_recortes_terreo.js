// Paredes (traços pretos finos) dentro das fotos que abrem nos pop-ups
// dos recortes do térreo (biblioteca, quadra, cantina, hall, etc).
const paredesDosPopups = {

    "imagens/cineteatro.png": [
      { x: 0.4, y: 41, comprimento: 45.4, direcao: "v" },
      { x: 0.5, y: 86.2, comprimento: 7.5, direcao: "h" },
      { x: 79.1, y: 41, comprimento: 45.4, direcao: "v" },
    ],

    "imagens/hall.png": [
      { x: 26.5, y: 0, comprimento: 8.5, direcao: "h" },
      { x: 17, y: 0, comprimento: 2, direcao: "h" },
      { x: 0, y: 0, comprimento: 8.5, direcao: "h" },
      { x: 0, y: 0, comprimento: 47, direcao: "v" },
      { x: 0, y: 55.1, comprimento: 45, direcao: "v" },
      { x: 26.5, y: 100, comprimento: 8.5, direcao: "h" },
      { x: 17, y: 100, comprimento: 2, direcao: "h" },
      { x: 0, y: 100, comprimento: 8.5, direcao: "h" },
    ],

    "imagens/cantina.png": [
      { x: 0, y: 0, comprimento: 100, direcao: "h" },
      { x: 0, y: 100, comprimento: 100, direcao: "h" },
      { x: 0, y: 55.7, comprimento: 4.5, direcao: "v" },
      { x: 99.89, y: 55.7, comprimento: 4.5, direcao: "v" },
    ],

};

// Cria o elemento de uma parede dentro do pop-up (usado tanto pelas paredes do
// arquivo quanto pelas criadas na área administrativa).
function criarDivParedePopup(parede) {
    const div = document.createElement("div");

    const ehHorizontal = parede.direcao === "h";

    // Mesmas classes de paredes_mapas.css (border-top/border-left
    // de 1px), pra ficar com a mesma grossura em qualquer lugar
    // do site.
    div.className = `parede-mapa parede-${ehHorizontal ? "horizontal" : "vertical"}`;

    div.style.position = "absolute";
    div.style.left = parede.x + "%";
    div.style.top = parede.y + "%";

    if (ehHorizontal) {
        div.style.width = parede.comprimento + "%";
    } else {
        div.style.height = parede.comprimento + "%";
    }

    return div;
}

// Desenha as paredes da foto aberta no pop-up
function desenharParedesDoPopup(imagemSrc) {

    // Mesmo wrapper que quadradinhos_recortes_terreo.js usa, pra
    // ficar alinhado com a foto em qualquer tamanho de tela.
    const popupImagemWrapper = document.querySelector(".popup-imagem-wrapper");
    if (!popupImagemWrapper) return;

    // remove as paredes da foto anterior
    const antiga = popupImagemWrapper.querySelector(".camada-paredes-popup");
    if (antiga) antiga.remove();

    const lista = paredesDosPopups[imagemSrc] || [];

    // Paredes criadas na área administrativa para este recorte (antes só apareciam,
    // por engano, no mapa geral do térreo).
    let locais = [];
    try {
        const saved = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}');
        locais = (saved.parede || []).filter(it => it && it.origem !== 'original' && !it._deleted && it.popup === imagemSrc);
    } catch (_) { /* dados locais inválidos não devem interromper o mapa */ }

    if (lista.length === 0 && locais.length === 0) return;

    const camada = document.createElement("div");
    camada.className = "camada-paredes-popup";
    camada.style.position = "absolute";
    camada.style.inset = "0";
    // acima dos quadradinhos do pop-up (.camada-salas-popup, z-index 5)
    // e abaixo dos botões-popup (z-index 10000)
    camada.style.zIndex = "6";
    camada.style.pointerEvents = "none";

    lista.forEach((parede, indiceOriginal) => {
        try {
          const saved = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}');
          const id = 'parede-original-popup-' + imagemSrc + '-' + indiceOriginal;
          const edit = (saved.parede || []).find(it => it.id === id);
          if (edit && edit._deleted) return;
          if (edit && edit._editedLocal) parede = { ...parede, x:edit.x, y:edit.y, comprimento:edit.comprimento, direcao:edit.direcao };
        } catch (_) { /* dados locais inválidos não devem interromper o mapa */ }

        camada.appendChild(criarDivParedePopup(parede));

    });

    locais.forEach(parede => camada.appendChild(criarDivParedePopup(parede)));

    popupImagemWrapper.appendChild(camada);

}

// Liga o desenho ao clique de cada botão verde do térreo, igual
// quadradinhos_recortes_terreo.js faz para os quadradinhos. Isolado numa
// função nomeada para poder ser chamado de novo pelo bloco de segurança
// no fim do index.html — tanto se ESTE arquivo falhar ao baixar quanto
// se botoes_verdes_recortes_terreo.js falhar (nesse caso os botões
// ".ponto-mapa-terreo" não existiam ainda quando este código rodou a 1ª
// vez, então precisa rodar de novo depois que eles forem criados pelo
// retry daquele outro arquivo).
function ligarParedesPopupsTerreo() {

    const botoes = document.querySelectorAll(".ponto-mapa-terreo");

    botoes.forEach((btn, i) => {

        // Evita ligar o mesmo botão duas vezes (ex.: retry rodando depois
        // de uma 1ª tentativa lenta que também deu certo) — sem isso, um
        // clique passaria a redesenhar as paredes do pop-up mais de uma
        // vez seguida.
        if (btn.dataset.paredesLigado === "1") return;

        const info = botoesparaverpopup.find(item => item && item.imagem === btn.dataset.popupImage);
        if (!info) return;

        btn.addEventListener("click", () => {
            desenharParedesDoPopup(info.imagem);
        });

        btn.dataset.paredesLigado = "1";

    });

}

document.addEventListener("DOMContentLoaded", ligarParedesPopupsTerreo);
