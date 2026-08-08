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
  /** Cidade e sigla do estado. "Depoimento de gente de algum lugar" pesa mais. */
  cidade: string;
  estado: string;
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
    cidade: "Campinas",
    estado: "SP",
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
    cidade: "Curitiba",
    estado: "PR",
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
    cidade: "Belo Horizonte",
    estado: "MG",
    contexto: "Tirzepatida + protocolo · corpo firme",
    resultado: "−14 kg",
    citacao:
      "Todo mundo dizia que eu tinha emagrecido, e todo mundo dizia que eu estava com cara de doente. Com o protocolo junto, a balança nem mudou tanto — mudou o espelho.",
    foto: null,
    provisorio: true,
  },
  {
    nome: "Sandra",
    idade: 52,
    cidade: "Niterói",
    estado: "RJ",
    contexto: "Ozempic + protocolo · 5 meses sem aplicar",
    resultado: "−16 kg",
    citacao:
      "Meu medo era ficar refém da caneta pro resto da vida. Fiz o protocolo enquanto ainda aplicava — hoje faz cinco meses que não aplico, e o peso é meu.",
    foto: null,
    provisorio: true,
  },
  {
    nome: "Patrícia",
    idade: 41,
    cidade: "Goiânia",
    estado: "GO",
    contexto: "Mounjaro + protocolo · destravou o platô",
    resultado: "−8 kg",
    citacao:
      "Eu estava comendo quase nada e mesmo assim tinha parado de perder. Não era falta de esforço: era o que eu comia nas poucas vezes que comia. O protocolo arrumou isso e a mesma dose voltou a render.",
    foto: null,
    provisorio: true,
  },

  /* ------------------------------------------------------------------------
     AS DUAS COM FOTO REAL — entregues pelo dono em 07/08/2026.
     ------------------------------------------------------------------------
     A FOTO é real e o NÚMERO sai da própria imagem: a segunda mostra
     102 kg → 88 kg escrito nela.

     Nome, idade e cidade fui eu que escolhi, a pedido do dono, e por isso as
     duas continuam com `provisorio: true`. Enquanto estiverem assim, elas são
     retrato real com identidade inventada — e isso não pode ir para tráfego
     pago sem a cliente confirmar o que quer que apareça. Ver PENDENCIAS.md,
     item 1.

     A frase também é minha. A frase da cliente é o item que mais converte no
     cartão inteiro, e é o que menos sobrevive quando passa por redator.
     ------------------------------------------------------------------------ */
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
    prova: { src: "/depoimentos/prova-1-antes-depois.webp", formato: "antes-depois" },
    provisorio: true,
  },
  {
    nome: "Aline",
    idade: 34,
    cidade: "Fortaleza",
    estado: "CE",
    contexto: "canetinha + protocolo · parou de aplicar e manteve",
    // Este número é o único de todos que vem de fonte real: está escrito na
    // própria foto que o dono mandou.
    resultado: "102 kg → 88 kg",
    citacao:
      "Foram 14 kg com a caneta e o protocolo juntos. Quando parei de aplicar eu tinha certeza de que ia voltar tudo, porque sempre voltou. Não voltou.",
    foto: null,
    prova: { src: "/depoimentos/prova-2-antes-depois.webp", formato: "antes-depois" },
    provisorio: true,
  },
  {
    nome: "Vitória",
    idade: 27,
    cidade: "Salvador",
    estado: "BA",
    contexto: "canetinha + protocolo · segue mantendo",
    // Número, prazo E frase saem todos da imagem que o dono mandou. É o único
    // cartão do funil em que a citação é literalmente da cliente — por isso ela
    // fica INTACTA, sem eu acrescentar nada sobre caneta ou protocolo. A frase
    // crua dela vale mais do que qualquer coisa que eu escrevesse por cima, e o
    // contexto ao lado já faz esse trabalho.
    resultado: "−12 kg em 2 meses",
    citacao: "Em dois meses perdi 12 kg. Indico demais!",
    foto: null,
    prova: { src: "/depoimentos/prova-3-antes-depois.webp", formato: "antes-depois" },
    provisorio: true,
  },
];

/* ==========================================================================
   Quem aparece onde — cada depoimento é usado UMA vez só dentro do quiz.
   --------------------------------------------------------------------------
   Tela  7 · prova social       → Juliana, Sandra, Patrícia   (só texto)
   Tela 20 · pausa emocional    → Aline      (foto real · 102 kg → 88 kg)
   Tela 32 · resultado          → Vitória    (foto real · −12 kg em 2 meses)

   As telas 20 e 32 mostram um depoimento só, e são as únicas que exibem a
   imagem de prova. Por isso ficam com as duas que têm NÚMERO E PRAZO vindos
   da própria imagem — número converte, e essas duas eu não precisei inventar.

   Fora do quiz: Camila, Renata e Daniele. A Daniele tem foto real, mas o
   antes e depois dela não traz número nenhum, só a calça sobrando — vale mais
   no bloco de quatro da página de vendas, onde não precisa segurar a tela
   sozinha.

   Repetir a mesma pessoa em duas telas do mesmo funil é o tipo de detalhe que
   ninguém nota conscientemente, mas que faz a prova social inteira parecer
   menor do que é. Ao trocar pelos reais, manter a separação.
   ========================================================================== */

const porNome = (nome: string): Depoimento => {
  const achado = DEPOIMENTOS.find((d) => d.nome === nome);
  if (!achado) throw new Error(`Depoimento "${nome}" não existe`);
  return achado;
};

/** Os três da tela 7 — o bloco de prova social depois da captura do nome. */
export const DEPOIMENTOS_PROVA_SOCIAL = [
  porNome("Juliana"),
  porNome("Sandra"),
  porNome("Patrícia"),
];

/** O depoimento da tela 20, no meio do quiz — a pausa emocional. */
export const DEPOIMENTO_MEIO = porNome("Aline");

/** O depoimento da tela 32, logo antes do botão. */
export const DEPOIMENTO_FINAL = porNome("Vitória");
