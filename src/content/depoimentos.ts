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
  /**
   * A imagem que comprova o resultado: foto de antes e depois, ou print da
   * conversa em que ela conta o que aconteceu.
   *
   * `formato` só decide a proporção reservada na tela — "antes-depois" é
   * deitado, "print" é em pé e mais alto. Aparece nas telas que mostram UM
   * depoimento (20 e 32). Na tela 7, que mostra três, fica de fora: três
   * imagens grandes empilhadas enterrariam o botão.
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
  {
    nome: "Patrícia",
    idade: 41,
    contexto: "usa Mounjaro há 5 meses",
    resultado: "−8 kg",
    citacao:
      "Eu estava comendo quase nada e mesmo assim tinha parado de perder. Não era falta de esforço, era o que eu comia nas poucas vezes que comia.",
    foto: null,
    provisorio: true,
  },
];

/* ==========================================================================
   Quem aparece onde — cada depoimento é usado UMA vez só dentro do quiz.
   --------------------------------------------------------------------------
   Tela  7 · prova social       → Juliana, Sandra, Patrícia
   Tela 20 · pausa emocional    → Renata
   Tela 32 · resultado          → Camila

   Repetir a mesma pessoa em duas telas do mesmo funil é o tipo de detalhe que
   ninguém nota conscientemente, mas que faz a prova social inteira parecer
   menor do que é. Ao trocar pelos depoimentos reais, manter a separação.
   ========================================================================== */

/** Os três da tela 7 — o bloco de prova social depois da captura do nome. */
export const DEPOIMENTOS_PROVA_SOCIAL = [
  DEPOIMENTOS[2],
  DEPOIMENTOS[3],
  DEPOIMENTOS[4],
];

/** O depoimento da tela 20, no meio do quiz — a pausa emocional. */
export const DEPOIMENTO_MEIO = DEPOIMENTOS[1];

/** O depoimento da tela 32, logo antes do botão. */
export const DEPOIMENTO_FINAL = DEPOIMENTOS[0];
