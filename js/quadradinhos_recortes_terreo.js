// Quadradinhos (salas/corredores) dentro das fotos que abrem nos pop-ups dos recortes do térreo (biblioteca, quadra, etc).
// x - move para direita/esquerda, y - cima/baixo, w - largura, h - altura dos quadradinhos
// cor: "clara" = sala | "escura" = corredor.

const quadradinhosDosPopups = {

    "imagens/biblioteca.png": [
      { nome: "corredor", x: 30.5, y: 32, w: 70, h: 68, cor: "escura" },
       { nome: "biblioteca", x: 30.5, y: 32, w: 70, h: 68, cor: "clara" },
        { nome: "Livros Fora do Sistema", x: 30.5, y: 32, w: 19, h: 9, cor: "clara"},
        { nome: "Livros Fora do Sistema", x: 30.5, y: 40.8, w: 19, h: 9, cor: "clara"},
        { nome: "Sala de Estudos", x: 30.5, y: 49.6, w: 19, h: 9, cor: "clara"},
        { nome: "Sala de Repouso dos Terceirizados", x: 0, y: 1, w: 57, h: 9.8, cor: "clara"},
    ],

    "imagens/quadra.png": [
      { nome: "borda da piscina", x: 0, y: 13.5, w: 49.2, h: 72.5, cor: "escura" },
      { nome: "piscina", x: 6.75, y: 25.255, w: 35, h: 50.2, cor: "clara" },
      { nome: "corredor do meio", x: 48.4, y: 22, w: 17, h: 57.5, cor: "escura" },
      { nome: "dispensa da quadra", x: 49, y: 27.8, w: 15.7, h: 16, cor: "clara" },
      { nome: "Vestuário Masculino", x: 49, y: 57.5, w: 15.7, h: 16, cor: "clara" },
      { nome: "Vestuário Feminino", x: 49, y: 43.1, w: 15.7, h: 15.3, cor: "clara" },
      { nome: "corredor da quadra", x: 64.7, y: 2, w: 35.2, h: 97, cor: "escura" },
      { nome: "Quadra Poliesportiva", x: 71.1, y: 2, w: 28.9, h: 83.5, cor: "clara" },
    ],

    "imagens/cineteatro.png": [
     { nome: "corredor", x: 0.5, y: 0, w: 78.8, h: 86.27, cor: "escura" },
     { nome: "corredor", x: 8, y: 88, w: 83.3, h: 12, cor: "escura" },
     { nome: "corredor", x: 8, y: 86.4, w: 91, h: 6.4, cor: "escura" },
     { nome: "Camarim", x: 71.3, y: 86.3, w: 19.77, h: 6.55, cor: "clara", semBorda: ["baixo", "direita"] },
     { nome: "Camarim", x: 91.06, y: 86.3, w: 8, h: 6.6, cor: "clara", semBorda: ["esquerda"] },
     { nome: "Camarim", x: 71.3, y: 92.8348024, w: 20.05, h: 7.15, cor: "clara", semBorda: ["cima"] },
     { nome: "Cine Teatro", x: 8, y: 0, w: 63.6, h: 100, cor: "clara" },
     { nome: "Cabine de Controle", x: 20, y: 10, w: 39, h: 9, cor: "clara" },
    ],

    "imagens/hall.png": [
        { nome: "corredor", x: 0, y: 0, w: 100, h: 100, cor: "escura" },
        { nome: "Escada", x: 35, y: 45.6, w: 17.82, h: 12.2, cor: "escada" },
        { nome: "Espaço Infantil", x: 35.32, y: 58, w: 17.35, h: 7.35, cor: "clara" },
        { nome: "Banheiro Masculino e Acessível", x: 35, y: 0, w: 16.5, h: 15.4, cor: "clara" },
        { nome: "E - Games", x: 51.25, y: 0, w: 22.5, h: 15.4, cor: "clara" },
        { nome: "Serviço Social", x: 78.2, y: 15.16, w: 21.85, h: 10.33, cor: "clara" },
        { nome: "Sala dos Professores", x: 78.2, y: 25.2, w: 21.85, h: 10.3, cor: "clara" },
        { nome: "Protocolo com almoxarifado", x: 78.2, y: 35.3, w: 21.85, h: 10.4, cor: "clara" },
        { nome: "CAE", x: 73.5, y: 0, w: 26.55, h: 15.4, cor: "clara" },
        { nome: "DRCA/Controle Acadêmico", x: 78.2, y: 56.7, w: 21.85, h: 10.37, cor: "clara" },
        { nome: "Departamento de Ensino/Setor Pedagógico/DERI/DRPPGI", x: 78.2, y: 66.85, w: 21.85, h: 18.2, cor: "clara" },
        { nome: "Almoxarifado de Material de Expediente", x: 73.5, y: 84.8, w: 26.55, h: 15.4, cor: "clara" },
        { nome: "Banheiro Feminino e Acessível", x: 35, y: 84.8, w: 16.6, h: 15.4, cor: "clara" },
        { nome: "Gabinete da Diretoria", x: 51.25, y: 84.8, w: 22.5, h: 15.4, cor: "clara" },
    ],

    "imagens/cantina.png": [
        {nome: "corredor", x: 0, y: 0, w: 100, h: 100, cor: "escura" },
        { nome: "Banheiro Feminino com Chuveiro e Acessível", x: 8.9, y: 4.2, w: 21, h: 18, cor: "clara" },
        { nome: "Banheiro Masculino com Chuveiro e Acessível", x: 69.4, y: 4.2, w: 21, h: 18, cor: "clara" },
        { nome: "Cantina", x: 29.63, y: 4.2, w: 40.05, h: 18, cor: "clara" },
        { nome: "IFCast", x: 0, y: 60.2, w: 26.3, h: 12.52, cor: "clara" },
        { nome: "Incubadora", x: 0, y: 72.58, w: 26.3, h: 12.6, cor: "clara" },
        { nome: "AEE/NAPNE", x: 73.75, y: 60.2, w: 26.4, h: 25, cor: "clara" },
        { nome: "Sala de Línguas", x: 0, y: 85, w: 50.3, h: 11, cor: "clara" },
        { nome: "Sala de Robótica", x: 49.95, y: 85, w: 50.18, h: 11, cor: "clara" },
    ],

    "imagens/refeitorio.png": [
      { nome: "Refeitório", x: 18, y: 0, w: 81, h: 100, cor: "clara" },
      { nome: "corredor", x: 2, y: 0, w: 97, h: 99.95, cor: "escura" },
      { nome: "Cozinha", x: 60.36, y: 40.83, w: 38.64, h: 43.1, cor: "clara" },
      { nome: "Dispensa do Refeitório", x: 60.36, y: 83.33, w: 29, h: 16.67, cor: "clara" },
      { nome: "Nutricionista", x: 39.55, y: 55, w: 21.2, h: 13.9, cor: "clara" },
      { nome: "Sala dos Funcionários", x: 46.39, y: 68.33, w: 14.4, h: 31.67, cor: "clara" },
      { nome: "Vestuário Feminino", x: 18, y: 68.33, w: 29, h: 15.6, cor: "clara", grupo: "refeitorio" },
      { nome: "Vestuário Masculino", x: 18, y: 83.33, w: 29, h: 16.67, cor: "clara", grupo: "refeitorio" },
      { nome: "DML", x: 88.6, y: 83.33, w: 10.4, h: 16.67, cor: "clara" },
    //{ nome: "Banheiro Acessível F/M", x: 30.8, y: 91.2, w: 4, h: 2.03, cor: "clara" },
    //{ nome: "Banheiro Masculino", x: 30.8, y: 91.2, w: 4, h: 2.03, cor: "clara" },
    //{ nome: "Banheiro Feminino", x: 30.8, y: 91.2, w: 4, h: 2.03, cor: "clara" },
    ],

    "imagens/blocoAeB.png": [
      { nome: "corredor A", x: 0, y: 1.3, w: 35.9, h: 98.104, cor: "escura" },
      { nome: "Laboratório de Máquinas Elétricas", x: 9.7, y: 1.3, w: 26.65, h: 9.22, cor: "clara" },
      { nome: "Laboratório de Medidas Elétricas", x: 9.7, y: 10.4, w: 26.65, h: 9.43, cor: "clara" },
      { nome: "Laboratório de Física e Eletrônica", x: 9.7, y: 19.7, w: 26.65, h: 9.4, cor: "clara" },
      { nome: "Laboratório de Informática (Superior)", x: 9.7, y: 28.8, w: 26.65, h: 9.6, cor: "clara" },
      { nome: "Fábrica de Inovações", x: 9.7, y: 38.2, w: 26.65, h: 8.98, cor: "clara" },
      { nome: "corredor AB", x: 0, y: 47.2, w: 90, h: 6.12, cor: "escura" },
      { nome: "Laboratório de Química", x: 9.7, y: 53.3, w: 26.65, h: 9.34, cor: "clara" },
      { nome: "Laboratório de Biologia", x: 9.7, y: 62.5, w: 26.65, h: 9.34, cor: "clara" },
      { nome: "Laboratório de Desenho Técnico", x: 9.7, y: 71.7, w: 26.65, h: 9.35, cor: "clara" },
      { nome: "Laboratório de Informática", x: 9.7, y: 80.9, w: 26.65, h: 9.35, cor: "clara" },
      { nome: "Laboratório de Informática", x: 9.7, y: 90.1, w: 26.65, h: 9.3, cor: "clara" },
      { nome: "corredor B", x: 64.9, y: 4.4, w: 35, h: 92.4, cor: "escura" },
      { nome: "Sala 46", x: 64.9, y: 4.4, w: 26.65, h: 9.4, cor: "clara" },
      { nome: "Sala 47", x: 64.9, y: 13.7, w: 26.65, h: 9.32, cor: "clara" },
      { nome: "Sala 48", x: 64.9, y: 22.8, w: 26.65, h: 9.32, cor: "clara" },
      { nome: "Sala 49", x: 64.9, y: 32, w: 26.65, h: 8.7, cor: "clara" },
      { nome: "Banheiro Masculino e Acessível", x: 64.9, y: 40.58, w: 26.65, h: 6.6, cor: "clara" },
      { nome: "Banheiro Feminino e Acessível", x: 64.9, y: 53.3, w: 26.65, h: 6.6, cor: "clara" },
      { nome: "Sala 50", x: 64.9, y: 59.7, w: 26.65, h: 9.46, cor: "clara" },
      { nome: "Sala 51", x: 64.9, y: 69, w: 26.65, h: 9.4, cor: "clara" },
      { nome: "Sala 52", x: 64.9, y: 78.2, w: 26.65, h: 9.4, cor: "clara" },
      { nome: "Sala 53", x: 64.9, y: 87.4, w: 26.65, h: 9.5, cor: "clara" },
      
    ],

    "imagens/blocoCeD.png": [
      { nome: "corredor C", x: 0, y: 0, w: 37.5, h: 92.4, cor: "escura" },
      { nome: "Laboratório de Produção Mecânica", x: 9.855, y: 0, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "SAA", x: 9.855, y: 11.89, w: 28.08, h: 12.11, cor: "clara" },
      { nome: "Laboratório de Soldagem", x: 9.855, y: 23.85, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "Banheiro Masculino e Acessível", x: 9.855, y: 35.74, w: 28.08, h: 6.9, cor: "clara" },
      { nome: "corredor CD", x: 32.91, y: 42.64, w: 46.57, h: 7.32, cor: "escura" },
      { nome: "Banheiro Feminino e Acessível", x: 9.855, y: 49.94, w: 28.08, h: 7.01, cor: "clara" },
      { nome: "Sala 58", x: 9.855, y: 56.72, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "Sala 59", x: 9.855, y: 68.5, w: 28.08, h: 12.12, cor: "clara" },
      { nome: "Sala 60", x: 9.855, y: 80.45, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "corredor D", x: 53.24, y: 3.51, w: 38.1, h: 75.28, cor: "escura" },
      { nome: "Laboratório de Informática", x: 63.925, y: 3.51, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "Laboratório de Informática", x: 63.925, y: 15.23, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "Laboratório de Informática", x: 63.925, y: 26.95, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "SAA", x: 63.925, y: 43.73, w: 14.21, h: 11.26, cor: "clara" },
      { nome: "Almoxarifado", x: 77.79, y: 43.73, w: 14.1, h: 3.79, cor: "clara" },
      { nome: "Circulação/Instrumental/Pesagem/Sala Quente", x: 77.79, y: 47.41, w: 6.35, h: 7.59, cor: "clara" },
      { nome: "Circulação/Instrumental/Pesagem/Sala Quente", x: 83.82, y: 47.41, w: 8.1, h: 3.68, cor: "clara" },
      { nome: "Circulação/Instrumental/Pesagem/Sala Quente", x: 83.82, y: 50.97, w: 4.2, h: 4.02, cor: "clara" },
      { nome: "Circulação/Instrumental/Pesagem/Sala Quente", x: 87.73, y: 50.97, w: 4.2, h: 4.02, cor: "clara" },
      { nome: "Laboratório de Química", x: 63.925, y: 54.82, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "Laboratório de Meio Ambiente", x: 63.925, y: 66.71, w: 28.08, h: 12.07, cor: "clara" },
      { nome: "Sala 2 sem dados", x: 70.595, y: 90.27, w: 28.88, h: 9.19, cor: "clara" },
    ],
};

// Desenha os quadradinhos da foto aberta no pop-up
function desenharQuadradinhosDoPopup(imagemSrc) {

    // Wrapper só da <img> (sem o padding do .popup-conteudo), para os
    // quadradinhos em % ficarem alinhados com a foto em qualquer tela.
    const popupImagemWrapper = document.querySelector(".popup-imagem-wrapper");
    if (!popupImagemWrapper) return;

    // remove os quadradinhos da foto anterior
    const antiga = popupImagemWrapper.querySelector(".camada-salas-popup");
    if (antiga) antiga.remove();

    const lista = quadradinhosDosPopups[imagemSrc];
    if (!lista || lista.length === 0) return;

    const camada = document.createElement("div");
    camada.className = "camada-salas-popup";
    camada.style.position = "absolute";
    camada.style.inset = "0";
    camada.style.zIndex = "5"; // fica acima da foto, abaixo dos botões-popup (z-index 10000)
    camada.style.pointerEvents = "none";

    // Corredores criados/editados na área administrativa (chave 'ifm-admin-map-elements').
    let salvos = [];
    try {
        salvos = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}').corredor || [];
    } catch (_) { /* dados locais inválidos não devem interromper o mapa */ }

    // Retângulo de um corredor editado: comprimento/espessura/direção viram w/h.
    const retanguloDoCorredorSalvo = edit => {
        const esp = Number.isFinite(edit.espessura) ? edit.espessura : 1.2;
        return { x: edit.x, y: edit.y, w: edit.direcao === "h" ? edit.comprimento : esp, h: edit.direcao === "v" ? edit.comprimento : esp };
    };

    // Corredores novos vêm primeiro, para ficarem por baixo das salas (como os originais, que
    // ficam antes das salas no arquivo).
    const novos = salvos
        .filter(it => it && it.origem !== "original" && !it._deleted && it.popup === imagemSrc)
        .map(it => ({ nome: it.nome || "corredor", cor: "escura", ...retanguloDoCorredorSalvo(it) }));

    const itens = novos.concat(lista.filter(sala => {
        // Corredor original deletado no editor: deixa de ser desenhado.
        if (!sala || sala.cor !== "escura" || sala._ifmIdx === undefined) return true;
        const edit = salvos.find(it => it && it.id === "corredor-original-popup-" + imagemSrc + "-" + sala._ifmIdx);
        return !(edit && edit._deleted);
    }).map(sala => {
        // Corredor original editado: troca nome e medidas pelas salvas.
        if (!sala || sala.cor !== "escura" || sala._ifmIdx === undefined) return sala;
        const edit = salvos.find(it => it && it.id === "corredor-original-popup-" + imagemSrc + "-" + sala._ifmIdx);
        if (edit && edit._editedLocal) return { ...sala, nome: edit.nome || sala.nome, ...retanguloDoCorredorSalvo(edit) };
        return sala;
    }));

    itens.forEach(sala => {

        const div = document.createElement("div");

        // Mesmas classes do mapa grande, para o destaque roxo
        // (destaque_quadradinho_sala.css) funcionar aqui também.
        div.className = `sala-mapa sala-${sala.cor}`;

        div.style.position = "absolute";
        div.style.boxSizing = "border-box";
        div.style.pointerEvents = "none";
        div.style.left = sala.x + "%";
        div.style.top = sala.y + "%";
        div.style.width = sala.w + "%";
        div.style.height = sala.h + "%";
        div.title = sala.nome || "";

        // Precisa ser igual ao nome usado em pesquisa.js
        if (sala.nome) {
            div.dataset.sala = sala.nome;
        }

        if (sala.cor === "escura") {
            div.style.background = "#e7e693";
            div.style.border = "none";
        } else if (sala.cor === "escada") {
            // background/border ficam por conta da classe .sala-escada no CSS
        } else {
            div.style.background = "#faf8c0";
            div.style.border = "1px solid #111";
        }
        if (sala.nome) {
            div.dataset.sala = sala.nome;
        }
        if (sala.grupo) div.dataset.grupo = sala.grupo;   // <- nova
        // Remover bordas específicas (aceita string única, ex:
        // "direita", ou lista, ex: ["cima", "direita"])
        if (sala.semBorda) {
            const bordasSemBorda = Array.isArray(sala.semBorda)
                ? sala.semBorda
                : [sala.semBorda];

            if (bordasSemBorda.includes("cima")) {
                div.style.borderTop = "none";
            }
            if (bordasSemBorda.includes("direita")) {
                div.style.borderRight = "none";
            }
            if (bordasSemBorda.includes("baixo")) {
                div.style.borderBottom = "none";
            }
            if (bordasSemBorda.includes("esquerda")) {
                div.style.borderLeft = "none";
            }
        }

        camada.appendChild(div);

    });

    popupImagemWrapper.appendChild(camada);

    // Reaplica destaques (salas roxas) já ativos, pois os quadradinhos
    // acabaram de ser recriados do zero
    if (typeof window.reaplicarDestaques === "function") {
        window.reaplicarDestaques();
    }

}

// Liga o desenho ao clique de cada botão verde do térreo
// (precisa carregar DEPOIS de botoes_verdes_recortes_terreo.js).
// Isolado numa função nomeada para poder ser chamado de novo pelo bloco
// de segurança no fim do index.html — tanto se ESTE arquivo falhar ao
// baixar quanto se botoes_verdes_recortes_terreo.js falhar (nesse caso
// os botões ".ponto-mapa-terreo" não existiam ainda quando este código
// rodou a 1ª vez, então precisa rodar de novo depois que eles forem
// criados pelo retry daquele outro arquivo).
function ligarQuadradinhosPopupsTerreo() {

    const botoes = document.querySelectorAll(".ponto-mapa-terreo");

    botoes.forEach((btn, i) => {

        // Evita ligar o mesmo botão duas vezes (ex.: retry rodando depois
        // de uma 1ª tentativa lenta que também deu certo) — sem isso, um
        // clique passaria a redesenhar os quadradinhos do pop-up mais de
        // uma vez seguida.
        if (btn.dataset.quadradinhosLigado === "1") return;

        const info = botoesparaverpopup.find(item => item && item.imagem === btn.dataset.popupImage);
        if (!info) return;

        btn.addEventListener("click", () => {
            desenharQuadradinhosDoPopup(info.imagem);
        });

        btn.dataset.quadradinhosLigado = "1";

    });

}

document.addEventListener("DOMContentLoaded", ligarQuadradinhosPopupsTerreo);

// Guarda a posição de cada item no arquivo ANTES de qualquer ajuste feito em tempo de execução
// (renomeios/posições abaixo podem inserir ou remover itens e deslocar os índices). É por essa
// posição que a área administrativa identifica os corredores originais dos recortes
// ("corredor-original-popup-<recorte>-<posição>").
Object.keys(quadradinhosDosPopups).forEach(chave => {
    (quadradinhosDosPopups[chave] || []).forEach((item, i) => { if (item && typeof item === "object") item._ifmIdx = i; });
});

// Sala renomeada no modo administrativo: troca o nome antigo pelo novo (ver pesquisa.js).
if (typeof ifmAplicarRenomeios === "function") ifmAplicarRenomeios(quadradinhosDosPopups);

// Posições salvas no modo administrativo (salas criadas/editadas): ver pesquisa.js.
if (typeof ifmAplicarPosicoes === "function") ifmAplicarPosicoes(quadradinhosDosPopups, "popupSq");

window.IFMAdminSource = window.IFMAdminSource || {};
window.IFMAdminSource.quadradinhosDosPopups = quadradinhosDosPopups;
