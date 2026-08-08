import Image from "next/image";

/**
 * Uma alternativa de resposta do quiz.
 *
 * Altura mínima de 56px porque dedo não é cursor — abaixo disso a pessoa erra
 * o alvo, se irrita e abandona. O emoji não é enfeite: ele dá um ponto de
 * fixação para o olho e faz a lista ser lida em varredura, não palavra por
 * palavra.
 *
 * Quando a opção tem foto (`imagem` presente, mesmo que ainda null), a linha
 * troca de forma: entra uma miniatura colada na borda direita e o emoji sai da
 * frente, dando lugar a um círculo de seleção. Emoji e foto juntos competiriam
 * pelo mesmo trabalho — âncorar o olho — e a linha ficaria poluída.
 */
export function OpcaoBotao({
  emoji,
  imagem,
  emojiADireita = false,
  emojiEcirculo = false,
  children,
  selecionado = false,
  className = "",
  ...props
}: React.ComponentProps<"button"> & {
  emoji?: string;
  /**
   * Caminho da foto em /public. `null` significa "esta opção tem foto, mas ela
   * ainda não chegou" — a miniatura aparece com o emoji dentro, no tamanho
   * exato que a foto vai ocupar. Ausente significa opção sem foto nenhuma.
   */
  imagem?: string | null;
  /**
   * Joga o emoji para a direita e põe um círculo de seleção à esquerda, sem
   * foto nenhuma. Serve para tela de poucas opções e frases longas: com duas
   * alternativas só, o emoji à esquerda empurra o texto e não ancora nada.
   */
  emojiADireita?: boolean;
  /**
   * Emoji à esquerda, círculo de seleção logo depois, e só então o rótulo.
   * Para pergunta de sim ou não, em que o emoji já responde sozinho — o polegar
   * para cima e para baixo dizem a resposta antes de a frase ser lida.
   */
  emojiEcirculo?: boolean;
  selecionado?: boolean;
}) {
  const temFoto = imagem !== undefined;
  // As formas compartilham a mesma linha: círculo de seleção, rótulo no meio,
  // e um bloco à direita — foto num caso, emoji no outro.
  const comCirculo = temFoto || emojiADireita;

  return (
    <button
      type="button"
      aria-pressed={selecionado}
      className={`
        flex w-full items-center gap-3
        overflow-hidden rounded-cartao border-2 text-left
        text-base font-bold leading-snug
        transition-all duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca
        active:scale-[0.99]
        ${temFoto ? "min-h-24 py-0 pr-0 pl-4" : emojiADireita || emojiEcirculo ? "min-h-16 px-4 py-3" : "min-h-14 px-4 py-3"}
        ${
          selecionado
            ? "border-marca bg-marca-clara text-tinta shadow-md"
            : "border-borda bg-cartao text-tinta hover:border-marca"
        }
        ${className}
      `}
      {...props}
    >
      {emojiEcirculo && emoji && (
        <span aria-hidden="true" className="shrink-0 text-3xl">
          {emoji}
        </span>
      )}

      {comCirculo || emojiEcirculo ? (
        <span
          aria-hidden="true"
          className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${
            selecionado ? "border-marca bg-marca" : "border-tinta-suave"
          }`}
        />
      ) : (
        emoji && (
          <span aria-hidden="true" className="shrink-0 text-2xl">
            {emoji}
          </span>
        )
      )}

      <span className={`flex-1 ${temFoto ? "py-3" : ""}`}>{children}</span>

      {emojiADireita && emoji && (
        <span aria-hidden="true" className="shrink-0 pl-2 text-3xl">
          {emoji}
        </span>
      )}

      {temFoto && (
        // `self-stretch` faz a miniatura acompanhar a altura da linha, que
        // varia com o tamanho do rótulo. A foto é decorativa: quem usa leitor
        // de tela já ouve o rótulo ao lado.
        <span className="relative w-20 shrink-0 self-stretch bg-suave">
          {imagem ? (
            <Image
              src={imagem}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-full items-center justify-center text-3xl"
            >
              {emoji}
            </span>
          )}
        </span>
      )}
    </button>
  );
}
