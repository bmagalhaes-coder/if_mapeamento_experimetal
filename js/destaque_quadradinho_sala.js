(function() {
    'use strict';

    // Chave do localStorage: mantém o destaque ao trocar de página
    // (index.html/térreo <-> primeiro_andar.html <-> pesquisa.html),
    // já que cada troca de andar recarrega o JS do zero.
    const CHAVE_STORAGE = 'ifMapeamentoDestaques';

    // Chave separada: guarda qual sala precisa ser ANUNCIADA (pro
    // leitor de tela) assim que a página do mapa de destino terminar
    // de carregar — ver anunciarDestaque()/verificarAnuncioPendente()
    // mais abaixo.
    const CHAVE_STORAGE_ANUNCIO = 'ifMapeamentoAnuncioPendente';

    // Nomes das salas destacadas, carregados do localStorage ao iniciar
    let destaques = [];
    let btnVoltar = null;
    const SALAS_FILHAS = {
        "biblioteca": [
            "sala de estudos",
            "livros fora do sistema",
            "sala de livros fora do sistema"
        ],
        "cine teatro": [
            "Cabine de Controle",
            "Camarim"
        ],
        "CTIC": [
            "Servidor CTIC",
          ],
        "Refeitório": [
            "Cozinha",
            "Dispensa do Refeitório",
            "Nutricionista",
            "Sala dos Funcionários",
            "DML",
            { nome: "Vestuário Feminino",  grupo: "refeitorio" },
            { nome: "Vestuário Masculino", grupo: "refeitorio" }
        ],
    };

    // Normaliza um nome de sala (sem acento/maiúsculas/espaços extras)
    // para comparação, evitando que pequenas diferenças de texto
    // façam a sala não ser encontrada no mapa.
    function normalizarNome(txt) {
        if (!txt) return "";
        // Sala renomeada no modo administrativo: o nome antigo vale como o novo.
        if (typeof window.ifmNomeAtual === 'function') txt = window.ifmNomeAtual(txt);
        return txt
            .toString()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            // trata "/" como espaço, pra "CAPI/SCDP/Balcão Digital"
            // bater com "CAPI/SCDP\nBalcão\nDigital" nos botões do mapa
            .replace(/[\/\\]+/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function carregarDestaquesSalvos() {
        try {
            const bruto = window.localStorage.getItem(CHAVE_STORAGE);
            if (!bruto) return [];
            const lista = JSON.parse(bruto);
            return Array.isArray(lista) ? lista : [];
        } catch (e) {
            return [];
        }
    }

    function salvarDestaquesNoStorage() {
        try {
            window.localStorage.setItem(CHAVE_STORAGE, JSON.stringify(destaques));
        } catch (e) {
            // localStorage bloqueado (modo privado etc.): o destaque não
            // sobrevive à troca de página, mas continua funcionando aqui.
        }
    }

    // Cria o botão "Voltar ao normal" (fixo no canto esquerdo).
    // Não é criado na página de pesquisa, pois lá não existe mapa
    // para "resetar" e o botão ficaria sobreposto à barra de busca.
    function criarBotaoVoltar() {
        if (btnVoltar) return;
        if (paginaAtual() === 'pesquisa.html') return;
        btnVoltar = document.createElement('button');
        btnVoltar.id = 'btnVoltarNormal';
        btnVoltar.textContent = 'Desmarcar salas destacadas';
        btnVoltar.style.position = 'fixed';
        btnVoltar.style.top = '8.3px';
        btnVoltar.style.left = '10px';
        btnVoltar.style.fontSize = '12px';
        btnVoltar.style.zIndex = '1000';
        btnVoltar.style.padding = '8px 8px';
        btnVoltar.style.textAlign = 'center';
        btnVoltar.style.border = 'none';
        btnVoltar.style.borderRadius = '30px';
        btnVoltar.style.backgroundColor = '#6a0dad';
        btnVoltar.style.color = 'white';
        btnVoltar.style.fontWeight = 'bold';
        btnVoltar.style.cursor = 'pointer';
        btnVoltar.style.boxShadow = '0 4px 10px rgba(0,0,0,0.15)';
        btnVoltar.style.transition = 'all 0.3s ease';
        btnVoltar.style.display = 'none';
        btnVoltar.addEventListener('click', limparDestaques);
        document.body.appendChild(btnVoltar);
    }

    // Aplica/remove a classe de destaque em todos os quadradinhos da
    // página atual (mapa grande e quadradinhos dentro dos pop-ups)
    // Versão do SALAS_FILHAS com as chaves normalizadas (sem acento/
    // maiúsculas), montada uma vez, pra comparação bater independente
    // de como a chave foi escrita ali em cima (ex.: "CTIC" x "ctic").
    const SALAS_FILHAS_NORMALIZADO = (function() {
        const mapa = {};
        Object.keys(SALAS_FILHAS).forEach(function(chave) {
            mapa[normalizarNome(chave)] = SALAS_FILHAS[chave];
        });
        return mapa;
    })();

        function aplicarDestaques() {
        const destaquesNormalizados = destaques.map(normalizarNome);
        const nomesDiretos = new Set(destaquesNormalizados);

        // nome da filha -> grupos aceitos (null = qualquer quadradinho com esse nome)
        const filhasViaMae = {};
        destaquesNormalizados.forEach(function(nome) {
            const filhas = SALAS_FILHAS_NORMALIZADO[nome];
            if (!filhas) return;
            filhas.forEach(function(filha) {
                const ehTexto = (typeof filha === 'string');
                const chave = normalizarNome(ehTexto ? filha : filha.nome);
                const grupo = ehTexto ? null : (filha.grupo || null);
                if (!filhasViaMae[chave]) filhasViaMae[chave] = [];
                filhasViaMae[chave].push(grupo);
            });
        });

        const quadradinhos = document.querySelectorAll('.sala-mapa[data-sala]');
        quadradinhos.forEach(function(el) {
            const nomeSala = normalizarNome(el.getAttribute('data-sala'));
            const grupoDoElemento = el.getAttribute('data-grupo');

            let destacar = nomesDiretos.has(nomeSala);
            if (!destacar && filhasViaMae[nomeSala]) {
                destacar = filhasViaMae[nomeSala].some(function(grupo) {
                    return grupo === null || grupo === grupoDoElemento;
                });
            }

            if (destacar) {
                el.classList.add('destaque-roxo');
            } else {
                el.classList.remove('destaque-roxo');
            }
        });
        atualizarVisibilidadeBotao();
                                                       }

    function atualizarVisibilidadeBotao() {
        if (!btnVoltar) return;
        btnVoltar.style.display = (destaques.length > 0) ? 'block' : 'none';
    }

    // Limpa todos os destaques (em todas as páginas, via localStorage)
    function limparDestaques() {
        destaques = [];
        salvarDestaquesNoStorage();
        aplicarDestaques();
    }

    // Fecha modais e popups do térreo
    function fecharTodosPopups() {
        document.querySelectorAll('.modal').forEach(function(modal) {
            modal.remove();
        });
        const popupMapa = document.querySelector('.popup-mapa.ativo');
        if (popupMapa) popupMapa.classList.remove('ativo');
    }

    // Descobre em quais andares uma sala tem quadradinho, usando os
    // dados já carregados dos arquivos de quadradinhos. Usado para
    // levar a pessoa ao andar certo ao clicar em "Destacar no mapa".
    function existeNoTerreo(nomeNormalizado) {
        if (typeof salasTerreo !== 'undefined' && Array.isArray(salasTerreo)) {
            if (salasTerreo.some(function(s) { return normalizarNome(s.nome) === nomeNormalizado; })) {
                return true;
            }
        }

        if (typeof quadradinhosDosPopups !== 'undefined') {
            for (const imagem in quadradinhosDosPopups) {
                const lista = quadradinhosDosPopups[imagem];
                if (Array.isArray(lista) && lista.some(function(s) { return normalizarNome(s.nome) === nomeNormalizado; })) {
                    return true;
                }
            }
        }

        return false;
    }

    function existeNoPrimeiroAndar(nomeNormalizado) {
        return typeof salasPrimeiroAndar !== 'undefined'
            && Array.isArray(salasPrimeiroAndar)
            && salasPrimeiroAndar.some(function(s) { return normalizarNome(s.nome) === nomeNormalizado; });
    }

    // Nome do arquivo HTML da página atual (ex.: "index.html").
    // O mapa do térreo agora mora em index.html (raiz do site), por
    // isso caminhos vazios ("/") e "index.html" contam como a mesma
    // página.
    function paginaAtual() {
        const partes = window.location.pathname.split('/');
        const arquivo = partes[partes.length - 1];
        return arquivo || 'index.html';
    }

    // "do térreo" / "do 1º andar" — usado na frase de anúncio.
    function textoAndarDaPagina(pagina) {
        return pagina === 'primeiro_andar.html' ? 'do 1º andar' : 'do térreo';
    }

    // ------------------------------------------------------------------
    // ANÚNCIO CONTROLADO PARA LEITOR DE TELA (pessoa cega clicando em
    // "Destacar no mapa")
    // ------------------------------------------------------------------
    // Antes, "Destacar no mapa" fechava o modal (ou trocava de andar)
    // sem nenhum controle de foco — o leitor de tela ficava "solto",
    // relendo pedaços do que já tinha lido. Como quem é cego não vê a
    // sala destacada, isso só é útil se a gente FALAR o que mudou: em
    // que mapa a pessoa está agora e onde fica a sala.
    let regiaoAnuncio = null;

    function obterRegiaoAnuncio() {
        if (regiaoAnuncio && document.body.contains(regiaoAnuncio)) return regiaoAnuncio;

        regiaoAnuncio = document.createElement('div');
        regiaoAnuncio.id = 'a11y-anuncio-destaque';
        regiaoAnuncio.setAttribute('role', 'status');
        regiaoAnuncio.setAttribute('aria-live', 'assertive');
        regiaoAnuncio.setAttribute('tabindex', '-1');

        // Escondido visualmente, sem sumir do leitor de tela (mesma
        // receita do ".sr-only" de js/acessibilidade_sr_only.js —
        // aplicada aqui direto via style pra não depender da ordem de
        // carregamento entre os dois arquivos).
        Object.assign(regiaoAnuncio.style, {
            position: 'absolute',
            width: '1px',
            height: '1px',
            padding: '0',
            margin: '-1px',
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)',
            whiteSpace: 'nowrap',
            border: '0'
        });

        document.body.appendChild(regiaoAnuncio);
        return regiaoAnuncio;
    }

    // Fala (via foco + aria-live, os dois juntos pra cobrir mais
    // leitores de tela) só o essencial: em qual mapa a pessoa está e
    // onde fica a sala destacada — a mesma localização que já está no
    // pop-up de dados, sem repetir descrição/equipamentos/horários.
    function anunciarDestaque(nomeSala, pagina) {
        const regiao = obterRegiaoAnuncio();

        let local = '';
        if (typeof dadosSalasNormalizados !== 'undefined' && typeof normalizar === 'function') {
            const dados = dadosSalasNormalizados[normalizar(nomeSala)];
            if (dados && dados.local && dados.local !== '-') local = dados.local;
        }

        let texto = 'Mapa ' + textoAndarDaPagina(pagina) + ' com sala ' + nomeSala + ' destacada.';
        if (local) texto += ' A sala é localizada em ' + local + '.';

        // Limpa e só depois preenche (num quadro seguinte): é o jeito
        // de garantir que o leitor de tela ANUNCIE de novo mesmo que o
        // texto seja igual ao de um destaque anterior — se só
        // trocasse o texto direto, alguns leitores de tela não
        // percebem mudança nenhuma em aria-live.
        regiao.textContent = '';
        requestAnimationFrame(function () {
            regiao.textContent = texto;
            regiao.focus();
        });
    }

    // Roda ao carregar a página do mapa de destino (index.html ou
    // primeiro_andar.html) depois de uma navegação vinda de "Destacar
    // no mapa" feito noutra página (ex.: pesquisa.html). Sem isso, o
    // anúncio de cima só funcionaria quando o destaque acontece na
    // MESMA página — aqui cobre o caso de troca de andar.
    function verificarAnuncioPendente() {
        let bruto;
        try {
            bruto = window.localStorage.getItem(CHAVE_STORAGE_ANUNCIO);
        } catch (e) {
            return;
        }
        if (!bruto) return;

        try {
            window.localStorage.removeItem(CHAVE_STORAGE_ANUNCIO);
        } catch (e) { /* ignora */ }

        let info;
        try {
            info = JSON.parse(bruto);
        } catch (e) {
            return;
        }
        if (!info || !info.sala || !info.pagina) return;
        if (paginaAtual() !== info.pagina) return; // segurança: página errada

        // Espera a página (mapa, quadradinhos etc.) terminar de montar
        // antes de mandar o foco pro anúncio.
        window.addEventListener('load', function () {
            setTimeout(function () {
                anunciarDestaque(info.sala, info.pagina);
            }, 300);
        });
    }

    // Destaca a sala e, se preciso, leva a pessoa para o andar onde
    // essa sala tem quadradinho (se existir nos dois, vai pro Térreo).
    // Usada pelo botão "Destacar no mapa" nos pop-ups e na pesquisa.
    function destacarEIrParaAndar(nomeSala) {
        if (!nomeSala) return;

        const normalizado = normalizarNome(nomeSala);
        const jaDestacada = destaques.some(function(n) {
            return normalizarNome(n) === normalizado;
        });
        if (!jaDestacada) {
            destaques.push(nomeSala);
            salvarDestaquesNoStorage();
        }

        const noTerreo = existeNoTerreo(normalizado);
        const noPrimeiroAndar = existeNoPrimeiroAndar(normalizado);

        let paginaDestino = null;
        if (noTerreo) {
            paginaDestino = 'index.html';
        } else if (noPrimeiroAndar) {
            paginaDestino = 'primeiro_andar.html';
        }

        const atual = paginaAtual();

        if (!paginaDestino) {
            // Sala sem quadradinho em nenhum andar (não tem o que
            // destacar visualmente) — avisa isso, em vez de anunciar
            // um mapa que não foi realmente destacado.
            aplicarDestaques();
            fecharTodosPopups();
            const regiao = obterRegiaoAnuncio();
            regiao.textContent = '';
            requestAnimationFrame(function () {
                regiao.textContent = 'Não há um mapa disponível para destacar a sala ' + nomeSala + '.';
                regiao.focus();
            });
        } else if (atual === paginaDestino) {
            aplicarDestaques();
            fecharTodosPopups();
            // Assume o foco/anúncio agora, no lugar de deixar o leitor
            // de tela "solto" depois que o modal foi removido da tela.
            anunciarDestaque(nomeSala, paginaDestino);
        } else {
            // Guarda o que precisa ser anunciado DEPOIS que a página do
            // andar de destino terminar de carregar (ver
            // verificarAnuncioPendente, chamada no init() dela).
            try {
                window.localStorage.setItem(
                    CHAVE_STORAGE_ANUNCIO,
                    JSON.stringify({ sala: nomeSala, pagina: paginaDestino })
                );
            } catch (e) { /* localStorage bloqueado: sem anúncio pós-navegação, mas a navegação continua normal */ }

            window.location.href = paginaDestino;
        }
    }

    // Adiciona o botão "Destacar" dentro do modal (chamado pelo pesquisa.js
    // depois de criar o modal)
    function adicionarBotaoDestacarAoModal(modalBody, nomeSala) {
        if (!modalBody) return;
        if (modalBody.querySelector('.btn-destacar-mapa')) return;

        const container = document.createElement('div');
        container.style.textAlign = 'center';

        // Sem marginTop: a última ".modal-section" já tem margin-bottom
        // de 25px (ver pesquisa.css), o que já dá espaço suficiente.
        container.style.padding = '0 15px 3px';

        const btn = document.createElement('button');
        btn.className = 'btn-destacar-mapa';
        btn.textContent = '🔦 Destacar no mapa';
        btn.style.backgroundColor = '#6a0dad';
        btn.style.color = 'white';
        btn.style.border = 'none';
        btn.style.borderRadius = '8px';
        btn.style.padding = '10px 20px';
        btn.style.fontWeight = 'bold';
        btn.style.cursor = 'pointer';
        btn.style.transition = 'background 0.2s';
        btn.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
        btn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#7b1fa2';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#6a0dad';
        });
        btn.addEventListener('click', function() {
            destacarEIrParaAndar(nomeSala);
        });

        container.appendChild(btn);
        modalBody.appendChild(container);
    }

    function init() {
        destaques = carregarDestaquesSalvos();
        criarBotaoVoltar();
        aplicarDestaques(); // já aplica destaques vindos de outro andar
        verificarAnuncioPendente(); // anuncia, se veio de "Destacar" noutra página

        window.limparDestaques = limparDestaques;
        window.adicionarBotaoDestacarAoModal = adicionarBotaoDestacarAoModal;
        window.reaplicarDestaques = aplicarDestaques;
        window.destacarEIrParaAndar = destacarEIrParaAndar;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
