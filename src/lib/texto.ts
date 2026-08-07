/**
 * Troca os marcadores {nome}, {meta}, {data} etc. pelos valores reais.
 *
 * Marcador sem valor correspondente é apagado em vez de aparecer como
 * "{nome}" na tela — é feio, mas é muito melhor do que a visitante ler uma
 * chave de programação no meio da frase.
 */
export function interpolar(
  texto: string,
  valores: Record<string, string | number>,
): string {
  return texto.replace(/\{(\w+)\}/g, (_, chave: string) => {
    const valor = valores[chave];
    return valor === undefined ? "" : String(valor);
  });
}

/** Primeiro nome, com a primeira letra maiúscula. "maria josé" -> "Maria" */
export function primeiroNome(valor: unknown): string {
  if (typeof valor !== "string") return "";
  const primeiro = valor.trim().split(/\s+/)[0] ?? "";
  return primeiro.charAt(0).toUpperCase() + primeiro.slice(1).toLowerCase();
}
