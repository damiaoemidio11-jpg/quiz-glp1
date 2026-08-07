/**
 * Depoimentos.
 *
 * ⚠️ PROVISÓRIOS — todos escritos por mim para o funil ficar de pé.
 * Substituir pelos reais assim que chegarem. Ver PENDENCIAS.md, item 1.
 *
 * Enquanto não trocarmos, evite tráfego pago em cima deles: depoimento de
 * resultado de saúde é o item que Meta e Google mais checam.
 *
 * Quando os reais chegarem, é só trocar os objetos abaixo — nenhum componente
 * precisa mudar. O campo `foto` aponta para um arquivo em /public/depoimentos/.
 */

export type Depoimento = {
  nome: string;
  idade: number;
  contexto: string;
  resultado: string;
  citacao: string;
  /** Caminho em /public. Enquanto for null, mostramos a inicial num círculo. */
  foto: string | null;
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
];

/** O depoimento da tela 19, no meio do quiz — a pausa emocional. */
export const DEPOIMENTO_MEIO = DEPOIMENTOS[1];

/** O depoimento da tela 31, logo antes do botão. */
export const DEPOIMENTO_FINAL = DEPOIMENTOS[0];
