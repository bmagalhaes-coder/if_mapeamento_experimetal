document.addEventListener("DOMContentLoaded", () => {

    inserirBotaoModoEscuro();

    const btn = document.getElementById("btnModoEscuro");

    // Aplica o tema salvo (se a última visita tiver sido no modo escuro)
    if (localStorage.getItem("modoEscuro") === "ativo") {
        ativarModoEscuro();
        if (btn) btn.classList.add("ativo");
    }

    if (btn) {
        btn.addEventListener("click", () => {

            if (localStorage.getItem("modoEscuro") === "ativo") {
                localStorage.setItem("modoEscuro", "desativado");
                desativarModoEscuro();
                btn.classList.remove("ativo");
            } else {
                localStorage.setItem("modoEscuro", "ativo");
                ativarModoEscuro();
                btn.classList.add("ativo");
            }

            // Sem location.reload() de propósito: recarregar tiraria o
            // foco do botão, e o leitor de tela não anunciaria o
            // "desativado". Só a classe muda, o foco fica no botão.

        });
    }

});

// Monta o botão do modo escuro (ícones de sol/lua inclusos) e o coloca
// no lugar do <div id="modo-escuro-slot"> que cada página HTML reserva.
// Assim o ÚNICO lugar onde existe marcação do botão é aqui — quem quiser
// mudar o ícone, o texto do aria-label, etc., mexe só neste arquivo.
function inserirBotaoModoEscuro() {
    const slot = document.getElementById("modo-escuro-slot");
    if (!slot) return;

    // role="switch" + aria-checked (em vez de aria-pressed) porque é
    // um interruptor liga/desliga; o valor inicial (false) é
    // sincronizado com o tema salvo logo abaixo. aria-hidden nos
    // ícones sol/lua evita que o leitor de tela leia os SVGs como
    // "imagem, imagem" — são só enfeite visual.
    slot.outerHTML = `
    <div class="dark-toggle">
        <button id="btnModoEscuro" class="dark-btn" type="button" role="switch" aria-checked="false" aria-label="Modo escuro" title="Modo escuro">
            <span class="dark-btn-track" aria-hidden="true">
                <span class="dark-btn-thumb">
                    <svg class="dark-btn-icon dark-btn-icon-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="1.5" x2="12" y2="4"></line><line x1="12" y1="20" x2="12" y2="22.5"></line><line x1="4.2" y1="4.2" x2="5.9" y2="5.9"></line><line x1="18.1" y1="18.1" x2="19.8" y2="19.8"></line><line x1="1.5" y1="12" x2="4" y2="12"></line><line x1="20" y1="12" x2="22.5" y2="12"></line><line x1="4.2" y1="19.8" x2="5.9" y2="18.1"></line><line x1="18.1" y1="5.9" x2="19.8" y2="4.2"></line></svg>
                    <svg class="dark-btn-icon dark-btn-icon-lua" viewBox="0 0 24 24" fill="currentColor"><path d="M20.8 14.6a8.6 8.6 0 01-11-11 .9.9 0 00-1.2-1.1A10 10 0 1022 15.8a.9.9 0 00-1.2-1.2z"></path></svg>
                </span>
            </span>
        </button>
    </div>`;
}

function ativarModoEscuro() {
    // Todas as cores do tema ficam em css/modo_escuro.css (inclusive a da
    // barra "Pesquisar sala"): estilo inline aqui venceria o CSS.
    document.body.classList.add("modo-escuro");
}

function desativarModoEscuro() {
    document.body.classList.remove("modo-escuro");
}