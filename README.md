# IF Mapeamento — IFMA Campus Timon

O **IF Mapeamento** é um mapa interativo do IFMA — Campus Timon. Ele permite localizar salas, laboratórios, blocos e setores do térreo e do 1º andar, pesquisar por nome de sala, curso ou setor e consultar informações como localização, descrição, equipamentos e horários.

O projeto tem uma interface pública que pode ser acessada sem login. A área administrativa é protegida por autenticação Google e autorização no Supabase. As alterações administrativas são armazenadas no banco de dados e podem ser sincronizadas entre dispositivos; portanto, o projeto não é mais apenas um conjunto de páginas estáticas com dados guardados no navegador.

**Endereço publicado:** https://bmagalhaes-coder.github.io/if_mapeamento_experimetal/

---

## 1. Páginas HTML

| Arquivo | Função |
|---|---|
| \`index.html\` | Página principal do **Térreo**. Monta o mapa, carrega os quadradinhos, paredes, botões e recortes do térreo, a busca, o modo escuro, a acessibilidade, a integração Supabase e a área administrativa. Também exibe a tela inicial com a logo. |
| \`primeiro_andar.html\` | Página do **1º Andar**. Monta a planta do andar, seus quadradinhos, paredes e botões verdes. Também carrega os recortes do térreo para permitir que elementos vinculados a esses recortes continuem disponíveis no editor. Inclui busca, modo escuro, acessibilidade, Supabase e área administrativa. |
| \`pesquisa.html\` | Página independente de pesquisa. Exibe a lista de salas, cursos e setores, sem desenhar o mapa. Ao selecionar um resultado, pode direcionar o visitante ao andar correspondente e destacar a localização. Não carrega o painel administrativo nem inicializa diretamente o cliente Supabase. |

As páginas de mapa usam uma estrutura de camadas: quadradinhos representam salas e corredores, paredes desenham os contornos e botões verdes ou áreas invisíveis recebem os cliques. No térreo, algumas áreas abrem recortes ampliados; dentro deles ficam os botões das salas.

---

## 2. Arquivos CSS

Os arquivos CSS controlam a aparência. As posições e os dados dos elementos do mapa ficam principalmente nos arquivos JavaScript, não nas folhas de estilo.

| Arquivo | Responsabilidade | Páginas |
|---|---|---|
| \`css/elementos_comuns_mapas.css\` | Estilos compartilhados pelas plantas: estrutura geral, botões de navegação entre andares e barra inferior de pesquisa. | Térreo e 1º Andar |
| \`css/tamanho_mapa_terreo.css\` | Proporção, tamanho, centralização e adaptação do mapa do térreo à tela. | Térreo |
| \`css/tamanho_mapa_primeiro_andar.css\` | Proporção, tamanho, centralização e comportamento do mapa do 1º andar, inclusive sua rotação em telas maiores. | 1º Andar |
| \`css/botoes_verdes_recortes_terreo.css\` | Áreas clicáveis do térreo e aparência dos pop-ups de recorte: sobreposição, janela, fundo e botão de fechar. Também é carregado na página do 1º andar para manter os estilos desses recortes disponíveis. | Térreo e 1º Andar |
| \`css/botoes_verdes_primeiro_andar.css\` | Aparência e posicionamento visual dos botões verdes do 1º andar, incluindo ajustes relacionados à rotação do mapa. | 1º Andar |
| \`css/quadradinhos.css\` | Aparência dos quadradinhos de salas, corredores e escada. Não define as coordenadas de cada elemento. | Térreo e 1º Andar |
| \`css/paredes_mapas.css\` | Aparência das linhas que representam as paredes nos mapas e nos recortes. | Térreo e 1º Andar |
| \`css/pesquisa.css\` | Campo de busca, lista de resultados, cartões e janela de informações da sala. | Todas as páginas |
| \`css/destaque_quadradinho_sala.css\` | Destaque visual da sala selecionada no mapa e controles relacionados ao retorno ao mapa normal. | Todas as páginas |
| \`css/modo_escuro.css\` | Botão e paleta completa do tema escuro, incluindo cores específicas para salas, corredores, paredes, destaques e componentes da interface. | Todas as páginas |
| \`css/logo_da_primeira_tela_do_site.css\` | Aparência da tela de abertura com a logo. | Térreo |

A área administrativa injeta parte de sua própria estrutura HTML e CSS por meio de \`js/area_administrativa.js\`; por isso, não existe uma folha CSS separada para todo o painel.

---

## 3. Arquivos JavaScript

Os scripts abaixo formam a lógica do mapa, da pesquisa, da acessibilidade, do editor e da sincronização.

| Arquivo | Responsabilidade |
|---|---|
| \`js/pesquisa.js\` | Mantém os dados-base das salas e seus detalhes (local, descrição, equipamentos e horários). Implementa a busca, normalização de nomes, lista de resultados, modal de informações e aplicação dos dados administrativos de salas. |
| \`js/quadradinhos_terreo.js\` | Coordenadas, dimensões e tipos dos quadradinhos do mapa principal do térreo. Também aplica as alterações administrativas correspondentes. |
| \`js/quadradinhos_primeiro_andar.js\` | Coordenadas, dimensões e tipos dos quadradinhos do 1º andar, incluindo elementos do tipo escada. |
| \`js/quadradinhos_recortes_terreo.js\` | Quadradinhos desenhados dentro dos recortes ampliados do térreo. |
| \`js/botoes_verdes_recortes_terreo.js\` | Cria as áreas clicáveis do térreo, abre e fecha os recortes e monta os botões verdes das salas dentro de cada recorte. |
| \`js/botoes_verdes_primeiro_andar.js\` | Cria e posiciona os botões verdes visíveis do 1º andar. |
| \`js/paredes_terreo.js\` | Coordenadas e desenho das paredes do mapa principal do térreo. Também aplica paredes administrativas. |
| \`js/paredes_primeiro_andar.js\` | Coordenadas e desenho das paredes do 1º andar. |
| \`js/paredes_recortes_terreo.js\` | Coordenadas e desenho das paredes dentro dos recortes ampliados do térreo. |
| \`js/destaque_quadradinho_sala.js\` | Destaca no mapa a sala escolhida na pesquisa, inclusive quando ela ocupa mais de um quadradinho, e controla o retorno ao estado normal. |
| \`js/modo_escuro.js\` | Ativa e desativa o tema escuro e guarda a preferência do visitante no armazenamento local do navegador. |
| \`js/acessibilidade_sr_only.js\` | Complementos de acessibilidade para leitores de tela: rótulos de controles, identificação de diálogos, gerenciamento de foco e suporte a elementos criados dinamicamente. |
| \`js/temporizador_logo_da_primeira_tela_do_site.js\` | Controla a duração da tela inicial com a logo e permite avançar para o mapa. É usado somente no térreo. |
| \`js/area_administrativa.js\` | Implementa o menu administrativo, autenticação/autorização da interface e formulários para criar e editar salas, corredores, paredes e pop-ups. Também contém gerenciamento de e-mails autorizados, histórico, recuperação de itens e restauração da configuração-base. |
| \`js/popups-dinamicos.js\` | Desenha os pop-ups personalizados criados pelo editor, seus botões invisíveis, conteúdo interno e elementos associados. |
| \`js/supabase-config.js\` | Configuração pública do projeto Supabase: URL e chave publicável/anon usada pelo navegador. Não deve conter uma chave \`service_role\`. |
| \`js/supabase-sync.js\` | Inicializa o cliente Supabase, recupera a sessão Google, verifica a autorização, carrega o estado compartilhado, mantém o cache local compatível com os scripts antigos e sincroniza as alterações com o banco. Também inicia a atualização em tempo real quando configurada. |

### Observações importantes sobre os scripts

- Os arquivos de quadradinhos, paredes e botões verdes contêm dados-base e funções de desenho. Não os apague pensando que são apenas arquivos antigos de aparência.
- Os scripts de recortes do térreo também são carregados na página do 1º andar porque o editor precisa conhecer os elementos desses recortes independentemente da página em que foi aberto.
- As páginas de mapa possuem uma rotina de segunda tentativa para alguns scripts essenciais. Se um arquivo falhar ao carregar, a página tenta baixá-lo novamente.
- Algumas funções auxiliares aparecem repetidas em mais de um script de propósito: isso permite que partes do mapa continuem funcionando mesmo se outro script essencial falhar ao carregar. Não una nem remova essas cópias sem revisar os mecanismos de fallback.

---

## 4. Imagens

A pasta \`imagens/\` contém os recursos visuais do projeto. Os cinco arquivos atualmente presentes têm finalidade no site:

| Arquivo | Uso |
|---|---|
| \`imagens/if.png\` | Logo do IF ao lado da pesquisa em \`pesquisa.html\` e imagem usada na interface de acesso administrativo. |
| \`imagens/IF_imagem_resultados_pesquisa.png\` | Ícone do site (favicon), ícone para atalho/tela inicial e ícone declarado no \`manifest.json\`. |
| \`imagens/imagem-de-compartilhamento.png\` | Imagem indicada nas metatags de compartilhamento social (\`og:image\`). |
| \`imagens/escada.png\` | Desenho usado nos quadradinhos que representam a escada, por meio de \`css/quadradinhos.css\`. |
| \`imagens/logo.png\` | Logo exibida na tela de abertura do térreo, estilizada por \`css/logo_da_primeira_tela_do_site.css\`. |

**Não há indicação de que essas imagens possam ser apagadas sem efeito.** Os caminhos como \`imagens/biblioteca.png\`, \`imagens/quadra.png\` ou \`imagens/refeitorio.png\` encontrados em alguns scripts podem funcionar como identificadores/chaves de recortes e configurações, e não significam necessariamente que exista um arquivo de imagem com esse nome. Os recortes atuais são montados pelo código.

---

## 5. Como usar a área administrativa

### 5.1 Acesso e segurança

O botão de menu **⋮** fica no canto superior esquerdo das páginas de mapa. O mapa público continua acessível sem login. Ao escolher uma ferramenta administrativa, é necessário entrar com uma conta Google autorizada.

A autorização não depende apenas de o usuário conseguir fazer login no Google: o e-mail também precisa estar cadastrado em \`public.authorized_users\`, no Supabase. O banco aplica as permissões por meio das políticas de segurança (RLS).

| Papel | Permissões |
|---|---|
| \`admin\` | Editar os dados do mapa, gerenciar e-mails autorizados e executar operações reservadas à administração, como restaurar a configuração-base. |
| \`editor\` | Editar os dados do mapa, sem administrar a lista de usuários autorizados. |
| Visitante / conta não autorizada | Consultar o mapa público; não pode gravar alterações administrativas. |

A conta Google precisa ser a mesma cujo endereço foi cadastrado. A coordenadora e outros servidores devem ser autorizados por uma administradora antes de usar o painel.

### 5.2 Ferramentas disponíveis

| Ferramenta | Como funciona |
|---|---|
| **Editar sala existente** | Localiza uma sala e permite alterar nome, local, descrição, equipamentos, observações, horários e posições no mapa. |
| **Criar nova sala** | Cadastra uma sala que ainda não existe nos dados administrativos e permite posicionar seus quadradinhos e botões. |
| **Editar / criar corredor** | Permite ajustar ou criar corredores, informando posição, comprimento, espessura, direção e, quando aplicável, o andar ou recorte a que pertencem. |
| **Editar / criar parede** | Permite ajustar ou criar paredes, com coordenadas, comprimento, direção e contexto do mapa. |
| **Criar pop-up** | Cria uma janela personalizada vinculada a uma área clicável invisível. É possível escolher o andar, o formato e as dimensões da janela, além da posição e do tamanho do botão invisível. |
| **Editar pop-up** | Permite editar pop-ups existentes e personalizados, ajustar a área clicável e as dimensões da janela e redimensionar os elementos internos. A prévia ajuda a visualizar a janela e os elementos que estão dentro dela. |
| **Histórico de atualizações** | Registra alterações administrativas, com data, conta e detalhes dos valores modificados. Renomeações são identificadas como alteração de nome, e não como exclusão. |
| **Recuperar sala ou pop-up excluído** | Quando há snapshot de recuperação disponível, o histórico apresenta a ação de recuperação correspondente. Os snapshots são limitados às 100 atualizações mais recentes; o histórico de auditoria pode continuar existindo mesmo depois que um snapshot antigo deixa de estar disponível. |
| **Gerenciar e-mails autorizados** | Administradoras podem adicionar, alterar o papel ou revogar o acesso de contas Google. |
| **Restaurar configurações de fábrica** | Operação reservada a administradoras. Descarta as alterações administrativas compartilhadas e retorna aos dados-base do projeto. Exige confirmação reforçada. |

### 5.3 Andares, recortes e posições

- Ao criar ou editar uma sala, selecione o andar correspondente antes de escolher o pop-up/recorte. As listas de pop-ups são filtradas pelo andar selecionado.
- Uma sala pode ter vários quadradinhos e vários botões verdes. Isso permite representar salas com formatos compostos ou mais de uma área clicável.
- Os recortes do térreo (por exemplo, blocos e ambientes ampliados) têm seus próprios quadradinhos, botões e paredes.
- Ao editar um pop-up, a prévia interna mostra os elementos que pertencem àquela janela. Os controles de escala horizontal e vertical redimensionam os elementos internos em conjunto; a ancoragem define a referência do redimensionamento.
- Depois de salvar uma alteração de sala, recarregue a página se o mapa ainda não tiver redesenhado os elementos. Corredores, paredes e pop-ups podem ter atualização visual própria conforme a ferramenta.

### 5.4 Histórico, exclusões e recuperação

O histórico é alimentado no banco quando o estado compartilhado muda. Ele serve tanto para auditoria quanto para recuperação de determinados itens.

- Uma renomeação mantém a identidade interna da sala e deve aparecer como nome anterior → nome novo.
- Uma exclusão pode gerar um snapshot com os dados necessários para recuperar o item.
- A recuperação depende de o snapshot ainda estar retido. Os snapshots são mantidos nas 100 atualizações mais recentes; não conte com recuperação ilimitada.
- Antes de excluir elementos, revogar acessos ou restaurar a configuração-base, leia a confirmação apresentada pelo painel.

### 5.5 Restauração da configuração-base

A restauração não é uma simples atualização visual: ela substitui o estado administrativo compartilhado pelo estado-base incluído no código do projeto. As alterações administrativas feitas depois dessa base podem ser perdidas para todos os dispositivos.

**Faça backup do estado do Supabase antes de restaurar.** Não use a opção como teste em produção.

---

## 6. Onde os dados são armazenados e como a sincronização funciona

O projeto combina arquivos-base no repositório com dados administrativos compartilhados no Supabase.

| Local | O que guarda |
|---|---|
| Arquivos JavaScript do repositório | Dados-base das salas, coordenadas originais de quadradinhos, botões e paredes e regras de desenho. |
| \`public.site_state\` no Supabase | Estado administrativo compartilhado em JSONB. É a fonte comum das alterações feitas pelo painel. |
| \`public.authorized_users\` no Supabase | E-mails autorizados e seus papéis (\`admin\` ou \`editor\`). |
| \`public.site_state_history\` no Supabase | Histórico das alterações e snapshots de recuperação quando aplicáveis. |
| \`localStorage\` do navegador | Cache de compatibilidade usado pelos scripts do mapa e preferências locais, como o tema escuro. Não é a fonte compartilhada oficial das alterações administrativas. |

O estado compartilhado utiliza estas chaves:

| Chave | Conteúdo |
|---|---|
| \`ifm-admin-room-overrides\` | Alterações administrativas de salas: dados, horários e posições. |
| \`ifm-admin-map-elements\` | Elementos administrativos do mapa, como corredores, paredes e pop-ups personalizados. |
| \`ifm-admin-popup-scales\` | Escalas, ancoragens e dimensões de janelas de pop-ups. |
| \`ifm-admin-popup-triggers\` | Posições e dimensões das áreas clicáveis invisíveis dos pop-ups originais. |
| \`ifm-admin-popup-deleted\` | Marcações e informações relacionadas a pop-ups originais excluídos. |

### Fluxo resumido

1. O visitante abre uma das páginas de mapa. O navegador carrega os arquivos HTML, CSS e JavaScript publicados.
2. A integração do Supabase é inicializada nas páginas de mapa e carrega o estado compartilhado permitido para leitura pública.
3. O estado remoto é copiado para o cache local para que os scripts atuais do mapa consigam aplicar as alterações.
4. Para editar, a pessoa precisa autenticar-se com Google e ter o e-mail autorizado no banco.
5. Ao salvar, o painel envia o novo estado ao Supabase. O banco valida a autorização e o formato dos dados antes de aceitar a gravação.
6. O histórico registra as mudanças e o Realtime pode avisar as outras sessões sobre uma atualização.

**Atenção à página de pesquisa:** \`pesquisa.html\` não carrega diretamente \`supabase-sync.js\`. A inicialização da sincronização ocorre nas páginas de mapa; a página de pesquisa usa os scripts de pesquisa e os dados disponíveis no navegador. Ao alterar a arquitetura de sincronização, confira também esse comportamento.

---

## 7. Tecnologias utilizadas

| Tecnologia / serviço | Uso no projeto |
|---|---|
| **HTML5** | Estrutura das páginas, mapas, pesquisa, modais e metadados. |
| **CSS3** | Layout responsivo, camadas do mapa, animações, tema claro/escuro e interface administrativa. |
| **JavaScript (Vanilla JS)** | Pesquisa, desenho dos mapas, interação, acessibilidade e ferramentas administrativas. Não há framework de frontend ou etapa de compilação no fluxo atual. |
| **Supabase** | Backend: PostgreSQL, autenticação, autorização, persistência do estado, funções SQL/RPC, políticas RLS e histórico. |
| **Supabase Auth + Google OAuth** | Login de administradores e editores usando contas Google. |
| **Supabase Realtime** | Notificação de mudanças no estado compartilhado para as sessões conectadas, quando a tabela está habilitada na publicação Realtime. |
| **Git e GitHub** | Versionamento do código, branches, pull requests e revisão das alterações. |
| **GitHub Pages** | Hospedagem das páginas públicas do projeto. |
| **jsDelivr** | Entrega da biblioteca \`@supabase/supabase-js\` usada no navegador. |
| **Web App Manifest (PWA)** | Nome, ícone, cores e comportamento de instalação/atalho do site em dispositivos compatíveis. |

O frontend continua sendo servido como arquivos estáticos pelo GitHub Pages, mas **o sistema como um todo não é apenas estático**: a área administrativa depende do Supabase para autenticação, autorização, armazenamento e sincronização dos dados.

---

## 8. Mapa do código (estrutura do repositório)

Este é o mapa de onde cada arquivo fica no repositório — não é a planta física do campus.

\`\`\`text
if_mapeamento_experimetal/
│
├── index.html                         # Página do térreo
├── primeiro_andar.html                # Página do 1º andar
├── pesquisa.html                      # Página de pesquisa
├── manifest.json                      # Configuração de instalação/PWA
├── README.md                          # Documentação geral do projeto
├── SUPABASE-E-LOGIN.md                # Guia de configuração do Supabase e Google
│
├── css/
│   ├── botoes_verdes_primeiro_andar.css
│   ├── botoes_verdes_recortes_terreo.css
│   ├── destaque_quadradinho_sala.css
│   ├── elementos_comuns_mapas.css
│   ├── logo_da_primeira_tela_do_site.css
│   ├── modo_escuro.css
│   ├── paredes_mapas.css
│   ├── pesquisa.css
│   ├── quadradinhos.css
│   ├── tamanho_mapa_primeiro_andar.css
│   └── tamanho_mapa_terreo.css
│
├── imagens/
│   ├── IF_imagem_resultados_pesquisa.png
│   ├── escada.png
│   ├── if.png
│   ├── imagem-de-compartilhamento.png
│   └── logo.png
│
├── js/
│   ├── acessibilidade_sr_only.js
│   ├── area_administrativa.js
│   ├── botoes_verdes_primeiro_andar.js
│   ├── botoes_verdes_recortes_terreo.js
│   ├── destaque_quadradinho_sala.js
│   ├── modo_escuro.js
│   ├── paredes_primeiro_andar.js
│   ├── paredes_recortes_terreo.js
│   ├── paredes_terreo.js
│   ├── pesquisa.js
│   ├── popups-dinamicos.js
│   ├── quadradinhos_primeiro_andar.js
│   ├── quadradinhos_recortes_terreo.js
│   ├── quadradinhos_terreo.js
│   ├── supabase-config.js
│   ├── supabase-sync.js
│   └── temporizador_logo_da_primeira_tela_do_site.js
│
└── supabase/
    ├── allow_dynamic_popups.sql
    ├── fix_popup_state_validation.sql
    ├── fix_room_rename_history.sql
    ├── popup_dimensions_validation.sql
    ├── restore_deleted_popups.sql
    ├── schema.sql
    └── security_hardening.sql
\`\`\`

### 8.1 Arquivos SQL da pasta \`supabase/\`

Esses arquivos não são carregados pelo navegador. São scripts de configuração, migração ou correção do banco e devem ser executados no SQL Editor somente quando a instrução correspondente exigir.

| Arquivo | Finalidade |
|---|---|
| \`supabase/schema.sql\` | Estrutura inicial das tabelas e funções básicas do projeto. |
| \`supabase/security_hardening.sql\` | Políticas de segurança, funções auxiliares e permissões de leitura/gravação. |
| \`supabase/allow_dynamic_popups.sql\` | Versão anterior de validação para suportar pop-ups dinâmicos. Mantido como histórico de evolução. |
| \`supabase/fix_popup_state_validation.sql\` | Correção anterior do formato do estado enviado pelo sincronizador. Mantido como histórico de correção. |
| \`supabase/popup_dimensions_validation.sql\` | Validação atual do estado compartilhado e dos formatos de pop-ups, escalas, gatilhos e exclusões. |
| \`supabase/fix_room_rename_history.sql\` | Correção anterior para que renomear uma sala não seja registrado como exclusão. |
| \`supabase/restore_deleted_popups.sql\` | Histórico e recuperação de pop-ups excluídos, incluindo snapshots dos elementos internos. |

**Não execute todos os SQL em sequência por conta própria.** Alguns arquivos são versões anteriores de funções que foram posteriormente corrigidas. Siga a instrução da alteração/PR correspondente e faça backup antes de aplicar mudanças no banco. O banco já configurado não precisa ser recriado para atualizar apenas o README ou os arquivos do frontend.

---

## 9. Manutenção e publicação

Antes de publicar mudanças no código:

1. Confira a sintaxe dos arquivos JavaScript alterados (por exemplo, com \`node --check\`).
2. Confira se os caminhos de CSS, JavaScript e imagens continuam corretos nas três páginas HTML.
3. Teste a pesquisa, a abertura de salas, o destaque no mapa e a alternância de andares.
4. Teste os recortes do térreo e os pop-ups personalizados.
5. Teste o modo claro e escuro, em celular e computador.
6. Com uma conta autorizada, teste criação e edição de salas, corredores, paredes e pop-ups, histórico, recuperação e sincronização entre dispositivos.
7. Com uma conta não autorizada, confirme que o mapa público continua acessível, mas as ferramentas administrativas não permitem gravar alterações.
8. Nunca teste a restauração da configuração-base em produção sem backup e sem necessidade real.

O projeto não utiliza um processo de build no estado atual. As páginas são publicadas diretamente pelo GitHub Pages; as alterações de dados administrativos são persistidas separadamente no Supabase.

---

## 10. Arquivos que podem ser apagados

**No estado atual do repositório, não identifiquei nenhum arquivo de HTML, CSS, JavaScript ou imagem que seja seguramente dispensável.** Os arquivos dessas pastas participam das páginas, do desenho dos mapas, da pesquisa, da acessibilidade, da área administrativa ou da integração com o Supabase.

Os arquivos SQL antigos também não são executados pelo site em tempo de navegação, mas isso não significa que sejam inúteis: documentam etapas de configuração e correções anteriores do banco. Mantê-los ajuda a entender como o Supabase foi evoluindo e evita perder referências de migração.

Portanto, a recomendação segura é **não apagar nenhum arquivo neste momento**. Se a intenção for deixar o repositório mais limpo, uma melhoria futura seria mover scripts SQL antigos para uma pasta de histórico/migrações documentadas, depois de confirmar quais funções estão atualmente instaladas no Supabase — em vez de simplesmente excluí-los.
