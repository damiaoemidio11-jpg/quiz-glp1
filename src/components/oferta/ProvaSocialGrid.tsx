import Image from "next/image";
import { Botao } from "@/components/ui/Botao";
import { TextoRico } from "@/components/ui/TextoRico";
import { DEPOIMENTOS_COM_PROVA } from "@/content/depoimentos";
import { BLOCO_PROVA } from "@/content/oferta";
import { interpolar } from "@/lib/texto";

/**
 * BLOCO 1 — prova social em grade, antes de mostrar o plano.
 *
 * Ela acabou de clicar em "ver meu plano" e recebe gente, não oferta. É o
 * último respiro antes do preço: quem chega no bloco 7 tendo visto quatro
 * resultados reais lê o número de outro jeito.
 *
 * Duas colunas no celular, e por isso o cartão aqui é enxuto — número grande em
 * cima, foto, citação curta. O cartão completo, com estrela e cidade, é o da
 * tela 25 do quiz.
 */
export function ProvaSocialGrid({ nome, onContinuar }: { nome: string; onContinuar: () => void }) {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-center text-2xl font-black leading-tight tracking-tight text-balance">
        <TextoRico classeDestaque="text-marca-escura">
          {interpolar(BLOCO_PROVA.titulo, { nome })}
        </TextoRico>
      </h1>

      <p className="text-center text-base font-medium text-tinta-suave">
        {BLOCO_PROVA.subtitulo}
      </p>

      <div className="grid grid-cols-2 gap-3">
        {DEPOIMENTOS_COM_PROVA.map((d) => (
          <figure
            key={d.nome}
            className="flex flex-col overflow-hidden rounded-cartao border-2 border-borda bg-cartao shadow-md"
          >
            <p className="bg-cta/10 py-2 text-center text-lg font-black text-cta-escuro">
              {d.resultado}
            </p>

            {d.prova && (
              <Image
                src={d.prova.src}
                alt={`Resultado de ${d.nome}`}
                width={d.prova.formato === "print" ? 700 : 800}
                height={d.prova.formato === "print" ? 800 : 600}
                className="h-auto w-full"
              />
            )}

            <figcaption className="flex flex-1 flex-col gap-2 p-3">
              <blockquote className="flex-1 text-xs font-medium leading-relaxed text-tinta">
                &ldquo;{d.citacao}&rdquo;
              </blockquote>
              <div>
                <p
                  className="text-xs leading-none tracking-widest text-destaque"
                  aria-hidden="true"
                >
                  ★★★★★
                </p>
                <p className="mt-1 text-xs font-black leading-tight">
                  {d.nome}, {d.idade}
                </p>
                <p className="text-[11px] font-medium text-tinta-suave">
                  {d.cidade}, {d.estado}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      <Botao onClick={onContinuar}>{BLOCO_PROVA.botao}</Botao>
    </div>
  );
}
