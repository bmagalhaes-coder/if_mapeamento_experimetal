// Cada item da lista abaixo é um botão verde em cima do mapa, com posição
// em % relativa ao ".mapa-wrapper" (mapa em pé). Em telas grandes quem
// gira é o .mapa-wrapper inteiro (via CSS), então uma lista só de
// posições já serve tanto para celular quanto para desktop.

const botoes1andar = [
    { nome: "Banheiro F.\ne Acessível", pesquisa: "Banheiro Feminino e Acessível",
      x: 22.95, y: 91, w: 16, h: 4.5, fs: 2 },
    { nome: "Banheiro M.\ne Acessível", pesquisa: "Banheiro Masculino e Acessível",
      x: 22.95, y: 9.2, w: 16, h: 4.5, fs: 2 },
    { nome: "Copa", x: 42.5, y: 91, w: 10, h: 3, fs: 2 },
    { nome: "Sala dos\nFuncionários\ne Servidores", x: 61.15, y: 91, w: 16, h: 6, fs: 2 },
    { nome: "DAP", x: 72.5, y: 75, w: 9, h: 3, fs: 2 },
    { nome: "Sala de Vivência\ndos Servidores", x: 45.6, y: 75, w: 19.3, h: 4.5, fs: 2 },
    { nome: "Coordenação\nSuperior", x: 75.6, y: 61.1, w: 17, h: 4.5, fs: 2 },
    { nome: "CGP", x: 75.6, y: 51.5, w: 9, h: 3, fs: 2 },
    { nome: "CAPI/SCDP\nBalcão Digital", pesquisa: "CAPI/SCDP/Balcão Digital", x: 75.6, y: 42.4, w: 17.5, h: 4.5, fs: 2 },
    { nome: "CCTTII\nCEEC", pesquisa: "CCTTII/CEEC", x: 79.23, y: 32.5, w: 10, h: 4.4, fs: 2 },
    { nome: "Arquivo\nCGP", x: 65.45, y: 33.75, w: 11.5, h: 4.4, fs: 2 },
    { nome: "Coordenações", x: 72.71, y: 21.4, w: 18, h: 3, fs: 2 },
    { nome: "CTIC", x: 69.5, y: 12, w: 10, h: 3, fs: 2 },
    { nome: "Servidor\nCTIC", x: 78.05, y: 4.7, w: 12, h: 4.5, fs: 2 },
    { nome: "DDE/DAP", x: 42.53, y: 9.2, w: 13, h: 3, fs: 2 },
];

function fatorEscalaFonte() {
    // Texto proporcionalmente menor em telas grandes (decisão de
    // design). A unidade "cqw" (usada abaixo, em vez de "vw") é quem
    // faz o texto acompanhar o tamanho real do mapa em qualquer
    // tela — ajuste o "0.8" se ficar grande/pequeno demais.
    const telaGrande = window.innerWidth >= 768;
    return telaGrande ? 0.8 : 1;
}

function fatorEscalaBox() {
    const telaGrande = window.innerWidth >= 768;
    return telaGrande ? 0.7 : 1;
}

function renderBotoes(wrapper) {

    wrapper.querySelectorAll(".ponto-mapa").forEach(botao => {
        botao.remove();
    });

    const escalaFonte = fatorEscalaFonte();
    const escalaBox = fatorEscalaBox();

    botoes1andar.forEach(info => {

        const btn = document.createElement("button");

        btn.className = "ponto-mapa";

        const texto = document.createElement("span");
        texto.className = "ponto-mapa-texto";
        texto.innerText = info.nome;
        btn.appendChild(texto);

        btn.style.left = `${info.x}%`;
        btn.style.top = `${info.y}%`;
        btn.style.width = `${info.w * escalaBox}%`;
        btn.style.height = `${info.h * escalaBox}%`;
        btn.style.fontSize = `${info.fs * escalaFonte}cqw`;

        btn.onclick = () => {

            if (typeof mostrarInfoSala === "function") {
                mostrarInfoSala(info.pesquisa || info.nome);
            }

        };

        wrapper.appendChild(btn);

    });

}

document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".mapa-container");

    const wrapper = container.querySelector(".mapa-wrapper");

    renderBotoes(wrapper);

    window.addEventListener("resize", () => {
        renderBotoes(wrapper);
    });

});

// Sala renomeada no modo administrativo: troca o nome antigo pelo novo (ver pesquisa.js).
if (typeof ifmAplicarRenomeios === "function") ifmAplicarRenomeios(botoes1andar);

// Posições salvas no modo administrativo (salas criadas/editadas): ver pesquisa.js.
if (typeof ifmAplicarPosicoes === "function") ifmAplicarPosicoes(botoes1andar, "primBtn");

window.IFMAdminSource = window.IFMAdminSource || {};
window.IFMAdminSource.botoesPrimeiroAndar = botoes1andar;
