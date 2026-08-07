import type { Depoimento } from "@/content/depoimentos";

/**
 * Cartão de depoimento, usado no quiz e na página de vendas.
 *
 * Enquanto não houver foto real, mostramos a inicial num círculo. É melhor do
 * que um avatar genérico de banco de imagens: não finge ser uma pessoa.
 */
export function CartaoDepoimento({
  depoimento,
  destaque = false,
}: {
  depoimento: Depoimento;
  destaque?: boolean;
}) {
  return (
    <figure className="rounded-cartao border-2 border-borda bg-cartao p-4 shadow-md">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-marca-clara text-xl font-black text-marca-escura"
        >
          {depoimento.nome.charAt(0)}
        </div>
        <figcaption className="min-w-0 flex-1">
          <p className="text-sm font-black leading-tight">
            {depoimento.nome}, {depoimento.idade} anos
          </p>
          <p className="text-xs font-medium text-tinta-suave">
            {depoimento.contexto}
          </p>
        </figcaption>
        {destaque && (
          <p className="shrink-0 text-xl font-black text-cta">
            {depoimento.resultado}
          </p>
        )}
      </div>

      <blockquote className="mt-3 text-sm font-medium leading-relaxed text-tinta">
        &ldquo;{depoimento.citacao}&rdquo;
      </blockquote>

      <p className="mt-2 tracking-widest text-destaque" aria-hidden="true">
        ★★★★★
      </p>
    </figure>
  );
}
