const paredesTerreo = [
  // hall
    { x: 9.3, y: 54.713, comprimento: 2, direcao: "h" },
    { x: 7.35, y: 54.713, comprimento: 0.65, direcao: "h" },
    { x: 4.01, y: 54.713, comprimento: 2.19, direcao: "h" },
    { x: 4.01, y: 54.713, comprimento: 10.55, direcao: "v" },
    { x: 4.01, y: 67.1, comprimento: 10.1, direcao: "v" },
    { x: 9.3, y: 77.07, comprimento: 2, direcao: "h" },
    { x: 7.35, y: 77.07, comprimento: 0.65, direcao: "h" },
    { x: 4.01, y: 77.07, comprimento: 2.19, direcao: "h" },
    // corredores nas laterais do cine teatro
    { x: 3.95, y: 83.6, comprimento: 11.12, direcao: "v" },
    { x: 3.95, y: 94.715, comprimento: 1.65, direcao: "h" },
    { x: 16.7, y: 83.6, comprimento: 11.12, direcao: "v" },
    // corredores atrás da cantina e da sala de línguas
    { x: 28, y: 53.4, comprimento: 13.55, direcao: "h" },
    { x: 28, y: 78.36, comprimento: 13.5, direcao: "h" },
    // parede pequena ao lado do IFCast e do NAPNE
    { x: 27.95, y: 67.4, comprimento: 1.3, direcao: "v" },
    { x: 41.46, y: 67.4, comprimento: 1.3, direcao: "v" },
];

// Garante que ".mapa-wrapper" existe, criando-o se necessário (mesma
// lógica usada em botoes_verdes_recortes_terreo.js, que normalmente é
// quem cria esse elemento). Sem isso, se aquele script falhar ao carregar
// por qualquer motivo (conexão instável, bloqueador de conteúdo, etc.),
// as paredes nunca eram desenhadas — silenciosamente e sem nova tentativa.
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

function desenharParedesTerreo() {

    const wrapper = obterOuCriarMapaWrapperTerreo();

    if (!wrapper) return;

    // Remove a camada de uma execução anterior (ex.: retry rodando depois
    // de uma 1ª tentativa lenta que também deu certo) antes de desenhar de
    // novo, em vez de só reaproveitar e acrescentar por cima — mesma
    // lógica de desenharParedesPrimeiroAndar(), em paredes_primeiro_andar.js.
    // Sem isso, rodar esta função duas vezes duplicava cada parede.
    const antiga = wrapper.querySelector(".camada-paredes");
    if (antiga) antiga.remove();

    const camada = document.createElement("div");
    camada.className = "camada-paredes";
    wrapper.appendChild(camada);

    paredesTerreo.forEach((parede, indiceOriginal) => {
        try {
          const saved = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}');
          const edit = (saved.parede || []).find(it => it.id === 'parede-original-terreo-' + indiceOriginal);
          if (edit && edit._deleted) return;
          if (edit && edit._editedLocal) parede = {...parede, x:edit.x, y:edit.y, comprimento:edit.comprimento, direcao:edit.direcao};
        } catch (_) { /* dados locais inválidos não devem interromper o mapa */ }

        const div = document.createElement("div");

        const ehHorizontal = parede.direcao === "h";

        div.className = `parede-mapa parede-${ehHorizontal ? "horizontal" : "vertical"}`;

        div.style.left = parede.x + "%";
        div.style.top = parede.y + "%";

        if (ehHorizontal) {
            div.style.width = parede.comprimento + "%";
        } else {
            div.style.height = parede.comprimento + "%";
        }

        camada.appendChild(div);

    });

}

// Paredes criadas na área administrativa: usam as MESMAS classes das paredes do mapa
// (.parede-mapa), dentro da camada-paredes, para terem a mesma finura (borda de 1px).
// Antes eram desenhadas numa camada à parte, com 2px de fundo + borda, e ficavam grossas.
// Corredores criados lá ficam em quadradinhos_*.js (camada de salas).
function desenharElementosAdministrativosLocais() {
  const wrapper = document.querySelector('.mapa-wrapper'); if (!wrapper) return;
  // camada antiga (versão anterior) e paredes locais de um desenho anterior
  const velha = wrapper.querySelector('.camada-elementos-admin'); if (velha) velha.remove();
  wrapper.querySelectorAll('.parede-mapa[data-local="1"]').forEach(el => el.remove());
  const camada = wrapper.querySelector('.camada-paredes'); if (!camada) return;
  let data; try { data = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}') || {}; } catch (_) { data = {}; }
  (data.parede || []).filter(it => it && it.origem !== 'original' && !it._deleted && it.andar === 'terreo' && !it.popup).forEach(it => {
    if (![it.x, it.y, it.comprimento].every(Number.isFinite)) return;
    const horizontal = it.direcao === 'h';
    const d = document.createElement('div');
    d.className = 'parede-mapa parede-' + (horizontal ? 'horizontal' : 'vertical');
    d.dataset.local = '1';
    d.title = it.nome || 'parede';
    d.style.left = it.x + '%';
    d.style.top = it.y + '%';
    if (horizontal) d.style.width = it.comprimento + '%'; else d.style.height = it.comprimento + '%';
    camada.appendChild(d);
  });
}

const _ifmOriginaldesenharParedesTerreo = desenharParedesTerreo;
desenharParedesTerreo = function() { _ifmOriginaldesenharParedesTerreo(); desenharElementosAdministrativosLocais(); };
window.addEventListener('storage', desenharElementosAdministrativosLocais);
window.addEventListener('pageshow', desenharElementosAdministrativosLocais);
document.addEventListener("DOMContentLoaded", desenharParedesTerreo);
