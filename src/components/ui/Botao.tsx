/**
 * Botão de ação.
 *
 * Duas variantes, e a diferença entre elas é a regra mais importante do design
 * system deste funil:
 *
 *   "cta"   → VERDE. Só para botão de COMPRA.
 *   "marca" → LARANJA. Para avançar, continuar, navegar.
 *
 * Nunca use laranja num botão de compra. O olho da visitante já aprendeu, ao
 * longo do funil, que laranja significa "seguir em frente" — e seguir em frente
 * é grátis. Verde precisa significar uma coisa só.
 */
type Variante = "cta" | "marca";

const ESTILOS: Record<Variante, string> = {
  cta: "bg-cta text-white hover:bg-cta-escuro",
  marca: "bg-marca text-white hover:brightness-95",
};

export function Botao({
  children,
  variante = "marca",
  className = "",
  ...props
}: React.ComponentProps<"button"> & { variante?: Variante }) {
  return (
    <button
      className={`
        flex min-h-14 w-full items-center justify-center gap-2
        rounded-cartao px-5 py-4
        text-lg font-black tracking-tight
        shadow-lg transition-all duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta
        active:scale-[0.98]
        disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none
        ${ESTILOS[variante]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
