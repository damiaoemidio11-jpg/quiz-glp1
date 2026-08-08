/**
 * Os cálculos da tela de resultado.
 *
 * Três coisas acontecem aqui: o Índice de Dívida Metabólica, a meta de peso
 * com a meta estendida, e quais sinais de alerta exibir.
 */

import { DIVIDA, META } from "@/lib/config";
import { TELAS } from "@/content/quiz";
import type { Respostas } from "@/lib/respostas";

/* ========================================================================== */
/* Índice de Dívida Metabólica                                                */
/* ========================================================================== */

/**
 * Por que o resultado é SEMPRE vermelho, e por que isso não é uma trapaça.
 *
 * O índice mede uma coisa só: o quanto do resultado dela está apoiado na
 * canetinha, e não no próprio corpo. Quem chega neste quiz usa ou usou caneta e
 * não fez nenhum protocolo de manutenção — se tivesse feito, não estaria aqui.
 * Então o resultado dela ESTÁ apoiado no remédio. A dívida é alta porque é
 * alta: 55 é o piso correto para esse ponto de partida, e a faixa vermelha
 * começa em 55.
 *
 * O que NÃO fazemos é travar num número fixo. Se todo mundo visse 72, duas
 * amigas comparariam a tela e a análise inteira perderia a credibilidade junto
 * com a oferta. Aqui o número anda de 55 a 88 conforme as respostas — cada
 * visitante vê um valor próprio, e nenhuma consegue sair do vermelho.
 */
export function calcularDivida(respostas: Respostas): number {
  let total = DIVIDA.base;

  for (const tela of TELAS) {
    if (tela.tipo !== "escolha-unica" && tela.tipo !== "multi-escolha") continue;

    const resposta = respostas[tela.id];
    if (resposta === undefined) continue;

    const marcadas = Array.isArray(resposta) ? resposta : [String(resposta)];

    for (const marcada of marcadas) {
      const opcao = tela.opcoes.find((o) => o.rotulo === marcada);
      if (opcao?.divida) total += opcao.divida;
    }
  }

  // Sinais musculares somam no máximo 20, para não estourar sozinhos o índice.
  const sinais = contarMarcadas(respostas, "sinais_musculo");
  if (sinais > 4) total -= (sinais - 4) * 5;

  // Regra própria: três ou mais efeitos colaterais é sinal de uso pesado.
  if (contarMarcadas(respostas, "efeitos") >= 3) total += 5;

  return Math.min(DIVIDA.maximo, total);
}

export type FaixaDivida = {
  rotulo: string;
  /** Texto extra para quem ficou perto do piso — o perfil que "está indo bem". */
  textoAlternativo: string | null;
};

export function classificarDivida(valor: number): FaixaDivida {
  if (valor <= DIVIDA.limiteQuaseBom) {
    return {
      rotulo: "DÍVIDA ALTA",
      textoAlternativo:
        "Você está fazendo mais coisa certa do que a maioria — e é justamente por isso que a sua dívida é perigosa. Você tem mais a perder. Quem nunca cuidou do corpo perde peso e volta ao ponto de partida. Quem chegou até aqui com esforço perde o esforço junto.",
    };
  }

  return { rotulo: "DÍVIDA ALTA", textoAlternativo: null };
}

/* ========================================================================== */
/* Meta de peso                                                               */
/* ========================================================================== */

export type Meta = {
  pesoAtual: number;
  pesoDesejado: number;
  altura: number;
  imc: number;
  /** Quantos kg faltam para a meta que ela mesma pediu. */
  diferenca: number;
  /** A meta estendida: 5 kg além do que ela pediu, com piso de segurança. */
  metaEstendida: number;
  /** Total de kg do peso de hoje até a meta estendida. */
  totalKg: number;
  /** Data da promessa, já por extenso: "12 de novembro". */
  dataMeta: string;
  /** Verdadeiro quando o piso de IMC entrou em ação e limitou a meta. */
  limitadaPeloPiso: boolean;
};

export function calcularMeta(respostas: Respostas): Meta {
  const pesoAtual = numero(respostas.peso_atual, 78);
  const altura = numero(respostas.altura, 1.63);
  const pesoDesejado = Math.min(numero(respostas.peso_desejado, 65), pesoAtual);

  const imc = pesoAtual / (altura * altura);

  // Piso de segurança: a meta nunca desce abaixo do peso correspondente a um
  // IMC de 18,5. Sem isso, uma mulher de 1,60 m com 52 kg receberia uma meta de
  // 45 kg — e aí a tela deixaria de ser agressiva e viraria um problema.
  const pesoMinimoSaudavel = META.imcMinimo * altura * altura;
  const desejada = pesoDesejado - META.kgAlemDaMeta;
  const limitadaPeloPiso = desejada < pesoMinimoSaudavel;

  const metaEstendida = Math.round(
    Math.max(desejada, pesoMinimoSaudavel, 1),
  );

  const data = new Date();
  data.setDate(data.getDate() + META.prazoDias);

  return {
    pesoAtual,
    pesoDesejado,
    altura,
    imc,
    diferenca: Math.max(0, Math.round(pesoAtual - pesoDesejado)),
    metaEstendida,
    totalKg: Math.max(0, Math.round(pesoAtual - metaEstendida)),
    dataMeta: new Intl.DateTimeFormat("pt-BR", {
      day: "numeric",
      month: "long",
    }).format(data),
    limitadaPeloPiso,
  };
}

/* ========================================================================== */
/* Sinais de alerta                                                           */
/* ========================================================================== */

export type Alerta = { titulo: string; texto: string };

/**
 * Sempre 3 ou 4 alertas, ligados aos 3 problemas centrais do produto.
 *
 * Os três primeiros aparecem sempre — eles SÃO a tese do produto. O que muda é
 * a evidência: cada um cita, com as palavras dela, exatamente o que ela marcou.
 * É isso que faz a tela parecer uma análise, e não um texto pronto.
 */
export function montarAlertas(respostas: Respostas): Alerta[] {
  const alertas: Alerta[] = [];

  /* --- 1 · Baixo aproveitamento da canetinha --------------------------- */
  const provas1: string[] = [];
  const exercicio = texto(respostas.exercicio);
  const apetite = texto(respostas.apetite);
  const sentada = texto(respostas.sentada);

  if (exercicio.startsWith("Não faço")) provas1.push("não pratica exercício");
  else if (exercicio.startsWith("1 a 2")) provas1.push("se exercita pouco");
  if (apetite.startsWith("Quase não")) provas1.push("quase não sente fome");
  else if (apetite.startsWith("Como pouquíssimo")) provas1.push("come pouquíssimo");
  if (sentada.startsWith("Mais de 9")) provas1.push("passa mais de 9 horas sentada");

  alertas.push({
    titulo: "Você está aproveitando uma fração da sua canetinha",
    texto: provas1.length
      ? `Você marcou que ${listar(provas1)}. É a combinação que mais trava resultado: o corpo entende que precisa economizar, e a mesma dose passa a render muito menos.`
      : "A caneta abaixa a sua fome, mas não organiza o que você come nem protege o seu músculo. Sem esses dois ajustes, o corpo economiza energia e a mesma dose rende cada vez menos.",
  });

  /* --- 2 · Risco de reengordar ao parar -------------------------------- */
  const status = texto(respostas.status_caneta);
  const jaEliminou = texto(respostas.ja_eliminou);
  let prova2: string;

  // A tela 5 tem duas respostas só, e cada uma já declara o objetivo dela.
  // O alerta cita esse objetivo de volta, com as palavras que ela escolheu.
  if (status.startsWith("Já parei")) prova2 = "já parou, e agora quer manter";
  else if (jaEliminou.startsWith("Mais de 10")) prova2 = "já eliminou mais de 10 kg";
  else if (jaEliminou.startsWith("De 5")) prova2 = "já eliminou entre 5 e 10 kg";
  else prova2 = "está aplicando hoje";

  alertas.push({
    titulo: "Risco alto de reengordar quando parar",
    texto: `Você marcou que ${prova2}. A caneta abaixou o volume da sua fome, mas nada mudou na sua rotina embaixo dela — e é a rotina que decide o que acontece quando o remédio sair.`,
  });

  /* --- 3 · Perda de massa muscular ------------------------------------- */
  const sinais = lista(respostas.sinais_musculo).filter(
    (s) => !s.startsWith("Não notei"),
  );
  const regioes = lista(respostas.onde_mudou).filter((r) =>
    ["Braços", "Rosto", "Costas"].some((p) => r.startsWith(p)),
  );

  const provas3 = sinais.length
    ? sinais.map((s) => s.split("—")[0].trim().toLowerCase())
    : regioes.map((r) => r.split("—")[0].trim().toLowerCase());

  // A tela 9 é o sim ou não. Quando ela admitiu ali mas não detalhou nada na
  // tela 14, o alerta usa a admissão dela — é mais forte do que o texto padrão,
  // porque continua sendo uma coisa que ela mesma disse.
  const admitiuFlacidez = texto(respostas.flacidez).startsWith("Sim");

  alertas.push({
    titulo: "Sinais de perda de massa muscular",
    texto: provas3.length
      ? `Você marcou ${listar(provas3)}. Isso raramente é perda de gordura — é músculo indo embora junto. E músculo é o que segura o seu gasto de energia lá em cima.`
      : admitiuFlacidez
        ? "Você mesma percebeu a flacidez. Isso raramente é perda de gordura — é músculo indo embora junto, e é ele que segura o seu gasto de energia lá em cima."
        : "Perder peso não é a mesma coisa que perder gordura. Com pouca proteína e sem estímulo de força, boa parte do que a balança mostra vem do músculo — e é ele que segura o seu gasto de energia.",
  });

  /* --- 4 · Sono, só se realmente estiver ruim -------------------------- */
  const sono = texto(respostas.sono);
  if (sono.startsWith("Menos de 5") || sono.startsWith("De 5 a 6")) {
    alertas.push({
      titulo: "Sono insuficiente atrapalhando os três anteriores",
      texto: `Você marcou que dorme ${sono.toLowerCase()}. Dormir pouco aumenta a fome no dia seguinte e dificulta a manutenção do músculo — piora tudo o que está acima.`,
    });
  }

  return alertas;
}

/* ========================================================================== */
/* Desejo repetido                                                            */
/* ========================================================================== */

/**
 * O desejo que ela marcou nas DUAS telas de objetivo (tela 20 e tela 29).
 *
 * As duas telas oferecem os mesmos sete desejos, na mesma ordem, escritos com
 * palavras diferentes — por isso a comparação é por POSIÇÃO, não por texto.
 * Devolve o rótulo da tela 29, que é a versão mais curta.
 *
 * Retorna null quando não houve repetição. Nesse caso a frase simplesmente não
 * aparece: é melhor calar do que inventar uma coincidência que não existiu.
 */
export function desejoRepetido(respostas: Respostas): string | null {
  const primeira = TELAS.find((t) => t.id === "desejos");
  const segunda = TELAS.find((t) => t.id === "resultado_primeiro");

  if (primeira?.tipo !== "multi-escolha" || segunda?.tipo !== "multi-escolha") {
    return null;
  }

  const antes = lista(respostas.desejos);
  const depois = lista(respostas.resultado_primeiro);

  for (let i = 0; i < segunda.opcoes.length; i++) {
    const rotuloAntes = primeira.opcoes[i]?.rotulo;
    const rotuloDepois = segunda.opcoes[i]?.rotulo;

    if (
      rotuloAntes &&
      rotuloDepois &&
      antes.includes(rotuloAntes) &&
      depois.includes(rotuloDepois)
    ) {
      return rotuloDepois.toLowerCase();
    }
  }

  return null;
}

/* ========================================================================== */
/* Auxiliares                                                                 */
/* ========================================================================== */

function texto(valor: unknown): string {
  return typeof valor === "string" ? valor : "";
}

function lista(valor: unknown): string[] {
  return Array.isArray(valor) ? (valor as string[]) : [];
}

function numero(valor: unknown, padrao: number): number {
  return typeof valor === "number" && Number.isFinite(valor) ? valor : padrao;
}

function contarMarcadas(respostas: Respostas, id: string): number {
  return lista(respostas[id]).filter((r) => !r.startsWith("Nenhum") && !r.startsWith("Não notei"))
    .length;
}

/** Junta uma lista em português: "a, b e c". */
function listar(itens: string[]): string {
  if (itens.length === 0) return "";
  if (itens.length === 1) return itens[0];
  return `${itens.slice(0, -1).join(", ")} e ${itens[itens.length - 1]}`;
}
