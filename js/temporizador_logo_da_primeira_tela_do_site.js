// Tela de abertura (logo): fica visível por TEMPO_LOGO_MS e depois some
// com fade. Para mudar a duração, troque o número abaixo (ms).
const TEMPO_LOGO_MS = 2700;

document.addEventListener('DOMContentLoaded', () => {
    const telaLogo = document.querySelector('.tela-logo');
    if (!telaLogo) return;

    // Em pré-carregamentos (ex.: resultado de busca do Google), o Chrome
    // roda este script em segundo plano antes da pessoa abrir a página de
    // verdade. Se isso acontecer, espera o evento "prerenderingchange"
    // (ativação real) antes de iniciar a tela de logo.
    if (document.prerendering) {
        document.addEventListener('prerenderingchange', iniciarTelaLogo, { once: true });
        return;
    }

    iniciarTelaLogo();

    function iniciarTelaLogo() {
        // A logo só aparece uma vez por sessão do navegador (sessionStorage),
        // para não reaparecer a cada reload (ex.: ao sair do modo escuro ou
        // voltar da pesquisa para o térreo).
        let jaMostrouNestaSessao = false;
        try {
            jaMostrouNestaSessao = sessionStorage.getItem('logoJaMostrada') === 'sim';
        } catch (e) {
            // sessionStorage bloqueado (ex.: modo privado): melhor mostrar a
            // logo do que travar o site.
        }

        if (jaMostrouNestaSessao) {
            telaLogo.style.display = 'none';
            return;
        }

        try {
            sessionStorage.setItem('logoJaMostrada', 'sim');
        } catch (e) {
            // se não der pra salvar, a logo pode reaparecer em recargas
        }

        document.body.classList.add('tela-logo-ativa');

        function esconderTelaLogo() {
            telaLogo.style.transition = 'opacity 1s ease';
            telaLogo.style.opacity = '0';

            setTimeout(() => {
                telaLogo.style.display = 'none';
                document.body.classList.remove('tela-logo-ativa');
            }, 1000);
        }

        const fadeTimeout = setTimeout(esconderTelaLogo, TEMPO_LOGO_MS);

        // Esconde imediatamente (sem fade) se clicar na tela da logo
        telaLogo.addEventListener('click', () => {
            clearTimeout(fadeTimeout);
            telaLogo.style.display = 'none';
            document.body.classList.remove('tela-logo-ativa');
        });
    }
});
