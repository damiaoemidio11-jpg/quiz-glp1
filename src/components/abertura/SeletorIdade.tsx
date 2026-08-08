"use client";

import { useRouter } from "next/navigation";
import { CartaoImagem } from "@/components/ui/CartaoImagem";
import { salvarResposta } from "@/lib/respostas";

/**
 * ⏳ Fotos pendentes — ver PENDENCIAS.md, item 10.
 * Quando chegarem, é trocar o `imagem: null` pelo caminho do comentário.
 */
const FAIXAS = [
  { emoji: "👩", rotulo: "18 a 29 anos", imagem: null }, // "/quiz/idade-18-29.webp"
  { emoji: "👩‍🦰", rotulo: "30 a 39 anos", imagem: null }, // "/quiz/idade-30-39.webp"
  { emoji: "👩‍🦱", rotulo: "40 a 49 anos", imagem: null }, // "/quiz/idade-40-49.webp"
  { emoji: "👩‍🦳", rotulo: "50 anos ou mais", imagem: null }, // "/quiz/idade-50-mais.webp"
] as const;

/**
 * A faixa etária é escolhida na PRÓPRIA tela de abertura, sem tela
 * intermediária, e o clique nela é o botão de começar.
 *
 * O ganho é duplo: some uma decisão do caminho, e a visitante já fez a primeira
 * microescolha antes de perceber que entrou num quiz. Quem escolhe uma vez
 * tende a continuar escolhendo.
 *
 * Com foto, cada cartão deixa de ser uma faixa de idade e passa a ser uma
 * PESSOA. Ela não escolhe mais "30 a 39 anos" — ela escolhe aquela em que se
 * reconhece, e a partir daí o quiz é sobre ela.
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
        <CartaoImagem
          key={faixa.rotulo}
          emoji={faixa.emoji}
          rotulo={faixa.rotulo}
          imagem={faixa.imagem}
          onClick={() => escolher(faixa.rotulo)}
        />
      ))}
    </div>
  );
}
