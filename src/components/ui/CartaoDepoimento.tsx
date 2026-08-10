import Image from "next/image";
import type { Depoimento } from "@/content/depoimentos";

/** Proporção reservada para cada tipo de prova, para a tela não pular. */
const MEDIDA = {
  "antes-depois": { width: 800, height: 600 },
  print: { width: 700, height: 800 },
} as const;

/**
 * Cartão de depoimento, usado no quiz e na página de vendas.
 *
 * Enquanto não houver foto de rosto, mostramos a inicial num círculo. É melhor
 * do que um avatar genérico de banco de imagens: não finge ser uma pessoa.
 *
 * **A imagem de prova é o que faz o cartão valer** — antes e depois, ou print
 * da conversa. Nome e estrela qualquer um escreve.
 *
 * Número e frase só aparecem quando existem: duas das seis clientes reais não
 * mandaram mensagem nenhuma, e o antes e depois delas convence sozinho.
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
            {depoimento.cidade && `${depoimento.cidade}, ${depoimento.estado} · `}
            {depoimento.caneta && (
              <em className="font-bold not-italic text-marca-escura">
                {depoimento.caneta} ·{" "}
              </em>
            )}
            {depoimento.contexto}
          </p>
        </figcaption>

        {/* Fora do destaque o número desce para junto das estrelas: no meio de
            uma grade de seis, seis números grandes brigam entre si. */}
        {destaque && depoimento.resultado && (
          <p className="shrink-0 text-right text-lg font-black leading-tight text-cta-escuro">
            {depoimento.resultado}
          </p>
        )}
      </div>

      {depoimento.citacao && (
        <blockquote className="mt-3 text-sm font-medium leading-relaxed text-tinta">
          &ldquo;{depoimento.citacao}&rdquo;
        </blockquote>
      )}

      {depoimento.prova && (
        <Image
          src={depoimento.prova.src}
          alt={
            depoimento.resultado
              ? `Resultado de ${depoimento.nome}: ${depoimento.resultado}`
              : `Antes e depois de ${depoimento.nome}`
          }
          width={MEDIDA[depoimento.prova.formato].width}
          height={MEDIDA[depoimento.prova.formato].height}
          className="mt-3 h-auto w-full rounded-xl"
        />
      )}

      <p className="mt-2 flex items-center gap-2">
        <span className="tracking-widest text-destaque" aria-hidden="true">
          ★★★★★
        </span>
        {!destaque && depoimento.resultado && (
          <span className="text-sm font-black text-cta-escuro">
            {depoimento.resultado}
          </span>
        )}
      </p>
    </figure>
  );
}
