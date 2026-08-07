import { Botao } from "@/components/ui/Botao";
import type { Tela } from "@/content/quiz";

type TelaProvaSocial = Extract<Tela, { tipo: "prova-social" }>;

/**
 * Tela curta sem pergunta, entre dois blocos de perguntas.
 *
 * Serve de respiro e planta a dúvida que o bloco seguinte vai confirmar. Cabe
 * inteira na tela do celular — a rolagem aqui mataria o efeito.
 */
export function ProvaSocial({
  tela,
  onContinuar,
}: {
  tela: TelaProvaSocial;
  onContinuar: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-6 text-center">
      <p className="text-5xl" aria-hidden="true">
        📊
      </p>

      <h1 className="text-2xl font-black leading-tight tracking-tight">
        {tela.titulo}
      </h1>

      <p className="text-base font-medium leading-relaxed text-tinta-suave">
        {tela.texto}
      </p>

      <Botao onClick={onContinuar}>{tela.botao}</Botao>
    </div>
  );
}
