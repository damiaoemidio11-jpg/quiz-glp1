import type { Depoimento } from "@/content/depoimentos";

/**
 * Cartão de depoimento, usado no quiz e na página de vendas.
 *
 * Enquanto não houver foto real, mostramos a inicial num círculo. É melhor do
 * que um avatar genérico de banco de imagens: não finge ser uma pessoa.
 *
 * A versão `compacta` existe para a tela 7, que mostra três de uma vez: sobe as
 * estrelas para o lado do nome e encolhe o avatar. No celular, três cartões em
 * tamanho cheio viram duas telas de rolagem antes de a pessoa achar o botão.
 */
export function CartaoDepoimento({
  depoimento,
  destaque = false,
  compacto = false,
}: {
  depoimento: Depoimento;
  destaque?: boolean;
  compacto?: boolean;
}) {
  return (
    <figure
      className={`rounded-cartao border-2 border-borda bg-cartao shadow-md ${
        compacto ? "p-3" : "p-4"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className={`flex shrink-0 items-center justify-center rounded-full bg-marca-clara font-black text-marca-escura ${
            compacto ? "size-10 text-lg" : "size-12 text-xl"
          }`}
        >
          {depoimento.nome.charAt(0)}
        </div>

        <figcaption className="min-w-0 flex-1">
          {compacto && (
            <p
              className="text-sm leading-none tracking-widest text-destaque"
              aria-hidden="true"
            >
              ★★★★★
            </p>
          )}
          <p
            className={`text-sm font-black leading-tight ${compacto ? "mt-1" : ""}`}
          >
            {depoimento.nome}, {depoimento.idade} anos
          </p>
          <p className="text-xs font-medium text-tinta-suave">
            {depoimento.contexto}
            {compacto && ` · ${depoimento.resultado}`}
          </p>
        </figcaption>

        {destaque && !compacto && (
          <p className="shrink-0 text-xl font-black text-cta">
            {depoimento.resultado}
          </p>
        )}
      </div>

      <blockquote
        className={`text-sm font-medium leading-relaxed text-tinta ${
          compacto ? "mt-2" : "mt-3"
        }`}
      >
        &ldquo;{depoimento.citacao}&rdquo;
      </blockquote>

      {!compacto && (
        <p className="mt-2 tracking-widest text-destaque" aria-hidden="true">
          ★★★★★
        </p>
      )}
    </figure>
  );
}
