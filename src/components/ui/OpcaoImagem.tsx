import Image from "next/image";

/**
 * Alternativa em forma de cartão com foto. Usada na tela 2 (gênero).
 *
 * Duas decisões que valem explicar:
 *
 * 1. O rótulo da faixa é MARROM sobre o laranja, e não branco. Branco sobre
 *    #ff6a00 dá contraste 2,9:1 e reprova no AA, que este projeto trata como
 *    obrigatório. O marrom da paleta dá 4,9:1 e passa — sem inventar cor nova.
 *
 * 2. A foto é decorativa (`alt=""`) de propósito. Quem usa leitor de tela já
 *    ouve o rótulo "Mulher" logo acima; descrever a foto de novo só repetiria a
 *    mesma informação com mais palavras.
 */
export function OpcaoImagem({
  emoji,
  rotulo,
  imagem,
  selecionado = false,
  ...props
}: React.ComponentProps<"button"> & {
  emoji: string;
  rotulo: string;
  /** Caminho em /public. Enquanto for null, mostramos o emoji no lugar. */
  imagem?: string | null;
  selecionado?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selecionado}
      className={`
        flex w-full flex-col overflow-hidden
        rounded-cartao border-2 bg-cartao text-left
        transition-all duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca
        active:scale-[0.99]
        ${selecionado ? "border-marca shadow-md" : "border-borda hover:border-marca"}
      `}
      {...props}
    >
      <span className="flex w-full items-center gap-2 bg-marca px-3 py-2.5">
        <span
          aria-hidden="true"
          className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-tinta ${
            selecionado ? "bg-tinta" : ""
          }`}
        />
        <span className="text-sm font-black uppercase tracking-wide text-tinta">
          {rotulo}
        </span>
      </span>

      {/* A proporção fixa reserva o espaço da foto desde o primeiro quadro: a
          tela não pula de altura quando a imagem termina de carregar. */}
      <span className="relative block aspect-3/4 w-full bg-suave">
        {imagem ? (
          <Image
            src={imagem}
            alt=""
            fill
            sizes="(max-width: 512px) 50vw, 256px"
            className="object-cover"
            priority
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-full items-center justify-center text-6xl"
          >
            {emoji}
          </span>
        )}
      </span>
    </button>
  );
}
