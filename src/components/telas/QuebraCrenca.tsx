import { Botao } from "@/components/ui/Botao";
import { TextoRico } from "@/components/ui/TextoRico";
import { QUEBRA_CRENCA } from "@/content/quiz";
import { PRODUTO } from "@/lib/config";

/**
 * Tela 11 — a mais importante do funil.
 *
 * Três movimentos, nesta ordem: tira a culpa dela, explica a biologia em
 * linguagem de gente, e só então nomeia o mecanismo. Inverter essa ordem
 * transforma a tela num anúncio — e ela fecha.
 */
export function QuebraCrenca({
  titulo,
  onContinuar,
}: {
  titulo: string;
  onContinuar: () => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-black leading-tight tracking-tight">
        {titulo}
      </h1>

      {QUEBRA_CRENCA.paragrafos.map((p) => (
        <p key={p} className="text-base leading-relaxed">
          <TextoRico>{p}</TextoRico>
        </p>
      ))}

      <div className="rounded-cartao bg-alerta px-5 py-4 text-center">
        <p className="text-xl font-black leading-tight text-white">
          {QUEBRA_CRENCA.destaque}
        </p>
      </div>

      <p className="text-lg leading-relaxed">
        <TextoRico>{QUEBRA_CRENCA.frase}</TextoRico>
      </p>

      <p className="text-base font-bold">
        E como toda dívida, ela tem duas características cruéis:
      </p>

      {QUEBRA_CRENCA.caracteristicas.map((c) => (
        <div
          key={c.titulo}
          className="rounded-cartao border-2 border-borda bg-cartao p-4"
        >
          <p className="text-base font-black leading-snug">{c.titulo}</p>
          <p className="mt-1 text-sm leading-relaxed text-tinta-suave">
            {c.texto}
          </p>
        </div>
      ))}

      <div className="rounded-cartao bg-marca-clara p-5">
        <p className="text-lg font-black leading-snug">
          {QUEBRA_CRENCA.fechamento.titulo}
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          {QUEBRA_CRENCA.fechamento.texto}
        </p>
        <p className="mt-3 text-base font-black">
          É exatamente para isso que existe o {PRODUTO}.
        </p>
      </div>

      <Botao onClick={onContinuar}>{QUEBRA_CRENCA.botao}</Botao>
    </div>
  );
}
