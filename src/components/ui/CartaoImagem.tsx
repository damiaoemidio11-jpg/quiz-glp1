import Image from "next/image";

/**
 * Alternativa em forma de cartão: imagem em cima, rótulo embaixo, centralizado.
 *
 * Duas coisas que parecem detalhe e não são:
 *
 * 1. **A proporção da imagem é fixa.** Isso reserva o espaço desde o primeiro
 *    quadro, então a tela não pula de altura quando a foto termina de carregar
 *    — e ninguém clica na opção errada porque o layout se mexeu embaixo do dedo.
 *
 * 2. **A foto é decorativa (`alt=""`).** Quem usa leitor de tela já ouve o
 *    rótulo logo abaixo; descrever a foto de novo repetiria a mesma informação
 *    com mais palavras.
 */
export function CartaoImagem({
  emoji,
  rotulo,
  descricao,
  imagem,
  selecionado = false,
  className = "",
  ...props
}: React.ComponentProps<"button"> & {
  emoji: string;
  rotulo: string;
  /** Linha de apoio, em corpo menor, para o que o rótulo curto não diz. */
  descricao?: string;
  /** Caminho em /public. Enquanto for null, mostramos o emoji no lugar. */
  imagem?: string | null;
  selecionado?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selecionado}
      className={`
        flex w-full flex-col rounded-cartao border-2 p-3
        transition-all duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca
        active:scale-[0.98]
        ${
          selecionado
            ? "border-marca bg-marca-clara shadow-md"
            : "border-borda bg-cartao hover:border-marca"
        }
        ${className}
      `}
      {...props}
    >
      <span className="relative block aspect-3/4 w-full overflow-hidden rounded-xl bg-suave">
        {imagem ? (
          <Image
            src={imagem}
            alt=""
            fill
            sizes="(max-width: 512px) 45vw, 230px"
            className="object-cover"
            priority
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-full items-center justify-center text-5xl"
          >
            {emoji}
          </span>
        )}
      </span>

      <span className="mt-2 block text-center text-sm font-black leading-snug text-tinta">
        {rotulo}
      </span>

      {descricao && (
        <span className="mt-0.5 block text-center text-xs font-medium leading-snug text-tinta-suave">
          {descricao}
        </span>
      )}
    </button>
  );
}
