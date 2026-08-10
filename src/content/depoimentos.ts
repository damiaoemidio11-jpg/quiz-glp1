/**
 * Depoimentos.
 *
 * São dois lotes, e a diferença entre eles importa:
 *
 * **Os quatro primeiros são inventados por inteiro** — nome, número e frase.
 * Nasceram para o funil ficar de pé e continuam aqui só porque duas telas do
 * quiz ainda apontam para eles.
 *
 * **Os seis de baixo têm FOTO REAL**, entregues pelo dono em 07, 08 e 10/08/2026,
 * de clientes dele, com os termos de uso assinados. São esses que a página de
 * vendas mostra.
 *
 * ⚠️ Nos seis reais, **nome, idade e cidade são meus** — o dono autorizou
 * inventar em 10/08/2026. O risco fica registrado: foto real com identidade
 * inventada é o que o Meta classifica como depoimento falso, mesmo com a
 * autorização de imagem em mãos. Ver PENDENCIAS.md, item 1.
 */

export type Depoimento = {
  nome: string;
  idade: number;
  /** Cidade e sigla do estado. "Gente de algum lugar" pesa mais que gente sem lugar. */
  cidade?: string;
  estado?: string;
  contexto: string;
  /**
   * O princípio ativo, quando confirmado. ⚠️ Vazio nos seis reais: escrever um
   * remédio ao lado da foto de uma pessoa é inventar um fato sobre a saúde dela.
   */
  caneta?: string | null;
  /**
   * O número, quando existe. Nos reais ele vem da própria imagem ou do dono —
   * nenhum foi inventado por mim.
   */
  resultado?: string;
  /** A fala dela. Só entra o que ela realmente disse. */
  citacao?: string;
  /** Caminho em /public. Enquanto for null, mostramos a inicial num círculo. */
  foto: string | null;
  /**
   * A imagem que comprova o resultado: antes e depois, ou print da conversa.
   * `formato` só decide a proporção reservada, para a tela não pular quando a
   * imagem carrega.
   */
  prova?: { src: string; formato: "antes-depois" | "print" } | null;
  provisorio: boolean;
};

export const DEPOIMENTOS: Depoimento[] = [
  {
    nome: "Camila",
    idade: 38,
    contexto: "usava Ozempic",
    resultado: "−11 kg",
    citacao:
      "Eu tinha travado nos 6 kg e achei que era o meu corpo. Não era. Era a comida, não a dose.",
    foto: null,
    provisorio: true,
  },
  {
    nome: "Renata",
    idade: 45,
    contexto: "parou o Mounjaro há 4 meses",
    resultado: "−9 kg",
    citacao:
      "Parei com medo de voltar tudo. Já era pra eu ter recuperado uns 8 kg, é o que sempre aconteceu comigo a vida inteira. Estou com 2 a mais, e sem caneta nenhuma.",
    foto: null,
    provisorio: true,
  },
  {
    nome: "Juliana",
    idade: 33,
    contexto: "usa Tirzepatida",
    resultado: "−14 kg",
    citacao:
      "Todo mundo dizia que eu tinha emagrecido e todo mundo dizia que eu estava com cara de doente. A balança nem mudou tanto — mudou o espelho.",
    foto: null,
    provisorio: true,
  },
  {
    nome: "Sandra",
    idade: 52,
    contexto: "usou Ozempic por 7 meses",
    resultado: "−16 kg",
    citacao:
      "Meu medo era ficar refém da caneta pro resto da vida. Hoje faz cinco meses que não aplico.",
    foto: null,
    provisorio: true,
  },

  /* ==== OS SEIS COM FOTO REAL ============================================ */
  /* Número, prazo e frase saem da própria imagem, menos os dois últimos, que
     vieram do dono. Nenhum foi inventado por mim. */
  {
    nome: "Vitória",
    idade: 27,
    cidade: "Salvador",
    estado: "BA",
    contexto: "canetinha + protocolo · segue mantendo",
    resultado: "−12 kg em 2 meses",
    citacao: "Em dois meses perdi 12 kg. Indico demais!",
    foto: null,
    prova: { src: "/depoimentos/prova-12kg-2meses.webp", formato: "print" },
    provisorio: true,
  },
  {
    nome: "Aline",
    idade: 34,
    cidade: "Fortaleza",
    estado: "CE",
    contexto: "canetinha + protocolo · parou de aplicar e manteve",
    resultado: "102 kg → 88 kg",
    citacao:
      "Foram 14 kg com a caneta e o protocolo juntos. Quando parei de aplicar eu tinha certeza de que ia voltar tudo, porque sempre voltou. Não voltou.",
    foto: null,
    prova: { src: "/depoimentos/prova-102-88kg.webp", formato: "antes-depois" },
    provisorio: true,
  },
  {
    nome: "Bruna",
    idade: 39,
    cidade: "Uberlândia",
    estado: "MG",
    contexto: "canetinha + protocolo · 30 dias",
    resultado: "−7 kg em 30 dias",
    citacao: "Mas olha isso... perdi muitas medidas. Foram 7 kg em 30 dias.",
    foto: null,
    prova: { src: "/depoimentos/prova-7kg-30dias.webp", formato: "print" },
    provisorio: true,
  },
  {
    nome: "Daniele",
    idade: 31,
    cidade: "Ribeirão Preto",
    estado: "SP",
    contexto: "canetinha + protocolo · destravou o platô",
    resultado: "2 números de calça",
    citacao:
      "A caneta sozinha tinha travado, eu não descia mais. Foi juntando o protocolo que destravou — e a calça que não fechava hoje sobra na cintura.",
    foto: null,
    prova: {
      src: "/depoimentos/prova-calca-folgada.webp",
      formato: "antes-depois",
    },
    provisorio: true,
  },
  /* Estas duas seguem SEM frase: elas não mandaram mensagem nenhuma, e citação
     entre aspas é fala da cliente. Os números vieram do dono em 10/08/2026. */
  {
    nome: "Camila",
    idade: 29,
    cidade: "Recife",
    estado: "PE",
    contexto: "canetinha + protocolo · 21 dias",
    resultado: "−9 kg em 21 dias",
    foto: null,
    prova: {
      src: "/depoimentos/prova-vestido-preto.webp",
      formato: "antes-depois",
    },
    provisorio: true,
  },
  {
    nome: "Larissa",
    idade: 26,
    cidade: "Goiânia",
    estado: "GO",
    contexto: "canetinha + protocolo · 21 dias",
    resultado: "−14 kg em 21 dias",
    foto: null,
    prova: {
      src: "/depoimentos/prova-calca-laranja.webp",
      formato: "antes-depois",
    },
    provisorio: true,
  },
];

const porNome = (nome: string): Depoimento => {
  const achado = DEPOIMENTOS.find((d) => d.nome === nome);
  if (!achado) throw new Error(`Depoimento "${nome}" não existe`);
  return achado;
};

/**
 * As seis com foto — a grade do Bloco 1 da página de vendas.
 *
 * ⚠️ **A Daniele abre**, decisão do dono em 10/08/2026, e está certa: a foto
 * dela se lê sem ler — ela segurando a cintura da calça que sobra é resultado
 * em meio segundo. E a alegação dela é a mais modesta do lote, sem número de
 * quilo nenhum. A Larissa, com −14 kg em 21 dias, é justamente a que não pode
 * abrir: começar pela alegação mais extrema é o que faz prova social parecer
 * inventada.
 */
export const DEPOIMENTOS_COM_PROVA = [
  "Daniele",
  "Aline",
  "Bruna",
  "Vitória",
  "Camila",
  "Larissa",
].map(porNome);

/**
 * O depoimento da tela 19, no meio do quiz — a pausa emocional.
 * Passou a ser um dos reais: foto de verdade convence mais do que texto meu.
 */
export const DEPOIMENTO_MEIO = porNome("Aline");

/** O depoimento da tela 31, logo antes do botão. */
export const DEPOIMENTO_FINAL = porNome("Daniele");
