// Desenha "paredes" (traços pretos finos) em cima do mapa do 1º andar.
// Posições em % relativas ao ".mapa-wrapper" (mapa em pé). Em telas
// grandes quem gira é o .mapa-wrapper inteiro (via CSS, em
// tamanho_mapa_primeiro_andar.css) — imagem, quadradinhos, paredes e
// botões verdes juntos — então uma lista só já serve para os dois
// casos, sem precisar de uma segunda versão "girada".
const paredesPrimeiroAndar = [
   { x: 13, y: 1, comprimento: 90, direcao: "v" },
   { x: 58.63, y: 46.65, comprimento: 36.6, direcao: "v" },
];
function desenharParedesPrimeiroAndar() {

    const wrapper = document.querySelector(".mapa-wrapper");

    if (!wrapper) return;

    // Remove a camada de uma execução anterior antes de desenhar de
    // novo (esta função também roda a cada "resize", ver o listener
    // no fim do arquivo).
    const antiga = wrapper.querySelector(".camada-paredes");
    if (antiga) antiga.remove();

    const camada = document.createElement("div");
    camada.className = "camada-paredes";
    wrapper.appendChild(camada);

    paredesPrimeiroAndar.forEach((parede, indiceOriginal) => {
        try {
          const saved = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}');
          const edit = (saved.parede || []).find(it => it.id === 'parede-original-primeiro-' + indiceOriginal);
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
  (data.parede || []).filter(it => it && it.origem !== 'original' && !it._deleted && it.andar === 'primeiro' && !it.popup).forEach(it => {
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

const _ifmOriginaldesenharParedesPrimeiroAndar = desenharParedesPrimeiroAndar;
desenharParedesPrimeiroAndar = function() { _ifmOriginaldesenharParedesPrimeiroAndar(); desenharElementosAdministrativosLocais(); };
window.addEventListener('storage', desenharElementosAdministrativosLocais);
window.addEventListener('pageshow', desenharElementosAdministrativosLocais);
document.addEventListener("DOMContentLoaded", desenharParedesPrimeiroAndar);

window.addEventListener("resize", desenharParedesPrimeiroAndar);
