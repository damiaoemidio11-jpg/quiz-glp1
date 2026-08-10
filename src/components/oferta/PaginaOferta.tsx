"use client";

import { useCallback, useEffect, useState } from "react";
import { MontandoPlano } from "@/components/oferta/MontandoPlano";
import { Oferta } from "@/components/oferta/Oferta";
import { ProvaSocialGrid } from "@/components/oferta/ProvaSocialGrid";
import { Tela } from "@/components/ui/Tela";
import { lerRespostas } from "@/lib/respostas";
import { primeiroNome } from "@/lib/texto";

type Fase = "prova" | "montando" | "oferta";

/**
 * A página de vendas, em três fases.
 *
 * Ela chega aqui do botão da tela 25 e **não vê preço de cara**. Vê gente
 * (bloco 1), depois o plano sendo montado (bloco 2), e só então a oferta.
 *
 * Os dois primeiros passos existem para separar o "quero ver" do "quanto
 * custa". Quem cai direto no preço compara com o que tem no bolso; quem chega
 * nele depois de quatro resultados reais e de um plano montado com o próprio
 * nome compara com o que a caneta cobra todo mês.
 */
export function PaginaOferta() {
  const [respostas] = useState(lerRespostas);
  const [fase, setFase] = useState<Fase>("prova");

  const nome = primeiroNome(respostas.nome);

  // Cada troca de fase é uma tela nova para quem está olhando: sem isso ela
  // cairia no meio da oferta, com a rolagem onde parou na fase anterior.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [fase]);

  const irParaMontando = useCallback(() => setFase("montando"), []);
  const irParaOferta = useCallback(() => setFase("oferta"), []);

  return (
    <Tela>
      <div key={fase} className="flex flex-1 animate-entrada flex-col">
        {fase === "prova" && (
          <ProvaSocialGrid nome={nome} onContinuar={irParaMontando} />
        )}

        {fase === "montando" && (
          <MontandoPlano nome={nome} onPronto={irParaOferta} />
        )}

        {fase === "oferta" && <Oferta respostas={respostas} nome={nome} />}
      </div>
    </Tela>
  );
}
