/**
 * Uma alternativa de resposta do quiz.
 *
 * Altura mínima de 56px porque dedo não é cursor — abaixo disso a pessoa erra
 * o alvo, se irrita e abandona. O emoji não é enfeite: ele dá um ponto de
 * fixação para o olho e faz a lista ser lida em varredura, não palavra por
 * palavra.
 */
export function OpcaoBotao({
  emoji,
  children,
  selecionado = false,
  className = "",
  ...props
}: React.ComponentProps<"button"> & {
  emoji?: string;
  selecionado?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selecionado}
      className={`
        flex min-h-14 w-full items-center gap-3
        rounded-cartao border-2 px-4 py-3 text-left
        text-base font-bold leading-snug
        transition-all duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca
        active:scale-[0.99]
        ${
          selecionado
            ? "border-marca bg-marca-clara text-tinta shadow-md"
            : "border-borda bg-cartao text-tinta hover:border-marca"
        }
        ${className}
      `}
      {...props}
    >
      {emoji && (
        <span aria-hidden="true" className="shrink-0 text-2xl">
          {emoji}
        </span>
      )}
      <span className="flex-1">{children}</span>
    </button>
  );
}
