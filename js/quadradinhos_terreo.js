const salasTerreo = [
    // corredores maiores
    { nome: "corredor que leva até a quadra", x: 73.3, y: 21, w: 2.2, h: 44, cor: "escura" },
    { nome: "corredor central que liga todo o campus", x: 17, y: 64.8, w: 75, h: 2.6, cor: "escura" },
    { nome: "corredor que vai do cineteatro até o bloco A", x: 12, y: 78.5, w: 40, h: 2.6, cor: "escura" },

    // quadra
    { nome: "corredor 12", x: 26.5, y: 5.57, w: 28, h: 15, cor: "escura" },
    { nome: "corredor 13", x: 52, y: 8.1, w: 12, h: 10.4, cor: "escura" },
    { nome: "corredor 14", x: 62, y: 2.15, w: 19.97, h: 21, cor: "escura" },
    { nome: "piscina", x: 30.5, y: 8.87, w: 19, h: 8.5, cor: "clara" },
    { nome: "Dispensa da Quadra", x: 55, y: 9, w: 6.3, h: 3, cor: "clara" },
    { nome: "Vestuário Feminino", x: 55, y: 11.8, w: 6.3, h: 3, cor: "clara" },
    { nome: "Vestuário Masculino", x: 55, y: 14.6, w: 6.3, h: 3, cor: "clara" },
    { nome: "Quadra Poliesportiva", x: 64.8, y: 2.1, w: 17.27, h: 18.7, cor: "clara" },

    // bloco D e local perto
    { nome: "corredor 10", x: 87.5, y: 51, w: 8.14, h: 26.45, cor: "escura" },
    { nome: "Laboratório de Informática", x: 89.5, y: 51, w: 6.24, h: 4.2, cor: "clara" },
    { nome: "Laboratório de Informática", x: 89.5, y: 55, w: 6.24, h: 4.2, cor: "clara" },
    { nome: "Laboratório de Informática", x: 89.5, y: 59.03, w: 6.24, h: 4.2, cor: "clara" },
    { nome: "SAA", x: 89.5, y: 65.1, w: 3.17, h: 4.3, cor: "clara" },
    { nome: "Almoxarifado", x: 92.47, y: 65.1, w: 3.28, h: 1.5, cor: "clara" },
    { nome: "Circulação/Instrumental/Pesagem/Sala Quente", x: 92.47, y: 66.45, w: 1.33, h: 3, cor: "clara" },
    { nome: "Circulação/Instrumental/Pesagem/Sala Quente", x: 93.58, y: 66.45, w: 2.18, h: 1.4, cor: "clara" },
    { nome: "Circulação/Instrumental/Pesagem/Sala Quente", x: 93.58, y: 67.7, w: 1.2, h: 1.7, cor: "clara" },
    { nome: "Circulação/Instrumental/Pesagem/Sala Quente", x: 94.6, y: 67.7, w: 1.15, h: 1.7, cor: "clara" },
    { nome: "Laboratório de Química", x: 89.5, y: 69.2, w: 6.24, h: 4.21, cor: "clara" },
    { nome: "Laboratório de Meio Ambiente", x: 89.5, y: 73.25, w: 6.24, h: 4.2, cor: "clara" },
    { nome: "Sala 2 sem dados", x: 91.4, y: 82, w: 6, h: 3.2, cor: "clara" },

    // bloco C
    { nome: "corredor 9", x: 76.8, y: 49.64, w: 8.1, h: 33.22, cor: "escura" },
    { nome: "Laboratório de Produção Mecânica", x: 78.7, y: 49.64, w: 6.2, h: 4.165, cor: "clara" },
    { nome: "SAA", x: 78.7, y: 53.6, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Laboratório de Soldagem", x: 78.7, y: 57.7, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Banheiro Masculino e Acessível", x: 78.7, y: 61.8, w: 6.2, h: 3, cor: "clara" },
    { nome: "Banheiro Feminino e Acessível", x: 78.7, y: 67.41, w: 6.2, h: 3, cor: "clara" },
    { nome: "Sala 58", x: 78.7, y: 70.24, w: 6.2, h: 4.45, cor: "clara" },
    { nome: "Sala 59", x: 78.7, y: 74.5, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Sala 60", x: 78.7, y: 78.5, w: 6.2, h: 4.35, cor: "clara" },

    // bloco B
    { nome: "corredor 8", x: 62.4, y: 45.38, w: 8, h: 41.74, cor: "escura" },
    { nome: "Sala 46", x: 62.4, y: 45.38, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Sala 47", x: 62.4, y: 49.46, w: 6.2, h: 4.25, cor: "clara" },
    { nome: "Sala 48", x: 62.4, y: 53.53, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Sala 49", x: 62.4, y: 57.63, w: 6.2, h: 4.33, cor: "clara" },
    { nome: "Banheiro Masculino e Acessível", x: 62.4, y: 61.7, w: 6.2, h: 3.1, cor: "clara" },
    { nome: "Banheiro Feminino e Acessível", x: 62.4, y: 67.4, w: 6.2, h: 3.3, cor: "clara" },
    { nome: "Sala 50", x: 62.4, y: 70.5, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Sala 51", x: 62.4, y: 74.6, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Sala 52", x: 62.4, y: 78.7, w: 6.2, h: 4.35, cor: "clara" },
    { nome: "Sala 53", x: 62.4, y: 82.8, w: 6.2, h: 4.33, cor: "clara" },

    // bloco A
    { nome: "corredor 7", x: 47, y: 44, w: 8.3, h: 44.26, cor: "escura" },
    { nome: "Laboratório de Máquinas Elétricas", x: 49.153, y: 44, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Laboratório de Medidas Elétricas", x: 49.153, y: 48.1, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Laboratório de Física e Eletrônica", x: 49.153, y: 52.18, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Laboratório de Informática (Superior)", x: 49.153, y: 56.3, w: 6.2, h: 4.4, cor: "clara" },
    { nome: "Fábrica de Inovações", x: 49.153, y: 60.45, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Laboratório de Química", x: 49.153, y: 67.4, w: 6.2, h: 4.37, cor: "clara" },
    { nome: "Laboratório de Biologia", x: 49.153, y: 71.6, w: 6.2, h: 4.45, cor: "clara" },
    { nome: "Laboratório de Desenho Técnico", x: 49.153, y: 75.77, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Laboratório de Informática", x: 49.153, y: 79.86, w: 6.2, h: 4.3, cor: "clara" },
    { nome: "Laboratório de Informática", x: 49.153, y: 83.95, w: 6.2, h: 4.3, cor: "clara" },

    // locais entre cantina e refeitório
    { nome: "corredor 6", x: 28, y: 53.4, w: 13.5, h: 39.652, cor: "escura" },
    { nome: "Banheiro Feminino com Chuveiro e Acessível", x: 29.76, y: 54.6, w: 2.85, h: 3.5, cor: "clara" },
    { nome: "Banheiro Masculino com Chuveiro e Acessível", x: 36.88, y: 54.6, w: 2.85, h: 3.5, cor: "clara" },
    { nome: "Cantina", x: 32.34, y: 54.6, w: 4.75, h: 3.5, cor: "clara" },
    { nome: "IFCast", x: 27.95, y: 68.6, w: 3.7, h: 3.2, cor: "clara" },
    { nome: "Incubadora", x: 27.95, y: 71.65, w: 3.7, h: 3.13, cor: "clara" },
    { nome: "AEE/NAPNE", x: 37.9, y: 68.6, w: 3.7, h: 6.16, cor: "clara" },
    { nome: "Sala de Línguas", x: 27.95, y: 74.6, w: 6.9, h: 2.78, cor: "clara" },
    { nome: "Sala de Robótica", x: 34.67, y: 74.6, w: 6.93, h: 2.78, cor: "clara" },
    { nome: "Refeitório", x: 30.8, y: 81.1, w: 10.9, h: 12, cor: "clara" },
    { nome: "Cozinha", x: 36.5, y: 86, w: 5.2, h: 5.3, cor: "clara" },
    { nome: "Dispensa do Refeitório", x: 36.5, y: 91.1, w: 4, h: 2, cor: "clara" },
    { nome: "Nutricionista", x: 33.7, y: 87.7, w: 2.97, h: 1.8, cor: "clara" },
    { nome: "Sala dos Funcionários", x: 34.62, y: 89.3, w: 2.05, h: 3.8, cor: "clara" },
    { nome: "Vestuário Feminino", x: 30.8, y: 89.3, w: 4.1, h: 2.01, cor: "clara", grupo: "refeitorio" },
    { nome: "Vestuário Masculino", x: 30.8, y: 91.1, w: 4.1, h: 2, cor: "clara", grupo: "refeitorio" },
    //{ nome: "Banheiro Acessível F/M", x: 30.8, y: 91.2, w: 4, h: 2.03, cor: "clara" },
    //{ nome: "Banheiro Masculino", x: 30.8, y: 91.2, w: 4, h: 2.03, cor: "clara" },
    //{ nome: "Banheiro Feminino", x: 30.8, y: 91.2, w: 4, h: 2.03, cor: "clara" },
    { nome: "DML", x: 40.3, y: 91.1, w: 1.405, h: 2, cor: "clara" },

    // áreas próximas ao hall
    { nome: "Escada", x: 11.2, y: 64.9, w: 3, h: 2.7, cor: "escada" },
    { nome: "Espaço Infantil", x: 11.288, y: 67.65, w: 2.832, h: 1.72, cor: "clara" },
    { nome: "corredor 5", x: 4, y: 54.713, w: 18.8, h: 22.37, cor: "escura" },  
    { nome: "Banheiro Masculino e Acessível", x: 11.3, y:54.713, w: 2.85, h: 3, cor: "clara" },
    { nome: "E - Games", x: 13.93, y:54.713, w: 4.1, h: 3, cor: "clara" },
    { nome: "Serviço Social", x: 19.1, y:57.49, w: 3.7, h: 2.61, cor: "clara" },
    { nome: "Sala dos Professores", x: 19.1, y:59.9, w: 3.7, h: 2.8, cor: "clara" },
    { nome: "Protocolo com almoxarifado", x: 19.1, y:62.5, w: 3.7, h: 2.303, cor: "clara" },
    { nome: "DRCA/Controle Acadêmico", x: 19.1, y:67.4, w: 3.7, h: 2.4, cor: "clara" },
    { nome: "Departamento de Ensino/Setor Pedagógico/DERI/DRPPGI", x: 19.1, y:69.6, w: 3.7, h: 4.7632, cor: "clara" },
    { nome: "Almoxarifado de Material de Expediente", x: 17.79, y:74.2, w: 5, h: 3, cor: "clara" },
    { nome: "Gabinete da Diretoria", x: 13.93, y:74.2, w: 4.1, h: 3, cor: "clara" },
    { nome: "Banheiro Feminino e Acessível", x: 11.3, y:74.2, w: 2.85, h: 3, cor: "clara" },
    { nome: "CAE", x: 17.8, y:54.713, w: 5, h: 3, cor: "clara" },

    // locais da biblioteca e perto
    { nome: "corredor 4", x: 5.55, y: 35.4, w: 9.7, h: 21.34, cor: "escura" },
    { nome: "Biblioteca", x: 5.55, y: 35.4, w: 9.7, h: 16, cor: "clara" },
    { nome: "Livros fora do sistema", x: 5.55, y: 35.4, w: 2.85, h: 2.53, cor: "clara" },
    { nome: "Livros fora do sistema", x: 5.55, y: 37.75, w: 2.85, h: 2.5, cor: "clara" },
    { nome: "Sala de Estudos", x: 5.55, y: 40.06, w: 2.85, h: 2.5, cor: "clara" },
    { nome: "Sala de Repouso dos Terceirizados", x: 1.8, y: 24, w: 8.7, h: 3, cor: "clara" },

    // cineteatro
    { nome: "corredor 3", x: 4, y: 77, w: 12.75, h: 17.7, cor: "escura" },
    { nome: "corredor 3.1", x: 4.1, y: 77, w: 10.05, h: 2, cor: "escura" },
    { nome: "corredor 3.2", x: 5.55, y: 80.7, w: 10, h: 16, cor: "escura" },
    { nome: "Camarim", x: 15.05, y: 94.7, w: 2.53, h: 1.1, cor: "clara", semBorda: ["direita", "baixo"] },
    { nome: "Camarim", x: 15.05, y:95.8, w: 2.52, h: 0.9, cor: "clara", semBorda: ["cima"] },
    { nome: "Camarim", x: 17.54, y:94.7, w: 1.2, h: 1.25, cor: "clara", semBorda: ["esquerda"] },
    { nome: "Cine Teatro", x: 5.55, y: 80.7, w: 9.7, h: 16, cor: "clara" },
    { nome: "Cabine de Controle", x: 7.3, y: 82.3, w: 6, h: 1.8, cor: "clara" },
];

// Garante que ".mapa-wrapper" existe, criando-o se necessário (mesma
// lógica usada em botoes_verdes_recortes_terreo.js, que normalmente é
// quem cria esse elemento). Sem isso, se aquele script falhar ao carregar
// por qualquer motivo (conexão instável, bloqueador de conteúdo, etc.),
// os quadradinhos das salas nunca eram desenhados — silenciosamente e
// sem nova tentativa. (Mesma função de paredes_terreo.js — duplicada de
// propósito, pra este arquivo continuar funcionando sozinho mesmo se
// aquele outro também falhar ao carregar.)
function obterOuCriarMapaWrapperTerreo() {

    let wrapper = document.querySelector(".mapa-wrapper");
    if (wrapper) return wrapper;

    const img = document.querySelector(".mapa");
    if (!img || !img.parentNode) return null;

    wrapper = document.createElement("div");
    wrapper.className = "mapa-wrapper";
    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);

    return wrapper;
}

// Corredores criados na área administrativa: usam as MESMAS classes dos corredores
// do mapa (.sala-mapa .sala-escura: fundo escuro, sem borda), dentro da camada de
// quadradinhos, e por isso ficam atrás das salas, como os demais.
function desenharCorredoresLocaisTerreo(camada) {
    let dados;
    try { dados = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}') || {}; } catch (_) { return; }
    (dados.corredor || []).filter(it => it && it.origem !== 'original' && !it._deleted && it.andar === 'terreo' && !it.popup).forEach(it => {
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

function desenharSalasTerreo() {

    const wrapper = obterOuCriarMapaWrapperTerreo();

    if (!wrapper) return;

    // Remove a camada de uma execução anterior (ex.: retry rodando depois
    // de uma 1ª tentativa lenta que também deu certo) antes de desenhar de
    // novo, em vez de só reaproveitar e acrescentar por cima — mesma
    // lógica de desenharSalasPrimeiroAndar(), em quadradinhos_primeiro_andar.js.
    // Sem isso, rodar esta função duas vezes duplicava cada quadradinho.
    const antiga = wrapper.querySelector(".camada-salas");
    if (antiga) antiga.remove();

    const camada = document.createElement("div");
    camada.className = "camada-salas";
    wrapper.appendChild(camada);

    salasTerreo.forEach((sala, indiceOriginal) => {
        try {
          const saved = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}');
          const id = 'corredor-original-terreo-' + indiceOriginal;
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

        div.dataset.sala = sala.nome;
        if (sala.grupo) div.dataset.grupo = sala.grupo;

        // Remover bordas específicas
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

        camada.appendChild(div);

    });

    desenharCorredoresLocaisTerreo(camada);

}

document.addEventListener("DOMContentLoaded", desenharSalasTerreo);

// Outra aba do navegador alterou corredores/paredes no modo administrativo.
window.addEventListener('storage', e => { if (!e.key || e.key === 'ifm-admin-map-elements') desenharSalasTerreo(); });

// Sala renomeada no modo administrativo: troca o nome antigo pelo novo (ver pesquisa.js).
if (typeof ifmAplicarRenomeios === "function") ifmAplicarRenomeios(salasTerreo);

// Posições salvas no modo administrativo (salas criadas/editadas): ver pesquisa.js.
if (typeof ifmAplicarPosicoes === "function") ifmAplicarPosicoes(salasTerreo, "terreoSq");

window.IFMAdminSource = window.IFMAdminSource || {};
window.IFMAdminSource.salasTerreo = salasTerreo;
