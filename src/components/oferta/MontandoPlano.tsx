"use client";

import { useEffect, useState } from "react";
import { TextoRico } from "@/components/ui/TextoRico";
import { BLOCO_LOADING } from "@/content/oferta";
import { interpolar } from "@/lib/texto";

const MINIMO_MS = 900;
const VARIACAO_MS = 400;
const PAUSA_FINAL_MS = 500;

/**
 * BLOCO 2 — o plano sendo montado.
 *
 * Mesma mecânica do loading do quiz: uma sub-etapa de cada vez, nunca juntas,
 * com duração sorteada. Barra de duração idêntica denuncia que não há cálculo
 * nenhum acontecendo ali.
 *
 * A diferença de função é grande, e vale registrar: o loading da tela 24
 * preparava uma ANÁLISE, este monta um PRODUTO. Ela sai daqui com a sensação de
 * que existe uma coisa pronta, feita para ela — e é isso que a página seguinte
 * cobra.
 */
export function MontandoPlano({
  nome,
  onPronto,
}: {
  nome: string;
  onPronto: () => void;
}) {
  const [concluidas, setConcluidas] = useState(0);

  const [duracoes] = useState(() =>
    BLOCO_LOADING.etapas.map(
      () => MINIMO_MS + Math.round(Math.random() * VARIACAO_MS),
    ),
  );

  useEffect(() => {
    if (concluidas >= BLOCO_LOADING.etapas.length) {
      const fim = setTimeout(onPronto, PAUSA_FINAL_MS);
      return () => clearTimeout(fim);
    }
    const passo = setTimeout(
      () => setConcluidas((n) => n + 1),
      duracoes[concluidas],
    );
    return () => clearTimeout(passo);
  }, [concluidas, duracoes, onPronto]);

  const porcentagem = Math.round(
    (concluidas / BLOCO_LOADING.etapas.length) * 100,
  );

  return (
    <div className="flex flex-1 flex-col justify-center gap-6">
      <div className="text-center">
        <p className="text-5xl" aria-hidden="true">
          📋
        </p>
        <h1 className="mt-3 text-2xl font-black leading-tight tracking-tight">
          <TextoRico classeDestaque="text-marca-escura">
            {interpolar(BLOCO_LOADING.titulo, { nome })}
          </TextoRico>
        </h1>
        <p className="mt-1 text-sm font-medium text-tinta-suave">
          {BLOCO_LOADING.aviso}
        </p>
      </div>

      <ol className="flex flex-col gap-4">
        {BLOCO_LOADING.etapas.map((etapa, i) => {
          const feita = i < concluidas;
          const atual = i === concluidas;

          return (
            <li key={etapa.rotulo} className={atual || feita ? "" : "opacity-40"}>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="text-xl">
                  {feita ? "✅" : etapa.emoji}
                </span>
                <p className="flex-1 text-sm font-bold leading-snug">
                  {etapa.rotulo}
                </p>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-suave">
                <div
                  className={`h-full rounded-full bg-linear-to-r from-marca to-destaque ${
                    atual ? "w-0 animate-encher" : feita ? "w-full" : "w-0"
                  }`}
                  style={
                    atual
                      ? ({ "--duracao": `${duracoes[i]}ms` } as React.CSSProperties)
                      : undefined
                  }
                />
              </div>
            </li>
          );
        })}
      </ol>

      <div
        role="progressbar"
        aria-valuenow={porcentagem}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Montando o seu plano"
      >
        <div className="h-3 w-full overflow-hidden rounded-full bg-suave">
          <div
            className="h-full rounded-full bg-marca transition-all duration-500 ease-out"
            style={{ width: `${porcentagem}%` }}
          />
        </div>
        <p className="mt-2 text-center text-sm font-black text-tinta-suave">
          {porcentagem}%
        </p>
      </div>
    </div>
  );
}
