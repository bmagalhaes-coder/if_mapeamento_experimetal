// Desenha um retângulo (quadradinho) em cima do mapa para cada sala/corredor.
// Posições em % relativas ao ".mapa-wrapper" (mapa em pé). Em telas grandes
// quem gira é o .mapa-wrapper inteiro (via CSS), então uma lista só de
// posições já serve tanto para celular quanto para desktop.

const salasPrimeiroAndar = [
    // corredor
    { nome: "corredor", x: 13, y: 1,  w: 73.3, h: 97.7, cor: "escura" },
    //escada
    { nome: "Escada",   x: 13, y: 45, w: 17.2, h: 9, cor: "escada", inverterHorizontalmente: true },
    // salas
    { nome: "Sala de Vivência dos Servidores",      x: 32.7,    y: 66.45,  w: 26.14,   h: 16.9, cor: "clara" },
    { nome: "Banheiro Feminino e Acessível",        x: 13,  y: 83.2, w: 20,   h: 15.5, cor: "clara" },
    { nome: "Copa",                                 x: 32.7,  y: 83.2, w: 19.15,   h: 15.5, cor: "clara" },
    { nome: "Sala dos Funcionários e Servidores",   x: 51.6,  y: 83.2, w: 19.1,   h: 15.5, cor: "clara" },
    { nome: "Coordenação Superior",                 x:64.7,    y: 55.57,  w: 21.9,   h: 11,   cor: "clara" },
    { nome: "DAP",                                  x: 58.65,    y: 66.45,  w: 27.95,   h: 16.75,   cor: "clara", semBorda: ["baixo"] },
    { nome: "DAP",                                  x: 70.4,  y: 83.2, w: 16.2,   h: 15.5, cor: "clara", semBorda: ["cima"] },
    { nome: "CGP",                                  x:64.7,    y: 46.7,  w: 21.9,   h: 9,   cor: "clara" },
    { nome: "Arquivo CGP",                          x: 58.642,    y: 29.26,  w: 13.56,   h: 8.675,   cor: "clara" },
    { nome: "CCTTII/CEEC",                    x: 72,    y: 26.24,  w: 14.6,   h: 11.694,   cor: "clara" },
    { nome: "CAPI/SCDP/Balcão Digital",             x:64.7,    y: 37.821,  w: 21.9,   h: 9,   cor: "clara" },
    { nome: "Coordenações",                         x: 58.65,    y: 16.36,  w: 28,   h: 10,   cor: "clara" },
    { nome: "CTIC",                                 x: 52.46,  y: 1, w: 34.14,   h: 15.5, cor: "clara" },
    { nome: "Servidor CTIC",                        x: 69.5,  y: 1, w: 17.1,   h: 7.2, cor: "clara" },
    { nome: "DDE/DAP",                              x: 32.7,  y: 1, w: 20,   h: 15.5, cor: "clara" },
    { nome: "Banheiro Masculino e Acessível",       x: 13,  y: 1,  w: 20,   h: 15.5, cor: "clara" },
];

// Corredores criados na área administrativa: usam as MESMAS classes dos corredores
// do mapa (.sala-mapa .sala-escura: fundo escuro, sem borda), dentro da camada de
// quadradinhos, e por isso ficam atrás das salas, como os demais.
function desenharCorredoresLocaisPrimeiroAndar(camada) {
    let dados;
    try { dados = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}') || {}; } catch (_) { return; }
    (dados.corredor || []).filter(it => it && it.origem !== 'original' && !it._deleted && it.andar === 'primeiro' && !it.popup).forEach(it => {
        if (![it.x, it.y, it.comprimento].every(Number.isFinite)) return;
        const esp = Number.isFinite(it.espessura) ? it.espessura : 1.2;
        const div = document.createElement("div");
        div.className = "sala-mapa sala-escura";
        div.style.left = it.x + "%";
        div.style.top = it.y + "%";
        div.style.width = (it.direcao === "h" ? it.comprimento : esp) + "%";
        div.style.height = (it.direcao === "h" ? esp : it.comprimento) + "%";
        div.style.zIndex = "1";
        div.title = it.nome || "corredor";
        div.dataset.sala = it.nome || "corredor";
        camada.appendChild(div);
    });
}

function desenharSalasPrimeiroAndar() {

    const wrapper = document.querySelector(".mapa-wrapper");

    if (!wrapper) return;

    const antiga = wrapper.querySelector(".camada-salas");
    if (antiga) antiga.remove();

    const camada = document.createElement("div");
    camada.className = "camada-salas";
    wrapper.appendChild(camada);

    salasPrimeiroAndar.forEach((sala, indiceOriginal) => {
        try {
          const saved = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}');
          const id = 'corredor-original-primeiro-' + indiceOriginal;
          const edit = (saved.corredor || []).find(it => it.id === id);
          if (edit && edit._deleted) return;
          if (edit && edit._editedLocal) sala = {...sala, nome:edit.nome, x:edit.x, y:edit.y,
            w:edit.direcao === 'h' ? edit.comprimento : (Number.isFinite(edit.espessura) ? edit.espessura : 1.2),
            h:edit.direcao === 'v' ? edit.comprimento : (Number.isFinite(edit.espessura) ? edit.espessura : 1.2)};
        } catch (_) { /* dados locais inválidos não devem interromper o mapa */ }

        const div = document.createElement("div");

        div.className = `sala-mapa sala-${sala.cor}`;

        div.style.left = sala.x + "%";
        div.style.top = sala.y + "%";
        div.style.width = sala.w + "%";
        div.style.height = sala.h + "%";

        div.title = sala.nome;
        div.dataset.sala = sala.nome;
        div.style.zIndex =
            sala.cor === "escura"
            ? "1"
            : "2";

        // Remover bordas específicas (mesma lógica usada no térreo,
        // em quadradinhos_terreo.js)
        if (sala.semBorda) {

            if (sala.semBorda.includes("cima")) {
                div.style.borderTop = "none";
            }

            if (sala.semBorda.includes("direita")) {
                div.style.borderRight = "none";
            }

            if (sala.semBorda.includes("baixo")) {
                div.style.borderBottom = "none";
            }

            if (sala.semBorda.includes("esquerda")) {
                div.style.borderLeft = "none";
            }
        }

        // Inverter horizontalmente (espelhar) o quadradinho, ex: a escada
        if (sala.inverterHorizontalmente) {
            div.style.transform = "scaleX(-1)";
        }

        camada.appendChild(div);

    });

    desenharCorredoresLocaisPrimeiroAndar(camada);

    // Reaplica os destaques (salas roxas) que já estiverem ativos, já que os quadradinhos acabaram de ser recriados do zero.
    if (typeof window.reaplicarDestaques === "function") {
        window.reaplicarDestaques();
    }

}

document.addEventListener("DOMContentLoaded", desenharSalasPrimeiroAndar);

// Outra aba do navegador alterou corredores/paredes no modo administrativo.
window.addEventListener('storage', e => { if (!e.key || e.key === 'ifm-admin-map-elements') desenharSalasPrimeiroAndar(); });

window.addEventListener("resize", desenharSalasPrimeiroAndar);

// Sala renomeada no modo administrativo: troca o nome antigo pelo novo (ver pesquisa.js).
if (typeof ifmAplicarRenomeios === "function") ifmAplicarRenomeios(salasPrimeiroAndar);

// Posições salvas no modo administrativo (salas criadas/editadas): ver pesquisa.js.
if (typeof ifmAplicarPosicoes === "function") ifmAplicarPosicoes(salasPrimeiroAndar, "primSq");

window.IFMAdminSource = window.IFMAdminSource || {};
window.IFMAdminSource.salasPrimeiroAndar = salasPrimeiroAndar;
