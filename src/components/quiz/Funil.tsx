"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { CapturaNome } from "@/components/telas/CapturaNome";
import { Carregando } from "@/components/telas/Carregando";
import { Deslizante } from "@/components/telas/Deslizante";
import { Meta } from "@/components/telas/Meta";
import { Pergunta } from "@/components/telas/Pergunta";
import { ProvaDepoimentos } from "@/components/telas/ProvaDepoimentos";
import { ProvaSocial } from "@/components/telas/ProvaSocial";
import { QuebraCrenca } from "@/components/telas/QuebraCrenca";
import { Resultado } from "@/components/telas/Resultado";
import { TelaDepoimento } from "@/components/telas/TelaDepoimento";
import { BarraProgresso } from "@/components/ui/BarraProgresso";
import { Tela } from "@/components/ui/Tela";
import { NAVEGACAO, QUEBRA_CRENCA, TELAS } from "@/content/quiz";
import {
  lerPosicao,
  lerRespostas,
  salvarPosicao,
  salvarResposta,
  type Respostas,
  type ValorResposta,
} from "@/lib/respostas";
import { interpolar, primeiroNome } from "@/lib/texto";

/**
 * A barra de progresso conta até o loading, não até o fim do array. Mostrar
 * "30 de 30" durante a análise faria a última tela — a que vende — parecer só
 * mais uma pergunta.
 */
const TOTAL_PROGRESSO = TELAS.findIndex((t) => t.tipo === "loading");

/** Telas em que a barra e o botão voltar somem: a análise não se refaz. */
const SEM_NAVEGACAO = ["loading", "resultado"];

/**
 * TELAS 2 a 31 — o quiz inteiro.
 *
 * Uma rota só, trocando de tela por estado, e não uma rota por pergunta. Trinta
 * rotas dariam trinta navegações no celular dela, cada uma com o seu piscar de
 * tela branca — que é exatamente onde se perde gente em funil de tráfego pago.
 *
 * As respostas ficam no sessionStorage (ver lib/respostas.ts), então recarregar
 * a página no meio não perde nada: nem o que ela respondeu, nem onde parou.
 * É por depender do sessionStorage que este componente é carregado sem
 * renderização no servidor — ver app/quiz/page.tsx.
 */
export function Funil() {
  const router = useRouter();

  const [respostas, setRespostas] = useState<Respostas>(lerRespostas);
  const [indice, setIndice] = useState(() =>
    Math.min(lerPosicao(), TELAS.length - 1),
  );

  useEffect(() => {
    salvarPosicao(indice);
    // Sem isso ela cai no meio da tela seguinte depois de uma tela longa.
    window.scrollTo({ top: 0 });
  }, [indice]);

  const avancar = useCallback(() => {
    setIndice((i) => Math.min(i + 1, TELAS.length - 1));
  }, []);

  const responder = useCallback(
    (id: string, valor: ValorResposta) => {
      salvarResposta(id, valor);
      setRespostas((atual) => ({ ...atual, [id]: valor }));
      avancar();
    },
    [avancar],
  );

  function voltar() {
    // Da primeira pergunta, voltar é sair do quiz — a idade já ficou salva.
    if (indice === 0) {
      router.push("/");
      return;
    }
    setIndice((i) => i - 1);
  }

  const tela = TELAS[indice];
  const nome = primeiroNome(respostas.nome);
  const navegavel = !SEM_NAVEGACAO.includes(tela.tipo);

  return (
    <Tela>
      {navegavel && (
        <>
          <button
            type="button"
            onClick={voltar}
            className="mb-3 -ml-1 self-start rounded-lg px-1 py-2 text-sm font-bold text-tinta-suave transition-colors hover:text-tinta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca"
          >
            <span aria-hidden="true">← </span>
            {NAVEGACAO.voltar}
          </button>

          <BarraProgresso atual={indice + 1} total={TOTAL_PROGRESSO} />
        </>
      )}

      {/* A key remonta a tela a cada troca: a animação de entrada roda de novo
          e nenhum estado da tela anterior sobra marcado na seguinte. */}
      <div key={tela.id} className="flex flex-1 animate-entrada flex-col">
        {(tela.tipo === "escolha-unica" || tela.tipo === "multi-escolha") && (
          <Pergunta
            tela={tela}
            pergunta={interpolar(tela.pergunta, { nome })}
            valorInicial={respostas[tela.id] as string | string[] | undefined}
            onResponder={(valor) => responder(tela.id, valor)}
          />
        )}

        {tela.tipo === "prova-social" && (
          <ProvaSocial tela={tela} onContinuar={avancar} />
        )}

        {tela.tipo === "prova-depoimentos" && (
          <ProvaDepoimentos tela={tela} onContinuar={avancar} />
        )}

        {tela.tipo === "nome" && (
          <CapturaNome
            valorInicial={respostas.nome as string | undefined}
            onResponder={(valor) => responder("nome", valor)}
          />
        )}

        {tela.tipo === "quebra-crenca" && (
          <QuebraCrenca
            titulo={interpolar(QUEBRA_CRENCA.titulo, { nome })}
            onContinuar={avancar}
          />
        )}

        {tela.tipo === "depoimento" && (
          <TelaDepoimento
            tela={tela}
            titulo={interpolar(tela.titulo, { nome })}
            onContinuar={avancar}
          />
        )}

        {tela.tipo === "slider" && (
          <Deslizante
            tela={tela}
            valorInicial={respostas[tela.id] as number | undefined}
            onResponder={(valor) => responder(tela.id, valor)}
          />
        )}

        {tela.tipo === "meta" && (
          <Meta respostas={respostas} nome={nome} onContinuar={avancar} />
        )}

        {tela.tipo === "loading" && (
          <Carregando nome={nome} onPronto={avancar} />
        )}

        {tela.tipo === "resultado" && (
          <Resultado
            respostas={respostas}
            nome={nome}
            onContinuar={() => router.push("/oferta")}
          />
        )}
      </div>
    </Tela>
  );
}
