import { Botao } from "@/components/ui/Botao";
import { CartaoDepoimento } from "@/components/ui/CartaoDepoimento";
import { TextoRico } from "@/components/ui/TextoRico";
import { DEPOIMENTOS_PROVA_SOCIAL } from "@/content/depoimentos";
import { PROVA_SOCIAL } from "@/lib/config";
import type { Tela } from "@/content/quiz";
import { interpolar } from "@/lib/texto";

type TelaProvaDepoimentos = Extract<Tela, { tipo: "prova-depoimentos" }>;

/**
 * Tela 7 — prova social com gente, logo depois de ela dar o nome.
 *
 * O lugar é escolhido: ela acabou de entregar alguma coisa (o nome) e ainda não
 * recebeu nada de volta. Três pessoas dizendo que deu certo é o que paga esse
 * primeiro investimento e compra as próximas vinte telas.
 *
 * Os cartões ficam EMPILHADOS, não em três colunas. A referência de onde isso
 * veio é uma tela de computador; em 390px de largura, três colunas dariam 110px
 * cada e a citação viraria uma palavra por linha.
 *
 * A caixa de transição no fim não é enfeite: ela transforma "continuar" numa
 * promessa concreta do que vem a seguir, e é isso que segura quem já está
 * cansada de responder.
 */
export function ProvaDepoimentos({
  tela,
  onContinuar,
}: {
  tela: TelaProvaDepoimentos;
  onContinuar: () => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-center text-2xl font-black leading-tight tracking-tight">
        <TextoRico classeDestaque="text-marca-escura underline decoration-2 underline-offset-4">
          {interpolar(tela.titulo, { pessoas: PROVA_SOCIAL.alunas })}
        </TextoRico>
      </h1>

      <p className="rounded-cartao border-l-4 border-marca bg-marca-clara px-4 py-3 text-sm font-bold leading-relaxed">
        {tela.subtitulo}
      </p>

      <div className="flex flex-col gap-3">
        {DEPOIMENTOS_PROVA_SOCIAL.map((depoimento) => (
          <CartaoDepoimento
            key={depoimento.nome}
            depoimento={depoimento}
            compacto
          />
        ))}
      </div>

      <p className="rounded-cartao bg-suave px-5 py-4 text-center text-sm font-bold leading-relaxed text-tinta">
        {tela.nota}
      </p>

      <Botao onClick={onContinuar}>{tela.botao}</Botao>
    </div>
  );
}
