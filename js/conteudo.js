/* Fotos — troque pelos arquivos reais (ex.: "img/subestacao-1.jpg") */
const CDN = "https://media.base44.com/images/public/6b06c8c6a26332da51c13348";
const IMG = {
  hero: CDN + "/67f359dcbfab6b7f9e886e025ba715c2_generated_5b5aebe1.png",
  equipe: CDN + "/e3179f2cfcc1107537f50a6fa627c262_generated_b454be6d.png",
  instalacoes: CDN + "/4a3d7dbede73864f20d0f1b6fa42475a_generated_bbbd5c0a.png",
  paineis: CDN + "/3121a96db079abe050e23914f5c927e1_generated_638f4cb9.png",
  aterramento: CDN + "/539eba6b5c6010f1aefa8c9f6f356f5e_generated_7c05c43e.png",
  manutencao: CDN + "/a2e6372bd376a67fbb8255c693b3d24f_generated_6bbfaa5d.png",
  projetos: CDN + "/7cf218c863045402305dc1f4b7fbe6bf_generated_32bd643a.png",
  subestacao: CDN + "/7c67185db42fc98eb99d9953ffc6e9c2_generated_83a58687.png",
  agroindustria: CDN + "/2ed9fea50b7ca2695835a98cc302619a_generated_a6d368ee.png",
  capacitores: CDN + "/cb26e8e93358039c9124aa383794ec7a_generated_38beadf1.png",
  iluminacao: CDN + "/84385c02c06e4e47ac4722a4f2f6792d_generated_53a186da.png",
  armazem: CDN + "/e21aebdadb040c46ec8a4006c97eee16_generated_e4e6ebe8.png",
  aterramentoObra: CDN + "/6a55906131532f22e648faef019675e3_generated_fc305519.png",
  ccm: CDN + "/59830cf04b21eba26f97e7eac4529dbd_generated_c3c67356.png"
};

/* Fotos da equipe trabalhando — alternam no bloco "Sobre a DDP Elétrica" */
const EQUIPE = [
  "img/sobre/sobre-se027.jpg",
  "img/sobre/sobre-01.jpg",
  "img/sobre/sobre-02.jpg",
  "img/sobre/sobre-03.jpg",
  "img/sobre/sobre-04.jpg",
  "img/sobre/sobre-05-cubiculo.jpg",
  "img/sobre/sobre-06.jpg"
];

/* Galeria de fotos — usada na página Projetos, nas galerias dos serviços
   e no carrossel de fundo dos banners das páginas internas.
   Para adicionar uma foto: coloque o arquivo na pasta img/ e acrescente uma linha aqui. */
const GALERIA = [
  { src:"img/subestacoes/subestacoes-v4.jpg", legenda:"Transformador a seco em subestação abrigada" },
  { src:"img/paineis/paineis-v2.jpg", legenda:"CCM aberto com disjuntores e contatores" },
  { src:"img/instalacoes/instalacoes-v1.jpg", legenda:"Infraestrutura elétrica em unidade industrial" },
  { src:"img/manutencao/manutencao-p061.jpg", legenda:"Sala elétrica com fileira de CCMs" },
  { src:"img/subestacoes/subestacoes-se004.jpg", legenda:"Posto de transformação em área cercada" },
  { src:"img/paineis/paineis-v5.jpg", legenda:"Painel de comando com soft starters" },
  { src:"img/aterramento/aterramento-v10-recorte.jpg", legenda:"Subestação com medição de resistividade do solo" },
  { src:"img/manutencao/manutencao-p062.jpg", legenda:"Soft starters WEG instalados" },
  { src:"img/subestacoes/subestacoes-v1.jpg", legenda:"Cabine de medição abrigada concluída" }
];
const G = n => GALERIA[n - 1].src;
/* GALERIAS DOS SERVIÇOS
   Cada serviço tem a sua própria galeria (campo "gallery"), com até 10 fotos VERTICAIS
   (formato retrato 3:4 — ex.: 900x1200). Elas aparecem na página do serviço e,
   separadas por serviço, na página Projetos.
   Para trocar: coloque as fotos numa pasta (ex.: img/subestacoes/) e liste os caminhos
   no "gallery" do serviço, como já está feito em Manutenção.
   Serviço com gallery:[] (sem fotos) não mostra galeria nenhuma. */

const SERVICES = [
  { slug:"instalacoes-eletricas-industriais", title:"Instalações Elétricas Industriais", short:"Instalações Industriais", icon:"factory", image:"img/sobre/sobre-02.jpg",
    gallery:[
      "img/instalacoes/instalacoes-v1.jpg",
      "img/instalacoes/instalacoes-v2.jpg",
      "img/instalacoes/instalacoes-v3.jpg",
      "img/instalacoes/instalacoes-v4.jpg",
      "img/instalacoes/instalacoes-v5.jpg",
      "img/instalacoes/instalacoes-armazem.jpg",
      "img/instalacoes/instalacoes-secador.jpg",
      "img/instalacoes/instalacoes-passarela.jpg",
      "img/instalacoes/instalacoes-equipe.jpg",
      "img/instalacoes/instalacoes-sala-eletrica.jpg"
    ],
    card:"Instalação completa para indústrias, armazéns e agroindústrias.",
    topics:["Eletrocalhas, leitos e eletrodutos","Cabeamento de força e comando","Iluminação industrial"],
    summary:"Execução completa de instalações elétricas para indústrias, armazéns e agroindústrias: eletrocalhas, leitos, eletrodutos, cabeamento de força e comando e iluminação industrial, sempre conforme as normas técnicas.",
    description:["A DDP Elétrica executa a instalação elétrica industrial do início ao fim: do lançamento de eletrocalhas, leitos e eletrodutos ao cabeamento de força e comando, montagem de quadros e iluminação industrial. Cada etapa é acompanhada por supervisão técnica própria e segue as normas técnicas brasileiras, com identificação de circuitos, ensaios e organização da documentação para a operação e a manutenção da planta.","Atuamos em indústrias, armazéns, agroindústrias e unidades de armazenagem de grãos, em obras novas e em ampliações de instalações em operação — sempre com planejamento de execução por etapas para não interromper a produção."],
    steps:["Visita técnica e levantamento das necessidades da planta","Planejamento de execução por etapas de obra","Infraestrutura: eletrocalhas, leitos, eletrodutos e caixas","Cabeamento de força e comando com identificação e ensaios","Iluminação industrial, quadros e comissionamento final"] },
  { slug:"subestacoes", title:"Subestações de Média e Baixa Tensão", short:"Subestações", icon:"zap", image:"img/subestacoes/card-subestacoes-hd.jpg",
    gallery:[
      "img/subestacoes/subestacoes-v1.jpg",
      "img/subestacoes/subestacoes-se004.jpg",
      "img/subestacoes/subestacoes-v3.jpg",
      "img/subestacoes/subestacoes-v4.jpg",
      "img/subestacoes/subestacoes-vista-alto.jpg",
      "img/subestacoes/subestacoes-v6.jpg",
      "img/subestacoes/subestacoes-v7.jpg",
      "img/subestacoes/subestacoes-v8.jpg",
      "img/subestacoes/subestacoes-passarela.jpg",
      "img/subestacoes/subestacoes-v11-logo.jpg",
      "img/subestacoes/subestacoes-v13-logo.jpg",
      "img/subestacoes/subestacoes-se027.jpg",
      "img/subestacoes/subestacoes-se026.jpg",
      "img/subestacoes/subestacoes-se050.jpg"
    ],
    card:"Obras de grande porte para a indústria e o agronegócio.",
    topics:["Montagem eletromecânica","Padrões da concessionária","Acompanhamento da energização"],
    summary:"Montagem e instalação de subestações de média e baixa tensão, incluindo a execução da malha de aterramento e a instalação dos equipamentos, com obras de grande porte para o setor industrial e o agronegócio, seguindo os padrões da concessionária e as normas de segurança.",
    description:["Montagem e instalação de subestações de média e baixa tensão para indústrias e o agronegócio, incluindo obras de grande porte. A execução segue os padrões da concessionária local e as normas de segurança, com atenção à estrutura de apoio, à execução da malha de aterramento, à instalação dos equipamentos, à proteção e aos ensaios de energização.","A equipe da DDP Elétrica atua na montagem eletromecânica, na interligação de transformadores e cubículos, na instalação de painéis de proteção e medição e no acompanhamento da energização junto à concessionária."],
    steps:["Análise da demanda e definição da configuração da subestação","Montagem eletromecânica de estruturas, cubículos e transformadores","Execução da malha de aterramento, proteção e interligações de média e baixa tensão","Ensaios, comissionamento e checklist de segurança","Acompanhamento da energização junto à concessionária"] },
  { slug:"paineis-eletricos", title:"Montagem de Painéis Elétricos", short:"Painéis Elétricos", icon:"circuit", image:"img/paineis/card-paineis-2.jpg",
    gallery:[
      "img/paineis/paineis-v1.jpg",
      "img/paineis/paineis-v2.jpg",
      "img/paineis/paineis-v3.jpg",
      "img/paineis/paineis-v4.jpg",
      "img/paineis/paineis-v5.jpg",
      "img/paineis/paineis-v6.jpg",
      "img/paineis/paineis-v7.jpg",
      "img/paineis/paineis-v8.jpg",
      "img/paineis/paineis-v9.jpg",
      "img/paineis/paineis-v10.jpg"
    ],
    card:"Painéis sob medida, prontos para entrar em operação.",
    topics:["Distribuição, comando e controle","Identificação de circuitos","Testes antes da entrega"],
    summary:"Montagem de painéis de distribuição, comando e controle, com organização, identificação e testes antes da entrega.",
    description:["Montagem de painéis elétricos de distribuição, comando e controle sob medida para cada aplicação industrial. O trabalho inclui a organização interna dos componentes, a identificação de circuitos e a conferência elétrica, com testes realizados antes da entrega — o painel chega à obra pronto para entrar em operação.","Todos os painéis são montados com componentes definidos em projeto e acompanhados por registro fotográfico e documentação técnica da montagem."],
    steps:["Análise do diagrama e da lista de materiais aprovada pelo cliente","Montagem mecânica de componentes e barramentos","Cabeamento, identificação e organização interna","Testes de continuidade, isolamento e funcionamento","Entrega com documentação e registro fotográfico"] },
  { slug:"aterramento-spda", title:"Aterramento e SPDA", short:"Aterramento e SPDA", icon:"shield", image:"img/aterramento/card-aterramento-foto.jpg",
    gallery:[
      "img/aterramento/aterramento-v1.jpg",
      "img/aterramento/aterramento-v2-recorte.jpg",
      "img/aterramento/aterramento-v4-recorte.jpg",
      "img/aterramento/aterramento-v6.jpg",
      "img/aterramento/aterramento-v7-recorte.jpg",
      "img/aterramento/aterramento-v8.jpg",
      "img/aterramento/aterramento-v9.jpg",
      "img/aterramento/aterramento-v10-recorte.jpg",
      "img/aterramento/aterramento-terrometro.jpg",
      "img/aterramento/aterramento-caixa-concreto.jpg"
    ],
    card:"Proteção de pessoas, equipamentos e instalações.",
    topics:["Malha de aterramento","Para-raios: captores e descidas","Medição de resistência"],
    summary:"Sistemas de aterramento e de proteção contra descargas atmosféricas (para-raios), dimensionados para proteger pessoas, equipamentos e instalações.",
    description:["Sistemas de aterramento e de proteção contra descargas atmosféricas projetados e executados para proteger pessoas, equipamentos e instalações. A DDP Elétrica realiza a malha de aterramento, as descidas, os captores e a equipotencialização, com medições de resistência e documentação dos resultados.","O dimensionamento considera as características do solo, a estrutura da edificação e os equipamentos instalados, garantindo um sistema compatível com a operação e com as exigências normativas."],
    steps:["Avaliação do solo e definição do dimensionamento","Execução da malha de aterramento, hastes e equipamentos","Instalação de captores, descidas e equipotencialização","Medição de resistência de aterramento","Relatório técnico com resultados, laudos e ART quando aplicável"] },
   { slug:"manutencao-eletrica", title:"Manutenção Preventiva e Corretiva", short:"Manutenção", icon:"wrench", image:IMG.manutencao,
    gallery:[
      "img/manutencao/manutencao-p074.jpg",
      "img/manutencao/manutencao-p026.jpg",
      "img/manutencao/manutencao-p031.jpg",
      "img/manutencao/manutencao-p028.jpg",
      "img/manutencao/manutencao-v5.jpg",
      "img/manutencao/manutencao-v6.jpg",
      "img/manutencao/manutencao-p061.jpg",
      "img/manutencao/manutencao-p062.jpg",
      "img/manutencao/manutencao-v9.jpg",
      "img/manutencao/manutencao-v10.jpg",
      "img/manutencao/manutencao-v11-logo.jpg",
      "img/manutencao/manutencao-v12-logo.jpg"
    ],
    card:"Atendimento programado e emergencial no Tocantins e em diversos estados.",
    topics:["Preventiva e corretiva","Termografia e medições","Relatórios técnicos, laudos e ART"],
    summary:"Manutenção elétrica programada e emergencial no Tocantins e em diversos estados, com relatório técnico com resultados, fotos, checklist e pendências, além de laudos e ART ao final de cada serviço.",
    description:["Manutenção elétrica preventiva programada e corretiva emergencial para indústrias e agroindústrias no Tocantins e em diversos estados. O atendimento é feito por equipe própria, com equipamentos de medição e procedimentos de segurança, incluindo inspeção termográfica e análise de painéis.","Ao final de cada serviço o cliente recebe um relatório técnico com os resultados das medições e testes, fotos, checklist e pendências identificadas, além de laudos e ART. Os custos de deslocamento, hospedagem e alimentação da equipe entram no orçamento."],
    steps:["Agendamento e inspeção inicial da instalação","Execução da manutenção com bloqueio e procedimentos de segurança","Medições, termografia e testes funcionais","Relatório técnico com resultados, laudos e ART","Recomendações e plano de manutenção contínua"],
    note:"Deslocamento, hospedagem e alimentação da equipe incluídos no orçamento." },
  { slug:"projetos-eletricos", title:"Projetos de Engenharia Elétrica", short:"Projetos Elétricos", icon:"ruler", image:"img/projetos/projetos-planta-1.png",
    gallery:[
      "img/projetos/projetos-planta-1.png",
      "img/projetos/projetos-planta-2.png",
      "img/projetos/projetos-planta-3.png"
    ],
    card:"Projetos com engenheiro eletricista responsável.",
    topics:["Aterramento e subestações","Estudo de seletividade","Entrega com ART"],
    summary:"Em parceria com engenheiro eletricista: projetos de aterramento, infraestrutura, motores elétricos e subestações, além de estudo de seletividade da proteção.",
    description:["Projetos de engenharia elétrica desenvolvidos em parceria com engenheiro eletricista responsável: aterramento, infraestrutura, motores elétricos, subestações e estudo de seletividade da proteção.","O projeto é entregue com memoriais, diagramas e dimensionamento compatível com a operação real da planta, servindo de base para a execução, para a manutenção e para futuras ampliações."],
    steps:["Levantamento técnico e definição de premissas","Dimensionamento e memorial descritivo","Diagramas unifilares e de proteção","Estudo de seletividade e coordenação","Entrega técnica com ART do responsável"] }
];

const PROJECTS = [
  { title:"Subestação com cabine metálica blindada", service:"Subestações", slug:"subestacoes", image:"img/subestacoes/card-subestacoes-hd.jpg", description:"Montagem eletromecânica completa da subestação, com cubículos de média tensão, transformador e interligações de baixa tensão." },
  { title:"Infraestrutura elétrica de armazém de grãos", service:"Instalações Industriais", slug:"instalacoes-eletricas-industriais", image:"img/projetos/armazem-graos.jpg", description:"Eletrocalhas, leitos, cabeamento de força e comando e iluminação industrial para ampliação da capacidade de armazenagem." },
  { title:"Painel de banco de capacitores", service:"Painéis Elétricos", slug:"paineis-eletricos", image:"img/projetos/banco-capacitores.jpg", description:"Montagem de painel de correção de fator de potência com identificação de circuitos e testes antes da energização." },
  { title:"Iluminação predial com LED embutido", service:"Instalações Industriais", slug:"instalacoes-eletricas-industriais", image:"img/projetos/iluminacao.jpg", description:"Substituição por luminárias LED de alta eficiência, com novos circuitos, quadros de iluminação e comissionamento." },
  { title:"Malha de aterramento e equipamentos", service:"Aterramento e SPDA", slug:"aterramento-spda", image:"img/aterramento/aterramento-v1.jpg", description:"Malha de aterramento, captores e descidas com medição de resistência e relatório técnico de conformidade." },
  { title:"Manutenção de CCM com bloqueio de segurança", service:"Manutenção", slug:"manutencao-eletrica", image:"img/projetos/ccm.jpg", description:"Reforma de CCM com substituição de componentes, reorganização de cabos, ensaios e relatório de execução." }
];

/* Para colocar o PDF de cada certificado, preencha "pdf" com o caminho do arquivo (ex.: "docs/nr10.pdf") */
const CERTS = [
  { title:"NR10 – Segurança em Instalações e Serviços em Eletricidade", category:"Norma de segurança", description:"Treinamento e reciclagem periódica da equipe técnica conforme a norma regulamentadora de segurança em eletricidade.", pdf:"" },
  { title:"NR35 – Trabalho em Altura", category:"Norma de segurança", description:"Capacitação para execução de atividades em altura com análise de risco, acesso seguro e linha de vida.", pdf:"" },
  { title:"NR33 – Segurança e Saúde nos Trabalhos em Espaços Confinados", category:"Norma de segurança", description:"Formação para entrada e trabalho em espaços confinados, com monitoramento de atmosfera e plano de resgate.", pdf:"" }
];