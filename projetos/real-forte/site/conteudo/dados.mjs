// =====================================================================
// DADOS DO SITE · Real Forte Consultoria (proposta do Real Forte Lab)
// ---------------------------------------------------------------------
// COMO EDITAR: tudo o que aparece no site sai deste arquivo e de dois
// arquivos gerados a partir do site antigo:
//   conteudo/textos.json   -> textos dos serviços, história, depoimentos, cursos
//   conteudo/imagens.json  -> fotos e logos (arquivo, largura, altura, texto alternativo)
// Depois de editar, rode:  npm run build   (gera as páginas e a pasta dist/)
//
// REGRA: nada aqui é inventado. Os textos vêm do site antigo
// (realforteconsultoria.com.br, lido em 14/12/2026). O que o Pixel escreveu
// de novo (frases da triagem, agrupamento dos serviços, chamadas curtas)
// está marcado com "TEXTO NOVO" e precisa da revisão da Real Forte.
// =====================================================================
import { readFileSync } from "node:fs";

const ler = (arq) => JSON.parse(readFileSync(new URL(arq, import.meta.url), "utf8"));
export const textos = ler("./textos.json");
export const imagens = ler("./imagens.json");

// Procura uma imagem pelo grupo e pela chave (ex.: img("equipe", "tayo"))
export function img(grupo, chave) {
  const achada = imagens[grupo].find((i) => i.chave === chave);
  if (!achada) throw new Error(`Imagem não encontrada: ${grupo}/${chave}`);
  return achada;
}

// ---------- A empresa (tudo do site antigo) ----------
export const empresa = {
  nome: "Real Forte Consultoria",
  razao: "Real Forte Consultoria Ltda",
  desde: "1982",
  fundacao: "01 de maio de 1982",
  anos: 44, // número que a própria empresa usa no banner da home ("44 anos sendo médicos de empresas")
  frase: "Somos médicos de empresas",
  fraseBanner: "44 anos sendo médicos de empresas",
  slogan: "Movimentando ideias, implantando mudanças, gerando resultados",
  email: "contato@realforteconsultoria.com.br",
  telefoneFixo: { texto: "(27) 3227-3711", link: "tel:+552732273711" },
  whatsapp: { texto: "(27) 99977-2126", numero: "5527999772126", link: "tel:+5527999772126" },
  endereco: {
    rua: "Rua José Farias, 160, sala 103",
    bairro: "Santa Luíza",
    cidade: "Vitória",
    uf: "ES",
    cep: "29045-300",
    mapa: "https://goo.gl/maps/wDKc3enTYN42",
  },
  redes: [
    { nome: "Instagram", url: "https://www.instagram.com/realforteconsultoria/" },
    { nome: "LinkedIn", url: "https://www.linkedin.com/company/real-forte-consultoria/" },
    { nome: "Facebook", url: "https://www.facebook.com/RealForteConsultoriaEmpresarial/" },
  ],
  curriculos: "http://curriculos.realforteconsultoria.com.br/",
  siteAntigo: "https://realforteconsultoria.com.br/",
};

// Monta o link do WhatsApp com a mensagem pronta
export function linkWhats(mensagem) {
  return `https://wa.me/${empresa.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;
}

// ---------- Menu: as mesmas palavras do menu do site antigo ----------
export const menu = [
  { rotulo: "Início", href: "index.html", chave: "inicio" },
  { rotulo: "Empresa", href: "empresa.html", chave: "empresa" },
  { rotulo: "Serviços", href: "servicos.html", chave: "servicos" },
  { rotulo: "Cursos", href: "cursos.html", chave: "cursos" },
  { rotulo: "Equipe", href: "equipe.html", chave: "equipe" },
  { rotulo: "Clientes", href: "clientes.html", chave: "clientes" },
  { rotulo: "Parceiros", href: "parceiros.html", chave: "parceiros" },
  { rotulo: "Depoimentos", href: "depoimentos.html", chave: "depoimentos" },
  { rotulo: "Contato", href: "contato.html", chave: "contato" },
  { rotulo: "Currículo", href: "curriculo.html", chave: "curriculo" },
];

// ---------- Equipe (textos copiados da página Equipe do site antigo) ----------
export const equipe = [
  {
    chave: "tayo",
    nome: "Tayo Mattos de Almeida",
    papel: "Sócio e Conselheiro Master",
    registro: "CRC/ES 3290/O-9",
    bio: [
      "Mestre em Contabilidade e Finanças (Utah/USA); Auditor-Perito Contador (CRC/ES 3290/O-9). Sócio e Conselheiro Master da Real Forte Consultoria Ltda, especializado em Controladoria e Análise Corporativa, Avaliação de Empresas, Reorganização Societária, Sucessão em Empresa Familiar, Ética e Espiritualidade no Trabalho, Professor (aposentado) da UFES em Auditoria Econômico-Financeira.",
      "Atua também como Diretor da Agropecuária Vale do Rio do Sul Ltda; Presidente da FAS Fraternidade Arautos da Sabedoria e da ASSOVERDE Associação dos Amigos dos Vales Verdes. Atuou como Gerente/Diretor da Carboindustrial S/A e Carboderivados S/A.",
    ],
    listas: [],
    email: "tayo@realforteconsultoria.com.br",
    telefones: ["(27) 99941-9368", "(27) 99962-9130", "(27) 3019-6535"],
  },
  {
    chave: "wanderley",
    nome: "Wanderley Dadalto",
    papel: "Consultor Líder da Unidade de Consultoria e Projetos",
    registro: "CRC-ES 12.461/O-0 · CRA-ES 28.938",
    bio: [
      "Consultor Empresarial, desde 1992, CRC-ES 12.461/O-0 e CRA-ES 28.938, atua em pequenas, médias e grandes empresas de diversos segmentos; especialista em elaboração de Projetos Econômicos, Gestão Estratégica, Diagnóstico, Prognóstico e Recomendações Empresariais Planejamento Estratégico, Plano de Negócios, Avaliação de Empresas (Valuation), Mentoria Empresarial, Governança Corporativa em Empresas Familiares, Formatação de Negócios no modelo de Franquia e expertise de varejo e mercado de consumo – físico e digital.",
    ],
    listas: [
      {
        titulo: "Formação Acadêmica",
        itens: [
          "Mestrado em Administração de Empresas", "PÓS-MBA em Inteligência Empresarial",
          "MBA em Holding, Planejamento Societário e Sucessório", "MBA em Gestão de Vendas",
          "MBA em Varejo Físico e Online", "MBA em Varejo e Mercado de Consumo", "MBA em Gestão de Negócios",
          "MBA em Governança Corporativa e Gestão Estratégica", "MBA em Controladoria e Finanças",
          "MBA em Gestão Empresarial", "Bacharel em Ciências Contábeis", "Tecnólogo em Processos Gerenciais",
        ],
      },
      {
        titulo: "Membro",
        itens: [
          "IBGC – Instituto Brasileiro de Governança Corporativa",
          "IBEF-ES – Instituto Brasileiro de Executivos de Finanças",
          "IBEVAR – Instituto Brasileiro de Executivos de Varejo & Mercado de Consumo",
        ],
      },
    ],
    email: "wdadalto@realforteconsultoria.com.br",
    telefones: ["(27) 99977-2126"],
  },
  {
    chave: "michaela",
    nome: "Anne Michaela Gomes de Almeida",
    papel: "Sócia e Consultora Líder da Unidade de Recursos Humanos",
    registro: "CRP 16/1730",
    bio: [
      "Psicóloga (CRP 16/1730), Mestre em Administração pela FUCAPE, pós-graduada em Gestão de Pessoas pela FGV, pós-graduanda em Terapia Sistêmica Familiar pela FDV/CRESCENT e especialista de Psicologia Organizacional e do Trabalho pela CFP.",
      "Principal área de atuação: Consultoria em Gestão de Pessoas e Processos, Implantação do setor de RH, Avaliação psicológica e de potencial, Recrutamento e Seleção, Plano de Cargos e Salários, Pesquisa de Clima e Treinamentos em geral como sócia e consultora em Gestão de Pessoas.",
      "Possui em seu histórico profissional atuação com mais de 10 anos de Consultoria em RH, além de ter trabalho como Gerente de Recursos Humanos, docente em Graduação e Pós-graduação nas faculdades Pitágoras e Multivix. Consultora líder da unidade de Recursos Humanos.",
    ],
    listas: [],
    email: "amichaela@realforteconsultoria.com.br",
    telefones: ["(27) 99989-9243"],
  },
  {
    chave: "filipe",
    nome: "Filipe Vilela Andrade",
    papel: "Sócio consultor da Unidade de Consultoria e Projetos",
    registro: "Engenheiro de Produção (UFOP)",
    bio: [
      "Consultor empresarial, desde 2013, com atuação em empresas de diversos portes e segmentos. Engenheiro de Produção pela Universidade Federal de Ouro Preto, com MBA Executivo em Gestão Estratégica de Negócios pela FUCAPE Business School, MBA em Gestão de Pessoas pela USP/Esalq e Consultor Organizacional pela FGV.",
      "Especialista em análises empresariais, identificação de oportunidades e desenvolvimento de estratégias com foco em melhoria de resultados. Atuação na unidade de Consultoria e Projetos Econômicos nas áreas de Diagnóstico, Prognóstico e Recomendações Empresariais, Planejamento Estratégico, Gestão de Pessoas, Varejo e Mercado de Consumo, Planejamento Comercial, Avaliação de Empresas, Governança Corporativa em Empresas Familiares, Projetos Econômicos, Financeiros e Orçamentários e Planos de Negócios.",
    ],
    listas: [],
    email: "fvilela@realforteconsultoria.com.br",
    telefones: ["(27) 99611-1989"],
  },
  {
    chave: "karini",
    nome: "Karini De Marchi Frigini",
    papel: "Consultora empresarial",
    registro: "CRC ES-021514/0-5",
    bio: [
      "Consultora empresarial, desde 2009, CRC ES-021514/0-5, com atuação em empresas de diversos portes e segmentos. Bacharel em Ciências Contábeis pela FACCL, com Pós-graduação em Gestão da Qualidade e Produtividade pela FUCAPE Business School.",
      "Consultora, Auditora e Instrutora de Sistemas de Gestão, especialista em implantação e certificação de Sistemas de Gestão de Qualidade e Produtividade, Meio Ambiente, Saúde e Segurança, Modelo de Excelência em Gestão e Mapeamento de Processos. Com experiência prática como Gestora de Sistemas de Gestão, atuando a muitos anos com temas relacionados a Qualidade e Produtividade, Meio Ambiente, Saúde e Segurança, Modelo de Excelência em Gestão e Mapeamento de Processos.",
    ],
    listas: [],
    email: "karini@realforteconsultoria.com.br",
    telefones: ["(27) 99950-5940"],
  },
];

// ---------- Serviços ----------
// nome = título exato da página no site antigo.
// curto = rótulo da casa do tabuleiro (TEXTO NOVO: só encurta o nome).
// sintoma = frase da triagem (TEXTO NOVO, tirada do próprio texto do serviço; a Real Forte revisa).
// quem = consultores cujo currículo, no site antigo, cita aquela área.
// grupo = especialidade para o filtro (TEXTO NOVO: agrupamento do Pixel).
export const grupos = [
  { chave: "estrategia", nome: "Estratégia e gestão" },
  { chave: "financas", nome: "Finanças e valor" },
  { chave: "mercado", nome: "Mercado e expansão" },
  { chave: "pessoas", nome: "Pessoas e família" },
  { chave: "formacao", nome: "Formação" },
];

export const servicos = [
  { slug: "diagnostico-empresarial", curto: "Diagnóstico Empresarial", grupo: "estrategia", quem: ["wanderley", "filipe"],
    sintoma: "Algo trava a empresa e eu não sei a causa" },
  { slug: "planejamento-estrategico", curto: "Planejamento Estratégico", grupo: "estrategia", quem: ["wanderley", "filipe"],
    sintoma: "Falta um rumo claro para os próximos anos" },
  { slug: "consultoria-organizacional", curto: "Consultoria Organizacional", grupo: "estrategia", quem: ["filipe"],
    sintoma: "Quero apoio contínuo nas grandes decisões" },
  { slug: "plano-de-negocios-business-plan", curto: "Plano de Negócios", grupo: "estrategia", quem: ["wanderley", "filipe"],
    sintoma: "Tenho uma oportunidade e preciso saber se é viável" },
  { slug: "consultoria-financeira-e-orcamentaria", curto: "Financeira e Orçamentária", grupo: "financas", quem: ["filipe"],
    sintoma: "O caixa e o orçamento não fecham" },
  { slug: "avaliacao-de-empresas-valuation", curto: "Valuation", grupo: "financas", quem: ["tayo", "wanderley", "filipe"],
    sintoma: "Preciso saber quanto vale a empresa" },
  { slug: "auditoria-pericia-e-controladoria", curto: "Auditoria, Perícia e Controladoria", grupo: "financas", quem: ["tayo"],
    sintoma: "Não confio nos números e nos controles" },
  { slug: "planejamento-comercial", curto: "Planejamento Comercial", grupo: "mercado", quem: ["filipe"],
    sintoma: "As vendas não andam junto com a estratégia" },
  { slug: "formatacao-de-franquias", curto: "Formatação de Franquias", grupo: "mercado", quem: ["wanderley"],
    sintoma: "Quero transformar o negócio em franquia" },
  { slug: "governanca-corporativa", curto: "Governança em Empresa Familiar", grupo: "pessoas", quem: ["tayo", "wanderley", "filipe"],
    sintoma: "A família e a empresa estão se misturando" },
  { slug: "recursos-humanos", curto: "Recursos Humanos", grupo: "pessoas", quem: ["michaela", "filipe"],
    sintoma: "Contratar, avaliar e manter gente boa está difícil" },
  { slug: "cursos-e-palestras", curto: "Cursos e Palestras", grupo: "formacao", quem: ["wanderley", "filipe"],
    sintoma: "Quero capacitar a minha equipe" },
].map((s) => {
  const blocos = textos.servicos[s.slug] || [];
  const primeiro = blocos.find((b) => b.tipo === "p");
  return {
    ...s,
    nome: textos.titulos[s.slug].replace(/\s+/g, " "),
    // O resumo é o primeiro parágrafo do serviço no site antigo
    resumo: s.slug === "cursos-e-palestras"
      ? "Os cursos da Real Forte: Planejamento Estratégico de Negócios, Formação de Consultores Empresariais, Governança Corporativa, Gestão para Resultados e cursos In Company."
      : primeiro ? primeiro.t : "",
    blocos,
    pagina: s.slug === "cursos-e-palestras" ? "cursos.html" : `servico-${s.slug}.html`,
    icone: imagens.icones.find((i) => i.chave === s.slug) || null,
    iconeAzul: imagens.iconesAzuis.find((i) => i.chave === s.slug) || null,
  };
});

// ---------- Depoimentos: os 11 do site antigo, com foto e link da empresa ----------
const fotoDoAutor = {
  "Gustavo Lima": "gustavo-lima", "Alexandre Fiorot": "alexandre-fiorot", "Cleverson Pancieri": "cleverson-pancieri",
  "Paulo Vieira Pinto": "paulo-vieira-pinto", "Flavio Figueiredo Assis": "flavio-assis",
  "Elson Conde Oliveira": "elson-conde-oliveira", "Valeria Conde Oliveira": "valeria-conde-oliveira",
  "Wesley Magno Dalapicola": "wesley-dalapicola", "Adriano Nicchio": "adriano-nicchio",
  "Rogerio Massucatti": "rogerio-massucatti", "Elson Filho": "elson-filho",
};
// Links que o próprio site antigo colocava no nome da empresa de cada autor
const siteDoAutor = {
  "Gustavo Lima": "http://www.grupolima.net.br/", "Alexandre Fiorot": "http://www.fiorot.adv.br/",
  "Cleverson Pancieri": "http://www.cafemeridiano.com.br/", "Paulo Vieira Pinto": "http://centrocontabiles.com.br/site/",
  "Flavio Figueiredo Assis": "http://www.lecard.com.br/", "Elson Conde Oliveira": "http://www.elsons.com.br/",
  "Valeria Conde Oliveira": "http://www.elsons.com.br/", "Wesley Magno Dalapicola": "http://vitoriaindustrial.com.br/",
  "Adriano Nicchio": "http://www.nicchiocorretora.com.br/", "Rogerio Massucatti": "http://www.plenatelecom.com.br/",
  "Elson Filho": "http://www.elsons.com.br/",
};
export const depoimentos = textos.depoimentos.map((d) => ({
  ...d,
  foto: img("depoimentos", fotoDoAutor[d.autor]),
  site: siteDoAutor[d.autor] || null,
}));

// ---------- História: marcos do monitor (datas tiradas dos parágrafos da página História) ----------
export const marcos = [
  { ano: "1982", titulo: "Fundação", paragrafos: [0, 1, 2] },
  { ano: "1992–2002", titulo: "Primeiro ciclo de reorganização", paragrafos: [3] },
  { ano: "2009", titulo: "Unidade de Recursos Humanos", paragrafos: [4] },
  { ano: "2016", titulo: "34 anos e novo sócio", paragrafos: [5] },
  { ano: "2026", titulo: "44 anos sendo médicos de empresas", paragrafos: [] }, // banner da home
];
// Correção de digitação do site antigo (registrada nas pendências): "Real State" -> "Real Estate"
export const historia = textos.historia.map((p) => p.replace("Real State", "Real Estate"));

// ---------- Cursos ----------
export const cursos = [
  {
    slug: "planejamento-estrategico-de-negocios",
    nome: "Planejamento Estratégico de Negócios",
    pagina: "curso-planejamento-estrategico-de-negocios.html",
    cartaz: img("cursos", "cartaz-planejamento-estrategico-de-negocios"),
    cabecalho: img("cursos", "cabecalho-pen"),
    artes: ["pen-publico-alvo", "pen-carga-horaria", "pen-conteudos-extras", "pen-material-didatico"].map((c) => img("cursos", c)),
    blocos: textos.cursos["planejamento-estrategico-de-negocios"],
    inscricao: null,
  },
  {
    slug: "formacao-de-consultores-empresariais",
    nome: "Formação de Consultores Empresariais",
    pagina: "curso-formacao-de-consultores-empresariais.html",
    cartaz: img("cursos", "cartaz-formacao-de-consultores"),
    cabecalho: img("cursos", "cabecalho-formacao-de-consultores"),
    artes: ["formacao-publico-alvo", "formacao-carga-horaria"].map((c) => img("cursos", c)),
    blocos: textos.cursos["formacao-de-consultores-empresariais"],
    inscricao: { texto: "Inscrição (formulário da Real Forte)", url: "https://forms.gle/J5n4rUw5xV22HQzN6", arte: img("cursos", "formacao-inscreva-se") },
  },
];
// Cartazes da página "Cursos e Palestras" do site antigo, com o destino de cada um
export const cartazes = [
  { arte: img("cursos", "cartaz-planejamento-estrategico-de-negocios"), href: "curso-planejamento-estrategico-de-negocios.html", rotulo: "Ver o curso" },
  { arte: img("cursos", "cartaz-cursos-in-company"), href: "https://lp.rlkpro.com/l/2iDe3fABF1136", rotulo: "Solicitar orçamento", externo: true },
  { arte: img("cursos", "cartaz-governanca-corporativa"), href: null, rotulo: "Em breve (como no site antigo)" },
  { arte: img("cursos", "cartaz-gestao-para-resultados"), href: null, rotulo: "Em breve (como no site antigo)" },
  { arte: img("cursos", "cartaz-formacao-de-consultores"), href: "curso-formacao-de-consultores-empresariais.html", rotulo: "Ver o curso" },
];

export const clientes = imagens.clientes;
export const parceiros = imagens.parceiros;
