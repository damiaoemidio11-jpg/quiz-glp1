/**
 * Onde as respostas do quiz ficam guardadas.
 *
 * Usamos sessionStorage, e não o servidor, por dois motivos:
 *
 * 1. Recarregar a página no meio do quiz não faz ela perder o progresso.
 * 2. A página de vendas precisa do nome, da canetinha e da meta para
 *    personalizar o texto — e lê tudo daqui.
 *
 * Consequência que vale registrar: nada é salvo em servidor nenhum. Fechou a
 * aba, sumiu. Isso é o que torna verdadeira a frase "seu plano foi gerado uma
 * única vez" da página de vendas. Quando quisermos capturar os leads de fato,
 * é aqui que o Supabase entra.
 */

export type ValorResposta = string | string[] | number;
export type Respostas = Record<string, ValorResposta>;

const CHAVE = "quiz-glp1";
const CHAVE_POSICAO = "quiz-glp1-posicao";
const CHAVE_PRAZO = "quiz-glp1-prazo-oferta";

/** 14:59 no primeiro segundo, e não 15:00 — combina com o texto do bloco. */
const DURACAO_OFERTA_MS = (14 * 60 + 59) * 1000;

/**
 * O instante em que o prazo da oferta termina, como timestamp absoluto.
 *
 * Na primeira visita ele é criado; nas seguintes, devolvido como está. Guardar
 * o FIM, e não quanto falta, é o que faz o relógio continuar correndo enquanto
 * ela está fora da página.
 *
 * **`localStorage` e não `sessionStorage`**, que é o que o resto do funil usa.
 * O `sessionStorage` morre quando a aba fecha — e aí bastaria fechar e abrir de
 * novo para o contador voltar aos 15 minutos. Um contador que reinicia é
 * descoberto justamente por quem volta na página no dia seguinte, e essas são
 * as pessoas mais perto de comprar.
 */
export function prazoDaOferta(): number {
  if (typeof window === "undefined") return Date.now() + DURACAO_OFERTA_MS;

  try {
    const guardado = Number(window.localStorage.getItem(CHAVE_PRAZO));
    if (Number.isFinite(guardado) && guardado > 0) return guardado;

    const fim = Date.now() + DURACAO_OFERTA_MS;
    window.localStorage.setItem(CHAVE_PRAZO, String(fim));
    return fim;
  } catch {
    // Aba anônima ou cookies bloqueados: o contador funciona, só não sobrevive
    // a um recarregamento. Melhor isso do que a página quebrar.
    return Date.now() + DURACAO_OFERTA_MS;
  }
}

/** Lê tudo que já foi respondido. Retorna objeto vazio no servidor. */
export function lerRespostas(): Respostas {
  if (typeof window === "undefined") return {};

  try {
    const bruto = window.sessionStorage.getItem(CHAVE);
    return bruto ? (JSON.parse(bruto) as Respostas) : {};
  } catch {
    // sessionStorage pode falhar em aba anônima ou com cookies bloqueados.
    // Nesse caso o quiz funciona igual, só não sobrevive a um recarregamento.
    return {};
  }
}

/** Grava uma resposta. */
export function salvarResposta(id: string, valor: ValorResposta): void {
  if (typeof window === "undefined") return;

  try {
    const atual = lerRespostas();
    window.sessionStorage.setItem(
      CHAVE,
      JSON.stringify({ ...atual, [id]: valor }),
    );
  } catch {
    // Silencioso de propósito: perder a persistência não pode quebrar o funil.
  }
}

/**
 * Em que tela ela parou.
 *
 * Guardado separado das respostas porque não é resposta: é posição. Sem isso,
 * recarregar a página no meio do quiz jogaria ela de volta na tela 2 com todas
 * as respostas ainda salvas — que é pior do que perder tudo.
 */
export function lerPosicao(): number {
  if (typeof window === "undefined") return 0;

  try {
    const bruto = window.sessionStorage.getItem(CHAVE_POSICAO);
    const valor = Number(bruto);
    return Number.isInteger(valor) && valor >= 0 ? valor : 0;
  } catch {
    return 0;
  }
}

export function salvarPosicao(indice: number): void {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(CHAVE_POSICAO, String(indice));
  } catch {
    // idem
  }
}

/** Apaga tudo. Usado quando alguém recomeça o quiz do zero. */
export function limparRespostas(): void {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.removeItem(CHAVE);
    window.sessionStorage.removeItem(CHAVE_POSICAO);
  } catch {
    // idem
  }
}
