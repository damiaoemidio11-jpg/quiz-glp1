import { Botao } from "@/components/ui/Botao";
import { CartaoDepoimento } from "@/components/ui/CartaoDepoimento";
import { DEPOIMENTO_MEIO } from "@/content/depoimentos";
import type { Tela } from "@/content/quiz";

type TelaDep = Extract<Tela, { tipo: "depoimento" }>;

/**
 * Tela 19 — a pausa emocional.
 *
 * Vem depois de sete perguntas seguidas, que é exatamente onde a desistência
 * sobe. Quebra o ritmo, devolve emoção e mostra o destino antes de pedir mais
 * respostas.
 */
export function TelaDepoimento({
  tela,
  titulo,
  onContinuar,
}: {
  tela: TelaDep;
  titulo: string;
  onContinuar: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-5">
      <div className="text-center">
        <h1 className="text-2xl font-black leading-tight tracking-tight">
          {titulo}
        </h1>
        <p className="mt-1 text-sm font-medium text-tinta-suave">
          {tela.subtitulo}
        </p>
      </div>

      <CartaoDepoimento depoimento={DEPOIMENTO_MEIO} destaque />

      <Botao onClick={onContinuar}>{tela.botao}</Botao>
    </div>
  );
}
