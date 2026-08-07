/**
 * Constantes do funil, todas num lugar só.
 *
 * Regra do projeto: nada de número solto espalhado pelos componentes. Se um
 * valor aparece na tela e pode mudar, ele mora aqui.
 */

/* ------------------------------------------------------------------ */
/* Nomes                                                              */
/* ------------------------------------------------------------------ */

/** O inimigo — o problema que a visitante descobre que tem. */
export const INIMIGO = "DÍVIDA METABÓLICA";

/** O produto — o que ela compra para resolver. */
export const PRODUTO = "PROTOCOLO SEM VOLTA";

/* ------------------------------------------------------------------ */
/* Oferta                                                             */
/* ------------------------------------------------------------------ */

export const PRECO = {
  /** Preço final, em reais. */
  valor: 37,
  /** Soma dos itens da oferta + bônus, usada como âncora riscada. */
  ancora: 557,
  /** Número de parcelas oferecidas. */
  parcelas: 6,
} as const;

/**
 * ⚠️ PENDENTE — divisão simples de R$ 37 por 6.
 * O checkout (Kiwify, Hotmart, Cakto...) aplica juros e mostra um valor MAIOR.
 * Assim que tivermos a URL do checkout, trocar por o que a plataforma exibe.
 * Ver PENDENCIAS.md, item 4.
 */
export const VALOR_PARCELA = PRECO.valor / PRECO.parcelas;

/**
 * ⚠️ PENDENTE — destino de todos os botões de compra.
 * É público por natureza (aparece no HTML do botão), então NEXT_PUBLIC_ aqui
 * está correto. Nenhuma chave de API pode usar esse prefixo.
 */
export const CHECKOUT_URL = process.env.NEXT_PUBLIC_CHECKOUT_URL ?? "#";

/* ------------------------------------------------------------------ */
/* Prova social — ⚠️ PENDENTE, ver PENDENCIAS.md item 12              */
/* ------------------------------------------------------------------ */

export const PROVA_SOCIAL = {
  /** Quantas mulheres já responderam o quiz. Aparece na tela 1 e na tela 21. */
  analises: "12.000",
  /**
   * ⚠️ Quantas pessoas já usaram o PROTOCOLO. É outra afirmação, muito mais
   * forte — e hoje não temos como sustentar nenhum número aqui, porque a
   * primeira turma ainda não rodou. Está igualado ao número de análises só
   * para a tela não ficar vazia. Trocar pelo número real antes de anunciar.
   */
  alunas: "12.000",
} as const;

/* ------------------------------------------------------------------ */
/* Promessa de resultado                                              */
/* ------------------------------------------------------------------ */

export const META = {
  /** Quantos kg além da meta que ela mesma pediu. */
  kgAlemDaMeta: 5,
  /** Prazo da promessa principal, em dias. */
  prazoDias: 90,
  /**
   * Piso de segurança: a meta calculada nunca desce abaixo do peso que
   * corresponde a este IMC. Sem isso, uma mulher de 1,60 m com 52 kg receberia
   * uma meta de 45 kg — e aí a tela deixa de ser agressiva e vira problema.
   */
  imcMinimo: 18.5,
} as const;

/* ------------------------------------------------------------------ */
/* Índice de Dívida Metabólica                                        */
/* ------------------------------------------------------------------ */

export const DIVIDA = {
  /**
   * Ponto de partida de quem chega no quiz: usa ou usou canetinha e não fez
   * nenhum protocolo de manutenção. Como a faixa vermelha começa em 55, o
   * resultado é sempre vermelho — mas o número final varia com as respostas,
   * então cada visitante vê um valor diferente.
   */
  base: 55,
  /** Teto, para não chegar a um número absurdo como 100. */
  maximo: 88,
  /** Abaixo disso, usa o texto "você tem mais a perder". */
  limiteQuaseBom: 62,
} as const;

/* ------------------------------------------------------------------ */
/* Escassez — ⚠️ PENDENTE, ver PENDENCIAS.md item 3                   */
/* ------------------------------------------------------------------ */

export const TURMA = {
  /** Quantas vagas a nutricionista consegue acompanhar bem por turma. */
  vagas: 30,
  /** Data em que a turma fecha. Formato ISO. */
  fechamento: "2026-08-31",
} as const;

/* ------------------------------------------------------------------ */
/* Autoridade — ⚠️ PENDENTE, ver PENDENCIAS.md item 2                 */
/* ------------------------------------------------------------------ */

export const NUTRICIONISTA = {
  nome: "",
  crn: "",
} as const;

/* ------------------------------------------------------------------ */
/* Rodapé                                                             */
/* ------------------------------------------------------------------ */

export const AVISO_LEGAL =
  "Conteúdo educativo. Não substitui avaliação, diagnóstico ou tratamento médico. " +
  "Não interrompa nem altere medicação prescrita por conta própria. " +
  "Resultados variam de pessoa para pessoa.";
