"use client";

import { useRouter } from "next/navigation";
import { OpcaoBotao } from "@/components/ui/OpcaoBotao";
import { salvarResposta } from "@/lib/respostas";

const FAIXAS = [
  { emoji: "👩", rotulo: "18 a 29 anos" },
  { emoji: "👩‍🦰", rotulo: "30 a 39 anos" },
  { emoji: "👩‍🦱", rotulo: "40 a 49 anos" },
  { emoji: "👩‍🦳", rotulo: "50 anos ou mais" },
] as const;

/**
 * A faixa etária é escolhida na PRÓPRIA tela de abertura, sem tela
 * intermediária, e o clique nela é o botão de começar.
 *
 * O ganho é duplo: some uma decisão do caminho, e a visitante já fez a primeira
 * microescolha antes de perceber que entrou num quiz. Quem escolhe uma vez
 * tende a continuar escolhendo.
 */
export function SeletorIdade() {
  const router = useRouter();

  function escolher(faixa: string) {
    salvarResposta("idade", faixa);
    router.push("/quiz");
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {FAIXAS.map((faixa) => (
        <OpcaoBotao
          key={faixa.rotulo}
          emoji={faixa.emoji}
          onClick={() => escolher(faixa.rotulo)}
          className="text-sm"
        >
          {faixa.rotulo}
        </OpcaoBotao>
      ))}
    </div>
  );
}
