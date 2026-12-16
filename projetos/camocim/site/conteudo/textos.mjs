// Todo o texto do site novo, tirado do site atual da Fazenda Camocim (camocimorganic.com, lido em 16/12/2026).
// Nada aqui é inventado. Quando uma frase foi encurtada, o sentido é o do original; as fontes estão em
// ../raio-x/paginas/textos.md e ../raio-x/paginas/posts.md.

// ---------- Contatos (página Contato e rodapé do site atual) ----------
const zap = (numero, texto) => `https://api.whatsapp.com/send?phone=${numero}&text=${encodeURIComponent(texto)}`;
export const contatos = {
  endereco: "Rota do Carmo, Pedra Azul, Espírito Santo, 39970-000",
  mapa: "https://www.google.com/maps/search/?api=1&query=Fazenda+Camocim+Pedra+Azul+Domingos+Martins+ES",
  email: "comercial@camocimorganic.com",
  telefones: [
    ["Visita guiada", "(27) 99831-4502"],
    ["Cafeteria", "(27) 99916-1875"],
    ["Comercial", "(21) 98882-0929"],
    ["Faturamento", "(27) 99711-1670"],
    ["Administrativo", "(27) 99798-4506"],
  ],
  zapVisita: zap("5527998314502", "Olá! Gostaria de saber informações da visitação."),
  zapCafeteria: zap("5527999161875", "Olá! Gostaria de saber informações da cafeteria."),
  zapComercial: zap("5521988820929", "Olá. Gostaria de informação sobre "),
  numeroVisita: "5527998314502",
  instagram: "https://www.instagram.com/fazendacamocim/",
  youtube: "https://www.youtube.com/@fazendacamocim",
  loja: "https://www.cafecamocim.com.br/todos-os-produtos",
  cardapio: "https://www.camocimorganic.com/wordpress/wp-content/uploads/2025/10/menu-final-1.pdf",
  relatorioPT: "https://www.camocimorganic.com/wordpress/wp-content/uploads/2026/03/relatorio_impacto_2025-2026-2.pdf",
  relatorioEN: "https://www.camocimorganic.com/wordpress/wp-content/uploads/2026/03/impact-report-2025-2026-ingles-1.pdf",
  siteOficial: "https://www.camocimorganic.com/",
};

// Horários: as duas páginas do site atual dizem coisas diferentes. Os dois aparecem como estão
// e a confirmação está na lista de pedidos à fazenda (apresentacao.md).
export const horarios = {
  visitas: [["Quinta a domingo", "09:00 – 17:00"], ["Sexta-feira", "09:00 – 18:00"], ["Sábado, domingo e feriados", "09:00 – 18:00"]],
  cafeteria: [["Segunda a quinta", "09:00 – 18:00"], ["Sexta-feira", "09:00 – 18:00"], ["Sábado, domingo e feriados", "09:00 – 18:00"]],
};

// ---------- Os cafés (textos da página inicial do site atual) ----------
// "notas" = palavras que a própria fazenda usa para descrever o sabor. O simulador da aba Cafés
// só cruza o gosto da pessoa com essas palavras.
export const cafes = [
  {
    id: "jacu", nome: "Jacu Bird Coffee", curto: "Jacu", chamada: "um presente da natureza.",
    foto: "jacu-lata", fundo: "#0B0B0A", tinta: "#F4EFE8", palavra: "#EE373F",
    texto: "O Jacu Bird Coffee da Camocim Organic é um café orgânico e biodinâmico, cujos melhores grãos são selecionados na planta, pelo jacu, ave nativa da Mata Atlântica. O jacu habita áreas florestadas e conservadas, sua presença é um sinal de saúde ambiental.",
    texto2: "Na fazenda Camocim, existe uma vasta população de jacus pela adoção de práticas sustentáveis de cultivo e preservação florestal. Até bem pouco tempo, as aves seriam consideradas uma praga, pois consomem grande quantidade de café diariamente. O resultado é um café raro e exótico, com aroma e sabor únicos.",
    notas: "Blend de todas as variedades da fazenda, com peso maior dos cafés amarelos, preferido da ave. Sabor suave com acidez marcante, aromas frutais e florados.",
    gostos: ["fruta"], presente: true, familia: "Jacu",
  },
  {
    id: "camocim", nome: "Café Camocim", curto: "Camocim", chamada: "o sabor e a alma da Fazenda Camocim",
    foto: "camocim", fundo: "#F3DCCB", tinta: "#2A140A", palavra: "#E4471B",
    texto: "100% Arábica orgânico e biodinâmico, produzido na região da Pedra Azul, a 1.200 metros de altitude, em sistema agroflorestal. Toda a colheita é feita manualmente por uma equipe própria da fazenda.",
    texto2: "Os grãos são selecionados um a um e secos em terreiro suspenso. O Camocim pode ser cereja descascado, natural ou fermentado.",
    notas: "Notas de amêndoas, rapadura e caramelo, bom corpo, boa finalização e acidez equilibrada. Perfeito para o dia a dia.",
    gostos: ["doce"], familia: "Camocim",
  },
  {
    id: "casa-sloper", nome: "Café Casa Sloper", curto: "Casa Sloper", chamada: "desde 1899, na embalagem",
    foto: "casa-sloper", fundo: "#3A0B0D", tinta: "#F7E9E4", palavra: "#F2343A",
    texto: "Feito com grãos 100% Arábica, o Café Casa Sloper tem sabor e aroma suave e doce.",
    texto2: "A torra é feita em ponto médio escuro, preservando as características e os nutrientes presentes no grão.",
    notas: "Notas de frutas, acidez madura e corpo elevado. Torra média escura.",
    gostos: ["corpo", "fruta"], familia: "Casa Sloper",
  },
  {
    id: "moka", nome: "Café Moka", curto: "Moka", chamada: "Mokinha para os íntimos.",
    foto: "moka", fundo: "#F6DFE2", tinta: "#33141B", palavra: "#C8546C",
    texto: "O Moka da Camocim é uma mutação natural que ocorre na planta do café: um fruto produz apenas 1 grão ao invés de se dividir em 2, como de costume.",
    texto2: "Esse fato resulta em mais intensidade de sabor e maior concentração de açúcar no grão.",
    notas: "No sensorial, um café intenso e doce.",
    gostos: ["intenso"], familia: "Moka",
  },
  {
    id: "icatu", nome: "Icatu Amarelo", curto: "Icatu", chamada: "edição especial",
    foto: "icatu", fundo: "#241B14", tinta: "#F1E6D8", palavra: "#E3A85A",
    texto: "Essa edição especial faz parte dos experimentos da fazenda com novos sabores e aromas: um café envelhecido nas câmaras frias da Camocim a −25 °C por 18 meses.",
    texto2: "Na boca prevalece a evolução dos sabores da maturação dos frutos verdes, azeitonas pretas, madeira e cacau. Baixo amargor e doçura evoluída. Uma experiência diferente.",
    notas: "Aromas de frutas secas, madeiras nobres, chocolate amargo e nozes.",
    aviso: "No site atual: disponibilidade somente na Fazenda Camocim.",
    gostos: ["chocolate"], familia: "Icatu",
  },
  {
    id: "microlote", nome: "Café Microlote", curto: "Microlote", chamada: "os melhores cafés da fazenda",
    foto: "microlote", fundo: "#DDE8E5", tinta: "#102A2B", palavra: "#1C6E72",
    texto: "Os microlotes da Camocim são varietais que representam os melhores cafés da fazenda. Hoje a Camocim cultiva 08 variedades de café diferentes, que geram esses pequenos lotes.",
    texto2: "São os cafés mais premiados da casa, com prêmios como o Cup of Excellence, na variedade Catucaí Açu. Pequenas quantidades e excelente bebida.",
    notas: "Disponibilidade de acordo com o estoque na fazenda.",
    gostos: ["premiado"], familia: "Microlote",
  },
];

// Os outros produtos da fazenda (textos da página inicial)
export const daFazenda = [
  { id: "cascara", nome: "Cáscara de café", foto: "cascara", familia: "Da fazenda",
    texto: "Pouco difundida no Brasil, a cáscara é muito apreciada na cena europeia de cafés especiais. A infusão pode ser consumida quente ou gelada, sozinha ou com frutas e especiarias como laranja, limão, gengibre e canela.",
    notas: "Agradável doçura e acidez característica do fruto. Aroma que lembra o chá de hibisco e corpo licoroso." },
  { id: "mel", nome: "Mel da flor do café", foto: "mel", familia: "Da fazenda",
    texto: "Produzido durante a florada do café, quando as colmeias são posicionadas junto aos cafezais.",
    notas: "Mel menos doce e com grande consistência." },
  { id: "geleia", nome: "Geleia artesanal", foto: "geleia", familia: "Da fazenda",
    texto: "Pitanga, amora e jabuticaba: produzidas à base de frutas orgânicas.",
    notas: "Sabor e qualidade incomparáveis." },
];

// ---------- A fazenda (página Sobre a fazenda) ----------
export const linhaDoTempo = [
  { ano: "1962", foto: "olivar-1962", alt: "Olivar Araújo na lavoura de café",
    texto: "A Fazenda Camocim é comprada pelo empresário Olivar Araújo, superintendente do Grupo Casa Sloper e um dos fundadores da Aracruz Celulose, também conhecido como “colecionador de árvores”. Durante 30 anos ele replantou árvores, protegeu nascentes e recuperou o solo. Plantava também árvores exóticas, principalmente eucalipto, pinus, araucária e liquidâmbar, esta última o símbolo da Camocim." },
  { ano: "1996", foto: "henrique-1996", alt: "Henrique Sloper Araújo na cafeteria da fazenda",
    texto: "Começa o cultivo do café, com o empresário Henrique Sloper Araújo, que também foi presidente da BSCA (Brazil Specialty Coffee Association). A escolha: um café de alta qualidade, orgânico, sem defensivos agrícolas e sem agrotóxicos. Mais tarde a fazenda aperfeiçoou a técnica e passou a produzir café biodinâmico." },
  { ano: "1999", foto: "selo-ibd", marca: true, alt: "Selos IBD e Produto Orgânico Brasil",
    texto: "A Camocim é certificada pelo IBD (Instituto Biodinâmico), que garante a produção sem nenhum aditivo químico. A certificação tem credibilidade internacional e é monitorada por instituições como a IFOAM, da Inglaterra; DAR, da Alemanha; USDA, dos Estados Unidos; e JAS, do Japão." },
  { ano: "2006", foto: "jacu-2006", alt: "Embalagem do Jacu Bird sobre a máquina de espresso",
    texto: "Começa a produção do Café do Jacu, exclusivo da Fazenda Camocim, feito a partir da seleção dos melhores grãos feita pelo jacu. A primeira produção foi de poucos quilos; em 2008 chegou a cerca de 150 quilos por ano. 80% vão para países como França, Japão, Austrália e Estados Unidos." },
  { ano: "2008", foto: "selo-demeter", marca: true, alt: "Selo Demeter",
    texto: "A fazenda recebe a certificação Demeter, que identifica no mundo todo os produtos biodinâmicos. Os produtos Demeter fazem parte de uma rede ecológica internacional ligada à Demeter International, sediada na Alemanha." },
];

export const qualidade = [
  "A Camocim tem laboratório próprio e faz provas do café verde, torrado e moído, para garantia e controle da qualidade, avaliando a doçura, a torra e outros elementos, a fim de garantir a pureza e o sabor do café que chega ao público.",
  "Pesquisas mostram que as grandes marcas do mercado nacional apresentam mais de 2% de contaminação (acima do limite de 1% permitido pela legislação brasileira). A contaminação acontece normalmente na armazenagem e no processo de industrialização, e não na plantação.",
];

export const biodinamismo = [
  "A biodinâmica busca renovar o manejo agrícola, curar os solos e produzir alimentos que verdadeiramente nutrem os seres humanos. A agricultura biodinâmica não utiliza adubos sintéticos, agrotóxicos, sementes transgênicas, antibióticos ou hormônios.",
  "Ela se baseia nos conhecimentos sistematizados do filósofo Rudolf Steiner e compreende a relação solo-planta-animal-homem-cosmos. Usa preparados homeopáticos à base de esterco de vacas, minerais e plantas medicinais, que promovem a revitalização do solo.",
  "Na Fazenda Camocim, a equipe segue um calendário biodinâmico próprio, que analisa o momento propício para cuidar de cada parte da planta.",
];

export const pilaresROC = [
  ["Saúde do solo e gestão da terra", "o aumento da matéria orgânica e da vida no solo ao longo do tempo e o sequestro de carbono."],
  ["Bem-estar animal", "como a empresa gera condições favoráveis para a vida animal e valoriza a biodiversidade."],
  ["Justiça social do agricultor e dos trabalhadores", "a estabilidade econômica e a dignidade dos agricultores e trabalhadores rurais."],
];

// Depoimentos reais, dos artigos do site atual (com nome e cargo como estão lá)
export const vozes = [
  { foto: "dryelle", nome: "Dryelle Peterle", cargo: "Equipe Camocim",
    texto: "Trabalho na Fazenda Camocim há 10 anos. Sou apaixonada pelas belezas e preservação da fazenda. Trabalhar com as certificações é um aprendizado constante que envolve muita responsabilidade e ação." },
  { foto: "andrew-barnett", nome: "Andrew Barnett", cargo: "CEO da Linea Caffe, EUA",
    texto: "Estou muito feliz com a notícia maravilhosa da recente certificação ROC da Camocim Organic. Todos os cafés que compramos, torramos e servimos são 100% orgânicos. Sou um grande fã do ROC e dos seus esforços para proteger nosso planeta Terra." },
  { foto: "henrique-retrato", nome: "Henrique Sloper", cargo: "CEO da Fazenda Camocim",
    texto: "Para nós da Camocim, os certificados consolidam os nossos esforços e práticas agrícolas sustentáveis. Além de exaltar a nossa essência: produzir cafés especiais de alta qualidade em uma relação de respeito, conexão e preservação da natureza." },
];

export const selos = [
  ["selo-ibd", "IBD e Produto Orgânico Brasil"], ["selo-demeter", "Demeter"], ["selo-roc", "Regenerative Organic Certified"],
  ["selo-bsca", "BSCA, Brazil Specialty Coffee Association"], ["selo-fairtrade", "Fair Trade Certified"],
  ["selo-coe", "Cup of Excellence Brasil 2017"], ["selo-renaissance", "La Renaissance des Appellations"],
];

// ---------- O jacu (página Café do Jacu e artigo da fundação) ----------
export const jacu = {
  origem: [
    "Composto por um blend de cafés orgânicos e biodinâmicos, seus melhores grãos são selecionados naturalmente pelo jacu, ave nativa da Mata Atlântica que habita áreas florestadas e conservadas.",
    "O pássaro escolhe os melhores frutos para sua alimentação e, após a digestão, expele os grãos limpos, originando o que é considerado um dos melhores cafés do mundo. Esse processo natural garante pureza e autenticidade, sem intervenção humana no controle da seleção.",
  ],
  internacional: [
    "Os cafés e produtos biodinâmicos da Fazenda Camocim já foram exportados para 27 países na Europa, Oceania, EUA e Ásia.",
    "O Jacu Bird Coffee é reconhecido como um dos cafés mais exóticos e valiosos do Brasil. Seu pioneirismo e respeito à biodiversidade fazem da Camocim um símbolo de sustentabilidade e qualidade internacional.",
  ],
  fundacao: [
    "Infelizmente algumas espécies de aves ainda sofrem com caça ilegal, atropelamento e destruição de habitats. Uma delas é o jacu (Penelope obscura). Como espécie primariamente de florestas, ele prefere as matas mais preservadas para se alimentar, fazer ninho e repousar.",
    "Desde 2015, a Camocim soma esforços com o Instituto da Biodiversidade (IBIO), que atua há mais de 20 anos com pesquisa científica e educação ambiental, para monitorar o jacu e os demais animais da fazenda.",
    "Já foram identificados mamíferos de médio porte, como quati, guaxinim, paca, capivara, macaco sagui, macaco-prego e tatu. Preservar o jacu é preservar muitas outras espécies da Mata Atlântica.",
  ],
  passos: ["Manter o monitoramento do jacu constante e incrementar novos estudos.", "Estender para outras espécies da região, com foco no envolvimento da comunidade na preservação do entorno.", "Desenvolver novas parcerias para viabilizar a expansão do projeto."],
};

// ---------- Casa do Café e visitas (páginas Casa do Café e Contato) ----------
export const casa = [
  "No coração da Fazenda Camocim e aos pés da produção que se espalha entre a Mata Atlântica, a Casa do Café abre as portas da Camocim para visitantes durante todo o ano.",
  "Às margens de uma lagoa e cercada pelo verde da natureza, a Casa do Café é um convite a desacelerar. Aqui você prova os cafés biodinâmicos da fazenda, incluindo os raros Jacu Bird Coffee, Mokinha e o clássico Camocim Cereja Descascado, do espresso ao coado, do gelado ao mais intenso.",
  "Acompanhando o café, um cardápio artesanal de tortas frescas, pães de queijo quentinhos, bolos caseiros, lanches criativos e drinks especiais, com ingredientes selecionados e frescos da região.",
];

// Valores por pessoa como estão na página Contato do site atual (lidos em 16/12/2026).
// Quem confirma: a equipe de visitação da fazenda, no WhatsApp. Sem preço = orçamento.
export const visitas = [
  { id: "tecnica", nome: "Visita Técnica", valor: 90, duracao: "Cerca de 40 minutos", horarios: ["11h", "14h"],
    itens: ["Conhecer a história da fazenda.", "Visita à lavoura de café.", "Explorar a área de processamento.", "Descobrir as principais características dos cafés."] },
  { id: "harmonizacao", nome: "Visita Técnica com Harmonização", valor: 180, duracao: "Cerca de 2 horas", horarios: [],
    itens: ["Conhecer a história da Fazenda Camocim.", "Visitar a lavoura de café.", "Explorar a área de processamento.", "Degustar três cafés (Camocim, Jacu e Moka) harmonizados com queijos, brownie e geleia da casa."] },
  { id: "guiada", nome: "Visita Guiada", valor: null, duracao: "", horarios: [],
    itens: ["Começa na cafeteria da fazenda, com a degustação do chá da casca do café.", "O grupo conhece os espaços da fazenda, a lavoura e a área de produção.", "Termina na cafeteria, com a harmonização de três cafés (Camocim, Jacu e Moka) com brownie, queijos e geleia da casa."] },
  { id: "evento", nome: "Evento na fazenda", valor: null, duracao: "", horarios: [],
    itens: ["Locação de espaço para eventos na Fazenda Camocim."] },
];

// ---------- Diário (blog, imprensa e responsabilidade ambiental do site atual) ----------
const B = "https://www.camocimorganic.com/";
export const diario = [
  { tipo: "Responsabilidade ambiental", titulo: "Somos Biodinâmicos", data: "18/11/2025", foto: "biodinamicos", link: B + "somos-biodinamicos/",
    resumo: "A biodinâmica busca renovar o manejo agrícola, curar os solos e produzir alimentos que verdadeiramente nutrem os seres humanos." },
  { tipo: "Responsabilidade ambiental", titulo: "Praticamos a agricultura orgânica regenerativa", data: "18/11/2025", foto: "cerejas-galho", link: B + "praticamos-a-agricultura-organica-regenerativa/",
    resumo: "A primeira fazenda e empresa brasileira de cafés especiais a ter a certificação Regenerative Organic Certified (ROC)." },
  { tipo: "Responsabilidade ambiental", titulo: "Jacu Bird Wildlife Foundation", data: "18/11/2025", foto: "jacu-galho", link: B + "jacu-bird-wildlife-foundation-2/",
    resumo: "Bioindicador de florestas: o monitoramento do jacu e dos animais da fazenda, com o Instituto da Biodiversidade." },
  { tipo: "Na imprensa", titulo: "Café Jacu, que custa R$ 1,6 mil o quilo, atrai consumidor brasileiro", foto: "henrique-lavoura", link: B + "cafe-jacu-que-custa-r-16-mil-o-quilo-atrai-consumidor-brasileiro/",
    resumo: "Vendas avançam porque a população passou a conhecer o produto e muitas cafeterias surgiram pelo país." },
  { tipo: "Na imprensa", titulo: "Do café ao camarão: Prêmio Fazenda Sustentável reconhece boas práticas no campo", foto: "premio-sustentavel", link: B + "do-cafe-ao-camarao-premio-fazenda-sustentavel-reconhece-boas-praticas-no-campo-ouca-o-comentario/",
    resumo: "O prêmio deste ano recebeu um número recorde de inscrições: 114 fazendas com 30 diferentes atividades produtivas." },
  { tipo: "Na imprensa", titulo: "Conheça a Fazenda Camocim, que produz o café mais caro do Brasil", foto: "henrique-jacu", link: B + "conheca-a-fazenda-camocim-que-produz-o-cafe-mais-caro-do-brasil/",
    resumo: "Vencedora na categoria médias propriedades do Prêmio Fazenda Sustentável, a Camocim mantém área de preservação três vezes maior do que a de cultivo de café." },
  { tipo: "Notícias", titulo: "O significado do orgânico em um mundo industrializado", foto: "cerejas-mao", link: B + "o-significado-do-organico-em-um-mundo-industrializado/",
    resumo: "Escolher o caminho do orgânico é reafirmar o valor do tempo, da biodiversidade e da saúde, do solo, do alimento e das pessoas." },
  { tipo: "Notícias", titulo: "Os cultivos orgânicos e biodinâmicos", foto: "terreiro-maos", link: B + "os-cultivos-organicos-e-biodinamicos/",
    resumo: "Na Fazenda Camocim, todos os cafés são cultivados com base nos princípios da agricultura orgânica e biodinâmica." },
];
