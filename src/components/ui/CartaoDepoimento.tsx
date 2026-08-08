import Image from "next/image";
import type { Depoimento } from "@/content/depoimentos";

/** Proporção reservada para cada tipo de prova, para a tela não pular. */
const MEDIDA_PROVA = {
  "antes-depois": { width: 800, height: 615 },
  print: { width: 800, height: 1140 },
} as const;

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
            {depoimento.cidade}, {depoimento.estado} · {depoimento.contexto}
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

      {/* A prova só entra na versão cheia. Na compacta, que é a tela 7 com três
          cartões, três imagens grandes empilhadas enterrariam o botão. */}
      {!compacto && depoimento.prova && (
        <Image
          src={depoimento.prova.src}
          alt={`Resultado de ${depoimento.nome}: ${depoimento.resultado}`}
          width={MEDIDA_PROVA[depoimento.prova.formato].width}
          height={MEDIDA_PROVA[depoimento.prova.formato].height}
          className="mt-3 h-auto w-full rounded-xl"
        />
      )}

      {!compacto && (
        <p className="mt-2 tracking-widest text-destaque" aria-hidden="true">
          ★★★★★
        </p>
      )}
    </figure>
  );
}
