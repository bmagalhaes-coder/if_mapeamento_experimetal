const salas = [
    "DDE/DAP", "CTIC", "Servidor CTIC", "Coordenações", "Arquivo CGP", "CGP", "CAPI/SCDP/Balcão Digital", "Cabine de Controle",
    "Sala de Vivência dos Servidores", "CCTTII/CEEC", "DAP", "Sala dos Funcionários e Servidores", "SAA","Camarim", "IFCast", "Refeitório", 
    "Lanchonete", "Biblioteca", "AEE/NAPNE", "Copa", "Serviço Social", "Vestuário Feminino", "Vestuário Masculino", "Laboratório de Máquinas Elétricas", 
    "Laboratório de Medidas Elétricas", "Laboratório de Física e Eletrônica", "Laboratório de Informática (Superior)", "Laboratório de Informática", "Fábrica de Inovações", 
    "Laboratório de Química", "Laboratório de Biologia", "Laboratório de Desenho Técnico", "Cine Teatro", "Sala 46", "Sala 47", "Sala 48", "Sala 49", "Sala 50", "Sala 51", "Sala 52",
    "Sala 53", "Laboratório de Produção Mecânica", "Laboratório de Soldagem", "Sala 58", "Sala 59", "Sala 60", "Quadra Poliesportiva", "Dispensa da Quadra", "Piscina", "Sala de Robótica",
    "Sala de Línguas", "Incubadora", "E - Games", "CAE","Protocolo com almoxarifado", "DRCA/Controle Acadêmico", "Almoxarifado de Material de Expediente",
    "Espaço Infantil", "Coordenação Superior", "Sala dos Professores", "Banheiro Feminino com Chuveiro e Acessível", "Banheiro Masculino com Chuveiro e Acessível", 
    "Banheiro Feminino e Acessível", "Banheiro Masculino e Acessível", "Gabinete da Diretoria", "Cantina", "Sala de Estudos", "Circulação/Instrumental/Pesagem/Sala Quente",
    "Livros fora do sistema", "Laboratório de Meio Ambiente", "Departamento de Ensino/Setor/Pedagógico/DERI/DRPPGI", "Sala de Repouso dos Terceirizados", "Cozinha", "Dispensa do Refeitório", "Nutricionista", "Sala dos Funcionários", "DML"
];

const searchInput = document.getElementById('searchInput');
const menuList = document.getElementById('menuList');
const clearBtn = document.getElementById('clearBtn');

const normalizar = (txt) => {
    return txt
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, "") // remove acentos
        // trata barra/contrabarra/quebra de linha como espaço, pra nomes
        // como "CAPI/SCDP/Balcão Digital" baterem com a mesma sala escrita
        // como "CAPI/SCDP\nBalcão\nDigital" nos botões do mapa
        .replace(/[\/\\]+/g, ' ')
        .replace(/\n/g, ' ')             // troca quebra de linha por espaço
        .replace(/\s+/g, ' ')            // remove espaços duplicados
        .trim();
};

// Mapeamento de dias da semana (inglês -> português)
const diasSemana = {
    'Sunday': 'Domingo', 'Monday': 'Segunda', 'Tuesday': 'Terça',
    'Wednesday': 'Quarta', 'Thursday': 'Quinta', 'Friday': 'Sexta', 'Saturday': 'Sábado'
};

const dadosSalas = {
// banheiros no primeiro andar e no térreo.
"Banheiro Feminino com Chuveiro e Acessível": {
        local: "Térreo, à esquerda da cantina",
        horarios: { "Geral": "Sempre aberto" },
        descricao: "Banheiro feminino com cinco cabines individuais, três equipadas com vaso sanitário e duas com chuveiro, além de uma cabine acessível para cadeirantes com sanitário adaptado, barras de apoio e espaço amplo para manobra de cadeiras de rodas.",
        equipamentos: "Papel higiênico, sabonete líquido, papeleiras e lixeira."
    },
"Banheiro Masculino com Chuveiro e Acessível": {
        local: "Térreo, à direita da cantina",
        horarios: { "Geral": "Sempre aberto" },
        descricao: "Banheiro masculino com cinco cabines individuais, três equipadas com vaso sanitário e duas com chuveiro, além de uma cabine acessível para cadeirantes com sanitário adaptado, barras de apoio e espaço amplo para manobra de cadeiras de rodas.",
        equipamentos: "Papel higiênico, sabonete líquido, papeleiras e lixeira."
    },
"Vestuário Feminino": {
        local: "Dentro do refeitório e entre à piscina e à quadra",
        horarios: {
        "Refeitório": "Aberto em tempo integral.",
        "Quadra": "Disponível apenas durante aulas ou eventos nos locais."},
    "descricao": "Banheiros femininos equipados com sete cabines individuais (duas com vasos sanitários e cinco com chuveiros).",
        equipamentos: "Papel higiênico, sabonete líquido, papeleiras e lixeira."
    },

"Vestuário Masculino": {
        local: "Dentro do refeitório e entre à piscina e à quadra",
        horarios: {
            "Refeitório": "Aberto em tempo integral.",
            "Quadra": "Disponível apenas durante aulas ou eventos nos locais."},
        descricao: "Banheiro masculino com sete cabines individuais, duas com vaso sanitário e cinco com chuveiros.",
        equipamentos: "Papel higiênico, sabonete líquido, papeleiras e lixeira."
    },
    
 "Banheiro Feminino e Acessível": {
        local: "1° Andar, bloco B e C, próximo à cantina e ao hall",
        horarios: { "Geral": "Sempre aberto" },
        descricao: "Banheiro feminino com cinco cabines individuais, cada uma equipada com um vaso sanitário, além de uma cabine acessível para cadeirantes com sanitário adaptado, barras de apoio e espaço amplo para manobra de cadeiras de rodas.",
        equipamentos: "Papel higiênico, sabonete líquido, álcool em gel, papeleiras, lixeira e espelho."
    },
"Banheiro Masculino e Acessível": {
        local: "1º Andar, bloco B e C, próximo à cantina e ao hall",
        horarios: { "Geral": "Sempre aberto" },
        descricao: "Banheiro masculino com cinco cabines individuais, cada uma equipada com um vaso sanitário, além de uma cabine acessível para cadeirantes com sanitário adaptado, barras de apoio e espaço amplo para manobra de cadeiras de rodas.",
        equipamentos: "Papel higiênico, sabonete líquido, álcool em gel, papeleiras, lixeira e espelho."
    },
    
// 1° ANDAR
    "Copa": {
        local: "1º Andar",
        horarios: {
            "Domingo": "Fechado", "Segunda": "7h às 22h",
            "Terça": "7h às 22h", "Quarta": "7h às 22h",
            "Quinta": "7h às 22h", "Sexta": "7h às 22h", "Sábado": "Fechado"
        },
        descricao: "Espaço destinado às refeições rápidas e ao descanso dos servidores durante os intervalos de trabalho, contando com estrutura para armazenamento, conservação e aquecimento de alimentos e bebidas.",
        equipamentos: "Micro-ondas, geladeira, cafeteira, mesa e cadeiras."
    },
    "DDE/DAP": {
        local: "Sala 20 - 1º Andar",
        horarios: { "Geral": "Horário indefinido" },
        descricao: "A Diretoria de Desenvolvimento Educacional (DDE) e a Diretoria de Administração e Planejamento (DAP) coordenam as políticas pedagógicas e a gestão orçamentária do campus.",
        observacoes: "Atendimento administrativo central."
    },
    "CTIC": {
        local: "Sala 21 - 1º Andar",
        horarios: { "Geral": "Horário indefinido" },
        descricao: "A Coordenadoria de Tecnologia da Informação e Comunicação (CTIC) é o setor responsável por gerenciar toda a infraestrutura tecnológica local, prestando suporte técnico a alunos e servidores no uso de computadores, redes Wi-Fi e plataformas institucionais como o SUAP. O setor atua na manutenção preventiva de equipamentos, segurança digital e controle de acesso aos dados do campus. Para solicitações de atendimento ou dúvidas sobre serviços digitais."
    },
    "Servidor CTIC": {
        local: "Sala 21 - 1º Andar",
        horarios: { "Geral": "Horário indefinido" },
        descricao: "Sala técnica que abriga o datacenter, servidores de rede e equipamentos de conectividade central do campus.",
        equipamentos: "Racks de servidores, switches core, nobreaks de alta capacidade e sistema de climatização de precisão."
    },
    "Arquivo CGP": {
        local: "Sala 24 - 1º Andar",
        horarios: { "Geral": "Aberto somente quando nescessário." },
        descricao: "Local de guarda e organização de documentos históricos e restritos.",
        equipamentos: "Arquivos deslizantes, estantes metálicas e mesas de consulta."
    },
    "CGP": {
        local: "Sala 27 - 1º Andar",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 17h",
            "Terça": "8h às 17h", "Quarta": "8h às 17h",
            "Quinta": "8h às 17h", "Sexta": "8h às 17h", "Sábado": "Fechado"
        },
        descricao: "A Coordenadoria de Gestão de Pessoas (CGP) é o setor responsável por toda a vida funcional dos servidores do campus, incluindo folha de pagamento, benefícios, férias, licenças, aposentadorias e demais processos relacionados à gestão de pessoal, além de promover ações de acompanhar, avaliar e executar os processos de capacitação e progressão funcional."
    },
    "CAPI/SCDP/Balcão Digital": {
        local: "Sala 26 - 1º Andar",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 17h",
            "Terça": "8h às 17h", "Quarta": "8h às 17h",
            "Quinta": "8h às 17h", "Sexta": "8h às 17h", "Sábado": "Fechado"
        },
        descricao: "Serve para cuidar do planejamento da escola e ajudar a comunidade a dar entrada em processos administrativos. Nela os funcionários cuidam de três coisas importantes: a CAPI (Coordenadoria de Apoio e Pesquisa Institucional), que organiza os dados dos alunos e os planos de melhoria do campus; o SCDP (Sistema de Concessão de Diárias e Passagens), que é o sistema usado para aprovar e organizar as viagens de trabalho dos professores e servidores; e o Balcão Digital, que funciona como o canal eletrônico do Protocolo (a secretaria digital da instituição) onde qualquer estudante ou morador da cidade pode enviar requerimentos e documentos pela internet (usando a conta do Gov.br) sem precisar ir presencialmente ao local."
    },
    "Sala de Vivência dos Servidores": {
        local: "1º Andar",
        horarios: {
            "Domingo": "Fechado", "Segunda": "7h às 22h",
            "Terça": "7h às 22h", "Quarta": "7h às 22h",
            "Quinta": "7h às 22h", "Sexta": "7h às 22h", "Sábado": "Fechado"
        },
        descricao: "Espaço de convivência reservado aos servidores do campus, destinado à integração, ao descanso e a momentos de lazer durante os intervalos entre as atividades de trabalho.",
        equipamentos: "Poltrona, sofás, mesa e televisão."
    },
    "DAP": {
        local: "1º Andar",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 17h",
            "Terça": "8h às 17h", "Quarta": "8h às 17h",
            "Quinta": "8h às 17h", "Sexta": "8h às 17h", "Sábado": "Fechado"
        },
        descricao: "A Diretoria de Administração e Planejamento (DAP) é responsável pela gestão administrativa, orçamentária e financeira do campus, incluindo compras, contratos, licitações, controle patrimonial, execução financeira e planejamento das ações administrativas da instituição."
    },
    "Sala dos Funcionários e Servidores": {
        local: "1º Andar",
        horarios: { "Geral": "Sempre Aberto" },
        descricao: "Área administrativa e de apoio destinada exclusivamente ao corpo docente e técnico-administrativo para o planejamento de atividades e o alinhamento da rotina pedagógica e institucional. O espaço diferencia-se da copa por não possuir eletrodomésticos para alimentação, e da Sala de Vivência por manter o foco corporativo, dispondo apenas de mesas de reunião, computadores, armários e o mural de avisos oficiais do campus."
    },
    "Coordenações": {
        local: "Sala 23 - 1º Andar",
        horarios: { "Geral": "Horário indefinido" },
        descricao: "Espaço compartilhado entre coordenadores de diferentes cursos, utilizado para o planejamento e encaminhamentos pedagógicos,  de gestão atendimento a alunos, pais/responsáveis e professores, e demais servidores organização de horários e acompanhamento do andamento das atividades dos cursos ao longo do período letivo."
    },
    
    "CCTTII/CEEC": {
        local: "Sala 25 - 1º Andar",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 17h",
            "Terça": "8h às 17h", "Quarta": "8h às 17h",
            "Quinta": "8h às 17h", "Sexta": "8h às 17h", "Sábado": "Fechado"
        },
        descricao: "Sala que reúne duas coordenações de curso do campus: a CCTTII (Coordenação de Curso Técnico em Informática) e a CEEC (Coordenação de Especialização em Ensino de Ciências)."
    },
    "Coordenação Superior": {
        local: "Sala 28 - 1º Andar",
        horarios: {
            "Domingo": "Fechado", "Segunda": "7h às 22h",
            "Terça": "7h às 22h", "Quarta": "7h às 22h",
            "Quinta": "7h às 22h", "Sexta": "7h às 22h", "Sábado": "Fechado"
        },
        descricao: "Gabinete responsável pela articulação e gestão das coordenações de cursos de nível e do Proeja a noite."
    },
    /* TÉRREO */
  "Sala de Repouso dos Terceirizados": {
        local: "Atrás da biblioteca",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço exclusivo destinado ao descanso e bem-estar dos funcionários terceirizados durante seus períodos de intervalo e horários livres no campus.",
    },
  "Sala 2 sem dados": {
        local: "À direita do bloco D",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "-.",
    },
    "Livros fora do sistema": {
        local: "Biblioteca",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Local onde são armazenados livros e materiais bibliográficos que ainda não estão disponíveis para consulta.",
    },
    "Sala de Estudos": {
        local: "Biblioteca - Térreo",
        horarios: { "Geral": "Sempre aberto" },
        descricao: "Ambiente reservado para os alunos estudarem com mais tranquilidade e concentração.",
        equipamentos: "Mesa e cadeiras."
    },
    "Sala dos Professores": {
        local: "Sala 07 - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "7h às 22h",
            "Terça": "7h às 22h", "Quarta": "7h às 22h",
            "Quinta": "7h às 22h", "Sexta": "7h às 22h", "Sábado": "Fechado"
        },
        descricao: "Espaço reservado aos docentes do campus para preparação de aulas, correção de atividades, reuniões pedagógicas e momentos de descanso entre os intervalos de trabalho.",
        equipamentos: "Mesas e cadeiras."
    },
    "AEE/NAPNE": {
        local: "Sala 66 - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 12h e 14h às 19h", "Terça": "8h às 12h e 14h às 19h",
            "Quarta": "8h às 12h e 14h às 19h", "Quinta": "8h às 12h e 14h às 19h", "Sexta": "8h às 12h e 14h às 19h", "Sábado": "Aberto em dias de evento"
        },
        descricao: "O Atendimento Educacional Especializado (AEE) oferecido pelo Núcleo de Atendimento às Pessoas com Necessidades Educacionais Específicas (NAPNE) do IFMA Campus Timon é um serviço pedagógico que visa garantir a inclusão escolar, o acesso e a permanência de estudantes com deficiência, transtorno do espectro autista (TEA) ou altas habilidades. Essa estrutura organizacional atua de forma propositiva e consultiva, desenvolvendo estratégias pedagógicas e eliminando barreiras físicas, de comunicação e atitudinais no ambiente acadêmico. Dessa forma, o setor promove a acessibilidade e adapta as metodologias de ensino para assegurar que esses alunos concluam seus cursos técnicos e superiores com êxito.",
        equipamentos: "Abafador auricular, jogos lúdicos, materiais pedagógicos adaptados e recursos de acessibilidade."
    },
    "Serviço Social": {
        local: "Sala 06 - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 12h e 15h às 21h",
            "Terça": "9h às 13h e 14h às 22h", "Quarta": "7h às 14h e 14h às 22h",
            "Quinta": "7h às 12h e 14h às 22h", "Sexta": "7h às 12h e 14h às 22h", "Sábado": "Fechado"
        },
        descricao: "Setor voltado à garantia de direitos e ao bem-estar dos estudantes, responsável por realizar triagens para auxílios e programas de assistência estudantil, acompanhar situações de vulnerabilidade social e orientar os alunos e suas famílias sobre benefícios e políticas de permanência escolar.",
        equipamentos: "Dois computadores, mesas e cadeiras."
    },
    "CAE": {
        local: "Sala 03 - Térreo",
        cursos: [
            { nome: "Serviço de enfermagem", horarios: { "Domingo": "Fechado", "Segunda": "8h às 21h", "Terça": "8h às 21h", "Quarta": "8h às 21h", "Quinta": "8h às 21h", "Sexta": "9h às 21h", "Sábado": "Fechado" } },
            { nome: "Serviço médico", horarios: { "Domingo": "Fechado", "Segunda": "8h às 13h", "Terça": "-", "Quarta": "-", "Quinta": "-", "Sexta": "15h às 20h", "Sábado": "Fechado" } },
            { nome: "Serviço de psicologia", horarios: { "Domingo": "Fechado", "Segunda": "8h às 20h", "Terça": "8h às 14h e 15h às 21h", "Quarta": "8h às 20h", "Quinta": "8h às 19h", "Sexta": "8h às 16h30", "Sábado": "Fechado" } }
        ],
        descricao: "O Centro de atendimento estudantil (CAE) foi criado para o atendimento médico básico e primeiros socorros, além disso, contém uma área de atendimento psicológico para estudantes.",
        equipamentos: "Maca, materiais de primeiros socorros, medicamentos básicos."
    },
    "Gabinete da Diretoria": {
        local: "Sala 15 - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "14h às 22h", "Terça": "14h às 22h",
            "Quarta": "14h às 22h", "Quinta": "14h às 22h", "Sexta": "14h às 22h", "Sábado": "Fechado"
        },
        descricao: "Gabinete da Direção-Geral do campus, responsável pela gestão administrativa, pedagógica e institucional, além da representação oficial do IFMA perante a comunidade externa e demais órgãos, dentro desse  espaço tem a sala da chefe e do diretor."
    },
    "Cine Teatro": {
        local: "Próximo a lateral do hall de entrada (Térreo)",
        horarios: {
            "Geral": "Aberto em dias de evento, fora isso é necessário a autorização de um servidor para entrar."},
        descricao: "Espaço multiuso para apresentações, palestras, formaturas e eventos culturais, com capacidade para 148 pessoas sentadas.",
        equipamentos: "Projetor, sistema de som, palco, iluminação cênica, 148 assentos acolchoados e rampa de acesso."
    },
    "Cabine de Controle": {
        local: "Próximo a lateral do hall de entrada (Térreo)",
       horarios: { Geral: "Entrada permitida só com a autorização de um servidor." },
        descricao: "Cabine responsável pelo controle técnico de som e iluminação do Cine Teatro durante apresentações, palestras e demais eventos realizados no espaço.",
        equipamentos: "Mesa de som, mesa de iluminação, amplificadores, monitores de controle e computador para operação dos equipamentos.",
    },
    "Camarim": {
        local: "Na lateral do palco do Cine Teatro (Térreo)",
        horarios: { Geral: "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço para preparação dos artistas antes das apresentações no Cine Teatro.",
        equipamentos: "Espelhos iluminados, cabideiros, pia, bancada, cadeiras e chuveiro.",
    },
    "IFCast": {
        local: "Térreo",
        horarios: { Geral: "Entrada permitida só com a autorização de um servidor." },
        descricao: "Estúdio de podcast e produção de conteúdo audiovisual do campus.",
        equipamentos: "Microfones profissionais, mesa de som, câmeras e isolamento acústico."
    },
    "Refeitório": {
        local: "Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "7h às 20h", "Terça": "7h às 20h",
            "Quarta": "7h às 20h", "Quinta": "7h às 20h", "Sexta": "7h às 20h", "Sábado": "Fechado"
        },
        descricao: "Espaço que oferece lanches, almoços e jantares aos alunos e servidores.",
    },
        "Cozinha": {
        local: "Térreo, dentro do Refeitório",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Área onde as refeições servidas no Refeitório são preparadas.",
        equipamentos: "Fogão, geladeiras, bancadas e utensílios de cozinha."
    },
    "Dispensa do Refeitório": {
        local: "Térreo, dentro do Refeitório",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Depósito onde ficam guardados os alimentos e insumos usados na cozinha do Refeitório.",
        equipamentos: "Prateleiras, armários e geladeiras/freezers para armazenamento."
    },
    "Nutricionista": {
        local: "Térreo, dentro do Refeitório",
        horarios: { "Geral": "Horário indefinido" },
        descricao: "Sala da nutricionista, responsável pelo planejamento dos cardápios e pelo acompanhamento da qualidade das refeições servidas no Refeitório.",
        equipamentos: "Mesa, cadeiras e computador."
    },
    "Sala dos Funcionários": {
        local: "Térreo, dentro do Refeitório",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço de descanso e apoio dos funcionários que trabalham no Refeitório.",
        equipamentos: "Armários, mesa e cadeiras."
    },
    "DML": {
        local: "Térreo, dentro do Refeitório",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Depósito de Material de Limpeza (DML), onde ficam guardados os produtos e utensílios de limpeza do Refeitório.",
        equipamentos: "Prateleiras, tanque, vassouras, rodos e produtos de limpeza."
    },
    "Cantina": {
        local: "Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "7h às 21h", "Terça": "7h às 21h",
            "Quarta": "7h às 21h", "Quinta": "7h às 21h", "Sexta": "7h às 21h", "Sábado": "Fechado"
        },
        descricao: "Serve lanches como misto, bolos, frutas (gratuitas), salgados e sucos aos alunos e servidores.",
        equipamentos: "Mesas coletivas, balcão de distribuição, geladeira, fogão e outros utensílios de cozinha."
    },
    "Biblioteca": {
        local: "Térreo, bloco principal",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 21h", "Terça": "8h às 21h",
            "Quarta": "8h às 21h", "Quinta": "8h às 21h", "Sexta": "8h às 21h", "Sábado": "Fechado"
        },
        descricao: "Biblioteca com computadores e acervo bibliográfico físico com diversos livros de vários gêneros literários que podem ser emprestados por um período de duas semanas, após o fim do prazo o estudante deve devolver ou renovar o livro.",
        equipamentos: "Computadores, televisão, cadeiras, mesas, estantes, acervo de livros e periódicos.",
        observacoes: "Mantenha o silêncio, sem ruídos altos para não retirar a concentração dos outros."
    },
    "Quadra Poliesportiva": {
        local: "Área Externa",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Quadra coberta para diversas aulas práticas de educação física, treinos e eventos."
    },
    "Dispensa da Quadra": {
        local: "Área externa, entre a quadra e a piscina",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Depósito de materiais esportivos e equipamentos da quadra.",
        equipamentos: "Bolas de diversas modalidades, coletes, cones, apitos, redes de vôlei e futsal, colchonetes, raquetes e petecas de badminton, boias, etc."
    },
    "Piscina": {
        local: "Área Externa",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Piscina utilizada para aulas práticas de natação e atividades recreativas de alunos e servidores.",
        equipamentos: "Raias e escada de acesso."
    },
    "Espaço Infantil": {
        local: "Local atrás da escada - Térreo",
        horarios: { "Geral": "Sempre aberto" },
        descricao: "Espaço lúdico para atendimento e acolhimento de crianças, sejam filhos de discentes ou de servidores.",
        equipamentos: "Brinquedos educativos, livros infantis, mesas e cadeiras infantis."
    },

    "Departamento de Ensino/Setor Pedagógico/DERI/DRPPGI": {
        local: "Sala 12 - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "7h às 22h", "Terça": "7h às 22h",
            "Quarta": "7h às 22h", "Quinta": "7h às 22h", "Sexta": "7h às 22h", "Sábado": "Fechado"
        },
        descricao: "Núcleo estratégico de gestão acadêmica e administrativa do campus. O Departamento de Ensino coordena as políticas educacionais e o corpo docente, atuando em conjunto com o Setor Pedagógico, que oferece suporte metodológico e orientação psicopedagógica direta a professores e estudantes. No mesmo espaço, a DERI (Diretoria de Relações Empresariais e Comunitárias) gerencia estágios, parcerias externas e projetos de extensão, enquanto a DRPPGI (Diretoria de Pesquisa, Pós-Graduação e Inovação) fomenta a produção científica, a iniciação tecnológica e o desenvolvimento de projetos de inovação no ambiente acadêmico.",
    },

    //Laboratórios do bloco A
    "Laboratório de Máquinas Elétricas": {
        local: "Sala 36 - Bloco A - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço destinado a aulas práticas de máquinas elétricas, onde os alunos realizam ensaios e experimentos com motores, geradores e transformadores, aplicando os conceitos teóricos vistos em sala de aula.",
        equipamentos: "Motores elétricos, quadro de vidro, geradores, transformadores, painéis de comando e instrumentos de medição."
    },
    "Laboratório de Medidas Elétricas": {
        local: "Sala 37 - Bloco A - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço voltado para aulas práticas de medidas elétricas, no qual os alunos realizam ensaios de calibração e utilizam instrumentos de medição para análise de grandezas elétricas em diferentes circuitos.",
        equipamentos: "Multímetros, quadro de vidro, osciloscópios, geradores de função, fontes de alimentação e pontas de prova diversas."
    },
    "Laboratório de Física e Eletrônica": {
        local: "Sala 38 - Bloco A - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço destinado a experimentos práticos de física e ao estudo de circuitos eletrônicos de potência, permitindo aos alunos aplicar conceitos teóricos em ensaios laboratoriais.",
        equipamentos: "Bancadas para experimentos de física, quadro de vidro, componentes eletrônicos de potência, dissipadores, fontes de alta corrente, alguns computadores e mouses."
    },
    "Laboratório de Informática (Superior)": {
        local: "Sala 39 - Bloco A - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Usado para programação, projetos e pesquisas.",
        equipamentos: "Computadores, quadro de vidro, televisão, cadeiras, mesas, mouses e gabinetes."
    },
    "Fábrica de Inovações": {
        local: "Sala 40 - Bloco A - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço de criatividade e inovação voltado ao desenvolvimento de projetos interdisciplinares, unindo tecnologia, prototipagem e trabalho em equipe para estimular a criação de soluções inovadoras pelos alunos, do planejamento até a construção de protótipos.",
        equipamentos: "Televisão, quadro de vidro, jogos de caráter lúdico, mesas, cadeiras, gavetas, impressora 3D, fios/filamentos para impressão 3D e outros materiais para prototipagem."
    },
    "Laboratório de Química": {
        local: "Sala 41 - Bloco A e Bloco D - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Laboratório equipado para aulas práticas de química geral, orgânica, inorgânica e analítica, permitindo que os alunos realizem experimentos, manuseiem reagentes e desenvolvam técnicas de análise sob supervisão docente, em ambiente seguro e adequado às normas de segurança laboratorial.",
        equipamentos: "Capelas, computadores, vidrarias diversas, reagentes, mesas e cadeiras."
    },
    "Laboratório de Biologia": {
        local: "Sala 42 - Bloco A - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Laboratório voltado ao estudo prático de microbiologia, botânica, zoologia e anatomia, permitindo aos alunos observar amostras, manusear modelos e realizar experimentos que complementam o conteúdo teórico das disciplinas de Biologia.",
        equipamentos: "Microscópios ópticos, quadro de vidro, lâminas preparadas, modelo anatômico e geladeira para amostras."
    },
    "Laboratório de Desenho Técnico": {
        local: "Sala 43 - Bloco A - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Ambiente equipado com pranchas apropriadas para a elaboração de projetos gráficos e desenhos técnicos manuais, muito utilizado pelas turmas do curso de Edificações.",
        equipamentos: "Pranchas de desenho com réguas paralelas, quadro de vidro, banquetas, cadeiras e televisão."
    },
    "Laboratório de Informática": {
        local: "Sala 44 e 45 - Bloco A e Bloco D - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Laboratório de Informática para aulas práticas de informática e programação.",
        equipamentos: "Computadores, quadro de vidro, televisão, gabinetes, mouses e teclados, totalizando aproximadamente 40 máquinas."
    },
    
    // Salas de aula do bloco B e C
    "Sala 46": {
        local: "Bloco B - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Administração 2026", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Ciências Biológicas 2024", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Ciências Biológicas 2025", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 47": {
        local: "Bloco B - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Edificações 2026", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Ciências Biológicas 2026", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Ciências Biológicas 2023", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 48": {
        local: "Bloco B - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Eletromecânica 2026", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Tec. Sistemas para Internet 2025", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Tec. Sistemas para Internet 2024", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 49": {
        local: "Bloco B - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Eletroeletrônica 2025", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Eletromecânica 2025", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Tec. Sistemas para Internet 2026", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 50": {
        local: "Bloco B - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Informática 2025", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Administração 2025", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Cursinho CPOP", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 51": {
        local: "Bloco B - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Administração 2024", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Edificações 2025", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Edificações Sub. 2025", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 52": {
        local: "Bloco B - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Eletromecânica 2024", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Eletroeletrônica 2024", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "PROEJA 2026", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 53": {
        local: "Bloco B - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Edificações 2024", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Informática 2024", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Curso FIC HORTICULTOR", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Laboratório de Produção Mecânica": {
        local: "Sala 54 - Bloco C - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Laboratório destinado a aulas práticas de usinagem, ajustagem e processos de fabricação mecânica, onde os alunos aprendem a operar máquinas convencionais, interpretar desenhos técnicos e produzir peças e componentes, desenvolvendo habilidades essenciais para a indústria metalmecânica sob supervisão docente.",
        equipamentos: "Tornos mecânicos, quadro de vidro, fresadoras, furadeiras de bancada, esmerilhadeiras, máquina de solda, instrumentos de medição."
    },
    "Laboratório de Soldagem": {
        local: "Sala 56 - Bloco C - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço destinado a aulas práticas de processos de soldagem, corte e fabricação, permitindo aos alunos desenvolver habilidades técnicas com diferentes tipos de solda, aplicar normas de segurança do trabalho e se familiarizar com equipamentos e procedimentos utilizados na indústria, tudo sob supervisão docente.",
        equipamentos: "Máquinas de solda MIG/MAG com eletrodo revestido, aventais, TIG, mesa de solda experimental equipamentos de proteção, bancadas, etc."
    },
    "Sala 58": {
        local: "Bloco C - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Educação Física", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 18h20", "Terça": "7h10 às 18h20", "Quarta": "7h10 às 18h20", "Quinta": "7h10 às 18h20", "Sexta": "7h10 às 18h20", "Sábado": "Fechado" } },
            { nome: "Tec. Gestão Comercial 2025", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 59": {
        local: "Bloco C - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Sala Extra", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Eletroeletrônica 2026", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Tec. Gestão Comercial 2026", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala 60": {
        local: "Bloco C - Térreo",
        descricao: "Sala de aula teórica.",
        cursos: [
            { nome: "Sala Extra", horarios: { "Domingo": "Fechado", "Segunda": "7h10 às 12h30", "Terça": "7h10 às 12h30", "Quarta": "7h10 às 12h30", "Quinta": "7h10 às 12h30", "Sexta": "7h10 às 12h30", "Sábado": "Fechado" } },
            { nome: "Informática 2026", horarios: { "Domingo": "Fechado", "Segunda": "13h às 18h20", "Terça": "13h às 18h20", "Quarta": "13h às 18h20", "Quinta": "13h às 18h20", "Sexta": "13h às 18h20", "Sábado": "Fechado" } },
            { nome: "Especialização", horarios: { "Domingo": "Fechado", "Segunda": "18h20 às 22h", "Terça": "18h20 às 22h", "Quarta": "18h20 às 22h", "Quinta": "18h20 às 22h", "Sexta": "18h20 às 22h", "Sábado": "Fechado" } }
        ],
        equipamentos: "Televisão, quadro de vidro, ar-condicionado e aproximadamente 40 carteiras."
    },
    "Sala de Robótica": {
        local: "Sala 64 - Térreo",
        horarios: { Geral: "Entrada permitida só com a autorização de um servidor." },
        descricao: "Laboratório de Robótica usado para o desenvolvimento de projetos com robôs e automação.",
        equipamentos: "Equipamentos de robótica (Lego, Arduino, etc.) e componentes eletrônicos."
    },
    "Sala de Línguas": {
        local: "Sala 65 - Térreo",
        horarios: { Geral: "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço destinado ao ensino e à prática de inglês e spanhol, com estrutura voltada ao desenvolvimento das habilidades de leitura, escrita, compreensão auditiva e conversação dos alunos, favorecendo atividades interativas e o contato com diferentes culturas.",
        equipamentos: "Mesas, quadro de vidro, livros e cadeiras."
    },
    "Incubadora": {
        local: "Sala 68 - Térreo",
        horarios: { Geral: "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço destinado ao apoio e desenvolvimento de projetos de empreendedorismo e inovação, oferecendo suporte a startups e negócios criados por alunos e servidores do campus, desde a fase de ideação até a consolidação empresarial.",
        equipamentos: "Mesa, cadeiras e televisão."
    },
    "E - Games": {
        local: "Sala 02 - Térreo",
        horarios: { Geral: "Entrada permitida só com a autorização de um servidor." },
        descricao: "Espaço voltado para o desenvolvimento de projetos, pesquisas e práticas relacionadas a jogos digitais e gamificação, promovendo o aprendizado por meio de tecnologias interativas e recreativas.",
        equipamentos: "Computadores gamers, consoles de videogame e óculos de realidade virtual."
    },
    "Protocolo com almoxarifado": {
        local: "Sala 08 - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 12h e 14h às 18h",
            "Terça": "8h às 12h e 14h às 18h", "Quarta": "8h às 12h e 14h às 18h",
            "Quinta": "8h às 12h e 14h às 18h", "Sexta": "8h às 12h e 14h às 18h", "Sábado": "Fechado"
        },
        descricao: "Setor responsável pelo recebimento, registro, tramitação e expedição de documentos oficiais, além do controle e distribuição de materiais de almoxarifado utilizados pelos diversos setores do campus.",
        equipamentos: "Balcão de atendimento, computador, impressora, etc."
    },
    "DRCA/Controle Acadêmico": {
        local: "Sala 10 - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 12h e 14h às 18h",
            "Terça": "8h às 12h e 14h às 18h", "Quarta": "8h às 12h e 14h às 18h",
            "Quinta": "8h às 12h e 14h às 18h", "Sexta": "8h às 12h e 14h às 18h", "Sábado": "Fechado"
        },
        descricao: "A Diretoria de Registro e Controle Acadêmico (DRCA) é responsável pela emissão de documentos, matrículas e histórico escolar, qualquer problema com documentação deve ser resolvido aqui, como no caso da entrega de boletins e históricos escolares.",
    },
    "Almoxarifado de Material de Expediente": {
        local: "Sala 14 - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "8h às 12h e 14h às 18h",
            "Terça": "8h às 12h e 14h às 18h", "Quarta": "8h às 12h e 14h às 18h",
            "Quinta": "8h às 12h e 14h às 18h", "Sexta": "8h às 12h e 14h às 18h", "Sábado": "Fechado"
        },
        descricao: "Sala física do almoxarifado de expediente do IFMA funciona como a dispensa do campus, onde os materiais de escritório são recebidos dos fornecedores, conferidos e guardados em segurança contra danos ou desvios. Na prática, o espaço serve como um balcão de atendimento logístico: o servidor faz o pedido pelo computador (via SUAP) e vai até a sala para retirar os itens e assinar o documento de entrega. Essa movimentação física permite fazer contagens periódicas no local para garantir que a quantidade real de produtos nas prateleiras seja exatamente igual à que consta no sistema digital do Instituto.",
        equipamentos: "Mesas, cadeiras, estantes, armários, estoque de papel, canetas, pastas e materiais diversos."
    },

    //laboratírios do bloco D
    "Laboratório de Informática": {
        local: "Sala 44 e 45 - Bloco A e Bloco D (em construção) - Térreo",
        horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
        descricao: "Laboratório de Informática para aulas práticas de informática e programação.",
        equipamentos: "Computadores, quadro de vidro, televisão, gabinetes, mouses e teclados, totalizando aproximadamente 40 máquinas."
    },
    "SAA": {
        local: "Sala 55 - Bloco C e Bloco D (em construção) - Térreo",
        horarios: {
            "Domingo": "Fechado", "Segunda": "7h às 22h", "Terça": "7h às 22h",
            "Quarta": "7h às 22h", "Quinta": "7h às 22h", "Sexta": "7h às 22h", "Sábado": "Fechado"
        },
        descricao: "O SAA (Serviço de Atendimento ao Aluno) é responsável por prestar atendimento direto ao aluno assistindo-o e orientando-o em casos de indisciplina, saída antecipada e ocorrências diversas.",
        observacoes: "Local de armazenamento de itens perdidos no campus. Qualquer objeto achado de titular desconhecido deve ser entregue neste departamento."
    },
    "Laboratório de Meio Ambiente": {
    local: "Bloco D - Térreo",
    horarios: { "Geral": "Entrada permitida só com a autorização de um servidor." },
    descricao: "Salão principal multidisciplinar voltado à execução de ensaios físico-químicos e microbiológicos. Funciona como a base operacional e de química úmida para aulas práticas e projetos de extensão focados no controle de poluição, tratamento de efluentes e monitoramento ecológico regional.",
    equipamentos: "pHmetro digital, chapa aquecedora, agitador magnético, microscópios ópticos, vidrarias de uso geral e kits de coleta de campo."
    },
"Almoxarifado": {
    local: "Bloco D - Térreo (anexo ao Laboratório de Meio Ambiente)",
    horarios: { "Geral": "Entrada permitida apenas com autorização de um servidor." },
    descricao: "Centro de custódia e fracionamento de insumos químicos e ferramentas de campo. Opera sob rígidas regras de segregação e compatibilidade química para neutralizar o risco de reações cruzadas, protegendo reagentes sensíveis contra luz, umidade e poeira.",
    equipamentos: "Armários corta-fogo para inflamáveis, armários anticorrosivos para ácidos, bacias de contenção em PEAD e kits de mitigação de derramamentos."
},
"Circulação/Instrumental/Pesagem/Sala Quente": {
    local: "Bloco D - Térreo (salas anexas ao Laboratório de Meio Ambiente)",
    horarios: { "Geral": "Entrada permitida apenas com autorização de um servidor." },
    descricao: "<b>Pesagem</b><br>Ambiente com controle térmico e isolado de vibrações ou correntes de ar. Sua única finalidade é garantir a estabilidade necessária para a aferição de massas em níveis microscópicos e o preparo rigoroso de soluções analíticas.<br><br><b>Sala Quente</b><br>Área técnica confinada e projetada para suportar processos de alta temperatura, calcinação e esterilização térmica. O isolamento físico protege o salão principal contra o desconforto térmico e resguarda os componentes ópticos de microscópios contra danos por calor.<br><br><b>Circulação</b><br>Zonas de escoamento e transição projetadas para o fluxo desobstruído de usuários transportando amostras e reagentes. Funciona estrategicamente como rota de fuga sinalizada e ponto estratégico para resposta imediata a acidentes de trabalho.<br><br><b>Instrumental</b><br>Sala limpa de alta tecnologia com rede elétrica estabilizada, climatização redundante e isolamento acústico. É dedicada exclusivamente à operação de sistemas eletrônicos complexos para a detecção quantitativa de contaminantes e compostos traço.",
    equipamentos: "<b>Pesagem</b><br>Balanças analíticas de alta precisão, balanças semi-analíticas, dessecadores de vidro com sílica gel e espátulas de amostragem.<br><br><b>Sala Quente</b><br>Estufas de secagem com circulação de ar, estufas de esterilização, forno mufla para calcinação e luvas térmicas de alta proteção.<br><br><b>Circulação</b><br>Chuveiro de emergência, lava-olhos de parede, extintores de incêndio e sinalização fotoluminescente.<br><br><b>Instrumental</b><br>Cromatógrafo Líquido de Alta Eficiência (HPLC), Espectrômetro de Absorção Atômica (AAS), Espectrofotômetro UV-Vis, Sistema de Purificação de Água Tipo I, Cilindros de Gases de Alta Pureza e Nobreak de Grande Porte."
}

};

// Sobreposições administrativas locais: funcionam neste navegador enquanto o site ainda é estático.
// Quando uma sala é renomeada no modo administrativo, o nome ORIGINAL continua escrito
// nos arquivos do mapa (botões verdes, quadradinhos) e na lista de pesquisa. Por isso
// guardamos aqui "nome original -> nome novo" e usamos esse mapa para trocar o nome
// antigo pelo novo em todos os lugares (lista, janela da sala, botões e quadradinhos).
const ifmRenomeios = {};
// Mesma chave de comparação usada pela área administrativa (inclui "Lab." = "Laboratório").
const ifmChave = (txt) => normalizar(String(txt == null ? '' : txt)).replace(/\blab\.\s*/g, 'laboratorio ').replace(/\s+/g, ' ').trim();
// Nome em uma linha só (lista, janela da sala): quebras de linha viram espaço.
// Regra: a quebra vira espaço, EXCETO logo depois de "/" ou "-" colados na palavra anterior
// ("AEE/\nNAPNE" -> "AEE/NAPNE", e não "AEE/ NAPNE"). Mesma regra em area_administrativa.js (limpa).
const ifmNomeEmUmaLinha = (txt) => String(txt == null ? '' : txt)
    .replace(/(\S)([\/-])[ \t]*\n\s*/g, '$1$2')
    .replace(/\s*\n\s*/g, ' ')
    .trim();

try {
    const ifmOverrides = JSON.parse(localStorage.getItem('ifm-admin-room-overrides') || '{}');
    // Nomes que existem hoje: se alguém criar uma sala com um nome antigo, ele não pode virar atalho.
    const ifmNomesVivos = new Set(Object.keys(ifmOverrides).map(ifmChave));
    Object.keys(ifmOverrides).forEach(chaveSalva => {
        const reg = ifmOverrides[chaveSalva];
        if (!reg) return;
        const nome = ifmNomeEmUmaLinha(reg.nomeBotao || reg.nome || chaveSalva);   // nomeBotao: corrige nomes salvos antes com espaço extra
        const chaveAntiga = reg._renamedFrom ? ifmChave(reg._renamedFrom) : '';
        const renomeada = chaveAntiga && chaveAntiga !== ifmChave(nome) && !ifmNomesVivos.has(chaveAntiga);
        if (renomeada) {
            Object.keys(dadosSalas).forEach(k => { if (ifmChave(k) === chaveAntiga) delete dadosSalas[k]; });
            for (let i = salas.length - 1; i >= 0; i--) { if (ifmChave(salas[i]) === chaveAntiga) salas.splice(i, 1); }
        }
        // nomeBotao = o mesmo nome, com as quebras de linha escolhidas (só para os botões verdes do mapa).
        if (renomeada || reg.nomeBotao) ifmRenomeios[renomeada ? chaveAntiga : ifmChave(nome)] = { nome, botao: reg.nomeBotao || nome };
        dadosSalas[nome] = reg;
        // Sala nova (ou renomeada) precisa aparecer na lista de pesquisa.
        if (!salas.some(n => ifmChave(n) === ifmChave(nome))) salas.push(nome);
    });
} catch (_) {}

// Devolve o nome atual de uma sala em uma linha só (se ela foi renomeada, o novo; senão, o próprio nome).
function ifmNomeAtual(nome) {
    const r = ifmRenomeios[ifmChave(nome)];
    return r ? r.nome : nome;
}

// Troca o nome antigo pelo novo nos itens do mapa (array de itens, ou objeto de arrays de itens).
// Chamada pelos arquivos de quadradinhos/botões logo depois de definirem os seus dados.
function ifmAplicarRenomeios(fonte) {
    if (!fonte || !Object.keys(ifmRenomeios).length) return fonte;
    const grupos = Array.isArray(fonte) ? [fonte] : Object.values(fonte);
    grupos.forEach(lista => {
        if (!Array.isArray(lista)) return;
        lista.forEach(item => {
            if (!item || typeof item !== 'object') return;
            const r = ifmRenomeios[ifmChave(item.pesquisa || item.nome)];
            if (!r) return;
            item.nome = r.botao;                 // o rótulo pode ter quebras de linha
            if (item.pesquisa) item.pesquisa = r.nome;
        });
    });
    return fonte;
}
window.ifmNomeAtual = ifmNomeAtual;
window.ifmAplicarRenomeios = ifmAplicarRenomeios;

// Posições salvas no modo administrativo (campo "posicoes" de cada sala em
// 'ifm-admin-room-overrides') -> dados do mapa. Sem isso, a sala criada/editada
// ficava só na lista de pesquisa e nunca aparecia nos mapas.
// `fonte`: array (salasTerreo, salasPrimeiroAndar, botoesPrimeiroAndar) ou objeto de
// arrays por pop-up (quadradinhosDosPopups, botoesDosPopups).
// `cat`: terreoSq | popupSq | popupBtn | primSq | primBtn (mesmas categorias do editor).
// Os itens que já existem no arquivo-fonte são ajustados no lugar (mantêm escada, grupo,
// etc.); os que sobram são acrescentados; os que o editor removeu deixam de ser desenhados.
function ifmAplicarPosicoes(fonte, cat) {
    if (!fonte || typeof fonte !== 'object') return fonte;
    let salvas;
    try { salvas = JSON.parse(localStorage.getItem('ifm-admin-room-overrides') || '{}') || {}; } catch (_) { return fonte; }
    const ehBotao = cat === 'popupBtn' || cat === 'primBtn';
    const porPopup = !Array.isArray(fonte);

    Object.keys(salvas).forEach(k => {
        const reg = salvas[k];
        const novos = reg && reg.posicoes && Array.isArray(reg.posicoes[cat]) ? reg.posicoes[cat] : null;
        if (!novos) return;
        const chave = ifmChave(reg.nome || k);
        const grupos = porPopup ? [...new Set([...Object.keys(fonte), ...novos.map(n => n && n.popup).filter(Boolean)])] : [''];

        grupos.forEach(g => {
            const meus = novos.filter(n => n && (!porPopup || n.popup === g));
            let lista = porPopup ? fonte[g] : fonte;
            if (!Array.isArray(lista)) {
                if (!meus.length) return;
                lista = fonte[g] = [];
            }
            const indices = [];
            lista.forEach((it, i) => { if (it && it.cor !== 'escura' && ifmChave(it.pesquisa || it.nome) === chave) indices.push(i); });

            meus.forEach((n, i) => {
                const num = v => (typeof v === 'number' && isFinite(v));
                if (![n.x, n.y, n.w, n.h].every(num)) return;   // valores inválidos: não desenha
                let item = i < indices.length ? lista[indices[i]] : null;
                if (!item) {
                    item = ehBotao
                        ? { nome: reg.nomeBotao || reg.nome || k, pesquisa: reg.nome || k }
                        : { nome: ifmNomeEmUmaLinha(reg.nome || k), cor: 'clara' };
                    lista.push(item);
                }
                item.x = n.x; item.y = n.y; item.w = n.w; item.h = n.h;
                if (ehBotao) { if (num(n.fs)) item.fs = n.fs; else if (!num(item.fs)) item.fs = 2; }
                else if ('semBorda' in n) {
                    if (Array.isArray(n.semBorda) && n.semBorda.length) item.semBorda = n.semBorda.slice();
                    else delete item.semBorda;
                }
            });
            // itens do arquivo que o editor removeu (de trás para frente, para não bagunçar os índices)
            indices.slice(meus.length).reverse().forEach(i => lista.splice(i, 1));
        });
    });
    return fonte;
}
window.ifmAplicarPosicoes = ifmAplicarPosicoes;

// Cópia de dadosSalas indexada pelo nome normalizado (sem acento,
// minúsculo), pra buscar uma sala mesmo com nome escrito diferente.
const dadosSalasNormalizados = {};

for (const nome in dadosSalas) {
    dadosSalasNormalizados[normalizar(nome)] = dadosSalas[nome];
}
//FUNÇÕES DE INICIALIZAÇÃO E FILTRO
function renderizarSalas() {
    menuList.innerHTML = '';
    // Ordena as salas em ordem alfabética
    [...salas].sort().forEach(sala => {
        const btn = document.createElement('button');
        btn.className = 'menu-item';
        btn.textContent = sala;
        btn.onclick = () => mostrarInfoSala(sala);
        menuList.appendChild(btn);
    });
}

// Filtra os botões da lista de salas comparando o termo digitado
// com nome, descrição, equipamentos, observações, local, cursos e
// horários da sala — tudo junto em um único texto pesquisável.
function filtrar() {
    const termo = normalizar(searchInput.value.trim());
    const botoes = document.querySelectorAll('.menu-item');
    let encontrados = 0;

    botoes.forEach(btn => {
        const nomeSala = btn.textContent;
        const dados = dadosSalas[nomeSala] || {};

        // junta todos os textos pesquisáveis da sala
        let textoPesquisa = nomeSala;

        if (dados.descricao) {
            textoPesquisa += ' ' + dados.descricao;
        }

        if (dados.equipamentos) {
            textoPesquisa += ' ' + dados.equipamentos;
        }

        if (dados.observacoes) {
            textoPesquisa += ' ' + dados.observacoes;
        }

        if (dados.local) {
            textoPesquisa += ' ' + dados.local;
        }

        if (dados.cursos) {
            dados.cursos.forEach(curso => {
                textoPesquisa += ' ' + curso.nome;
            });
        }

        if (dados.horarios) {
            for (let dia in dados.horarios) {
                textoPesquisa += ' ' + dia + ' ' + dados.horarios[dia];
            }
        }

        textoPesquisa = normalizar(textoPesquisa);

        if (textoPesquisa.includes(termo)) {
            btn.classList.remove('hidden');
            encontrados++;
        } else {
            btn.classList.add('hidden');
        }
    });

    // mensagem de nenhum resultado
    const erroExistente = document.querySelector('.sem-resultados');

    if (encontrados === 0 && searchInput.value.length > 0) {
        if (!erroExistente) {
            const msg = document.createElement('div');
            msg.className = 'sem-resultados';
            msg.innerHTML = `Nenhum resultado para "<strong>${searchInput.value}</strong>"`;
            menuList.appendChild(msg);
        }
    } else if (erroExistente) {
        erroExistente.remove();
    }
}
// FUNÇÕES AUXILIARES DE DATA
function getDiaAtual() {
    const hoje = new Date();
    const diaIngles = hoje.toLocaleDateString('en-US', { weekday: 'long' });
    return diasSemana[diaIngles];
}

// FUNÇÃO DO POP-UP (MODAL)
function mostrarInfoSala(nomeSala) {
    // Recarrega os overrides no momento do clique. Assim, salas criadas/editadas
    // durante a sessão atual também abrem seus dados sem exigir recarregar a página.
    try {
        const overridesAtuais = JSON.parse(localStorage.getItem('ifm-admin-room-overrides') || '{}');
        Object.keys(overridesAtuais).forEach(chave => {
            const registro = overridesAtuais[chave];
            if (!registro) return;
            const nomeAtual = ifmNomeEmUmaLinha(registro.nomeBotao || registro.nome || chave);
            if (nomeAtual) dadosSalasNormalizados[normalizar(nomeAtual)] = registro;
        });
    } catch (_) {}
    // Botões e quadradinhos antigos ainda podem chamar com o nome de antes da renomeação.
    nomeSala = ifmNomeEmUmaLinha(ifmNomeAtual(nomeSala));
    const dados = dadosSalasNormalizados[normalizar(nomeSala)] || {
        local: "Informações não disponíveis",
        horarios: {},
        descricao: "Detalhes deste local serão atualizados em breve.",
        observacoes: "-",
        equipamentos: "-"
    };

    const diaHoje = getDiaAtual();
    let horariosHTML;

    // Monta o HTML dos horários de acordo com o formato dos dados da
    // sala: texto único em "Geral" (vira um selinho colorido), lista
    // de cursos com horário próprio, ou grade dia-a-dia da semana.
    if (dados.horarios && dados.horarios["Geral"]) {
        const valorOriginal = dados.horarios["Geral"];
        const valorGeral = valorOriginal.toLowerCase();

        if (valorGeral === "sempre aberto") {
            horariosHTML = `<div class="badge-aberto">🟢 Sempre Aberto</div>`;
        } else if (valorGeral.includes("indefinido")) {
            horariosHTML = `<div class="badge-aberto" style="background: rgba(41, 171, 2, 0.3);">🕒 ${valorOriginal}</div>`;
        } else if (valorGeral.includes("autoriza") || valorGeral.includes("fechado")) {
            if (valorGeral.includes("dias de evento")) {
                horariosHTML = `<div class="badge-aberto" style="background: rgba(21, 184, 0, 0.29);">${valorOriginal}</div>`;
            } else {
                horariosHTML = `<div class="badge-aberto" style="background: rgba(41, 171, 2, 0.3);">🔒 ${valorOriginal}</div>`;
            }
        } else if (valorGeral.includes("quadra ou piscina")) {
            horariosHTML = `<div class="badge-aberto" style="background: rgba(41, 171, 2, 0.3);">${valorOriginal}</div>`;
        } else {
            horariosHTML = `<p>${valorOriginal}</p>`;
        }
    } else if (dados.cursos && dados.cursos.length > 0) {
        horariosHTML = '<div class="cursos-container">';
        dados.cursos.forEach(curso => {
            horariosHTML += `<div class="curso-card"><h4>${curso.nome}</h4><ul>`;
            for (let dia in curso.horarios) {
                const ehHoje = (dia === diaHoje);
                const classeHoje = ehHoje ? 'dia-atual' : '';
                // "(hoje)" dá uma pista falada de qual dia é hoje — no
                // visual isso já era feito só por cor (classe
                // "dia-atual"), o que é invisível pra quem usa leitor
                // de tela.
                horariosHTML += `<li class="${classeHoje}"><strong>${dia}${ehHoje ? ' (hoje)' : ''}:</strong> ${curso.horarios[dia]}</li>`;
            }
            horariosHTML += `</ul></div>`;
        });
        horariosHTML += '</div>';
    } else if (dados.horarios && Object.keys(dados.horarios).length > 0 && !dados.horarios["Geral"]) {
        horariosHTML = '<div class="curso-card"><ul>';
        for (let dia in dados.horarios) {
            const ehHoje = (dia === diaHoje);
            const classeHoje = ehHoje ? 'dia-atual' : '';
            horariosHTML += `<li class="${classeHoje}"><strong>${dia}${ehHoje ? ' (hoje)' : ''}:</strong> ${dados.horarios[dia]}</li>`;
        }
        horariosHTML += '</ul></div>';
    } else {
        horariosHTML = `<div class="badge-aberto" style="background:#607d8b;">🕒 Horário não definido</div>`;
    }

    let equipamentosHTML = '';
    if (dados.equipamentos && dados.equipamentos !== '-') {
        equipamentosHTML = `
            <div class="modal-section">
                <h3>🔧 EQUIPAMENTOS</h3>
                <p>${dados.equipamentos}</p>
            </div>
        `;
    }

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';

    modal.innerHTML = `
    <div class="modal-content">
        <div class="modal-header">
            <h2>${nomeSala.replace(/\//g, '/<wbr>')}</h2>
            <span class="close-modal"> &times;</span>
        </div>
        <div class="modal-body">
            <div class="modal-section">
                <h3>📍 LOCALIZAÇÃO</h3>
                <p class="local">${dados.local}</p>
            </div>
            <div class="modal-section">
                <h3>📝 DESCRIÇÃO</h3>
                <p>${dados.descricao}</p>
            </div>
            ${equipamentosHTML}
            <div class="modal-section">
                <h3>⏰ HORÁRIOS</h3>
                ${horariosHTML}
            </div>
            ${dados.observacoes && dados.observacoes !== '' ? `
            <div class="modal-section">
                <h3>⚠️ OBSERVAÇÕES</h3>
                <p>${dados.observacoes}</p>
            </div>
            ` : ''}
        </div>
    </div>
`;

    document.body.appendChild(modal);

    // Adiciona o botão "Destacar no mapa"
    const modalBody = modal.querySelector('.modal-body');
    if (modalBody && typeof window.adicionarBotaoDestacarAoModal === 'function') {
        window.adicionarBotaoDestacarAoModal(modalBody, nomeSala);
    }

    modal.querySelector('.close-modal').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        }
// EVENTOS
// (searchInput/menuList/clearBtn só existem na página pesquisa.html;
// nas páginas do mapa (terreo.html/primeiro_andar.html) este arquivo
// também é carregado só para disponibilizar mostrarInfoSala/dadosSalas,
// por isso os elementos são checados antes de usar.)
if (searchInput && clearBtn) {
    const placeholderVisual = document.querySelector('.placeholder-visual');

    // Mostra a dica visual só quando o campo está vazio — igual um
    // placeholder de verdade some assim que a pessoa começa a
    // digitar. Ver comentário do <span class="placeholder-visual">
    // em pesquisa.html pra entender por que essa dica não é um
    // atributo "placeholder" nativo.
    function atualizarPlaceholderVisual() {
        if (!placeholderVisual) return;
        placeholderVisual.classList.toggle('escondida', searchInput.value.length > 0);
    }

    searchInput.addEventListener('input', filtrar);
    searchInput.addEventListener('input', atualizarPlaceholderVisual);
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        filtrar();
        atualizarPlaceholderVisual();
        searchInput.focus();
    });

    atualizarPlaceholderVisual();

    // Esc na tela de pesquisa volta pro mapa (térreo ou 1º andar) de
    // onde a pessoa veio, igual um "voltar". Guardado em
    // sessionStorage pelo botão "Pesquisar sala" de cada página do
    // mapa (ver index.html/primeiro_andar.html).
    //
    // Se tiver um modal de sala aberto (dados da sala), o Esc já é
    // usado por ele pra fechar o modal (ver js/acessibilidade_sr_only.js
    // -> prepararDialogo) — aqui a gente não navega nesse caso, senão
    // sairia da pesquisa sem querer junto com o fechar do modal.
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' && e.key !== 'Esc') return;
        if (document.querySelector('.modal')) return;

        let paginaAnterior = null;
        try {
            paginaAnterior = sessionStorage.getItem('paginaAntesDaPesquisa');
        } catch (e) { /* sessionStorage bloqueado: usa o padrão abaixo */ }

        // Sem nada guardado (ex.: a pessoa entrou direto pela URL da
        // pesquisa), o térreo é o destino padrão.
        window.location.href = (paginaAnterior === 'primeiro_andar.html')
            ? 'primeiro_andar.html'
            : 'index.html';
    });
}

// Inicializar (só existe lista de salas para renderizar em pesquisa.html)
if (menuList) {
    renderizarSalas();
}

// Fonte compartilhada somente para leitura pelo protótipo administrativo.
window.IFMAdminSource = window.IFMAdminSource || {};
window.IFMAdminSource.dadosSalas = dadosSalas;
window.IFMAdminSource.listaPesquisa = salas;
