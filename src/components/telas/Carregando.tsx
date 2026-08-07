"use client";

import { useEffect, useState } from "react";
import { ETAPAS_LOADING, TELA_LOADING } from "@/content/quiz";
import { interpolar } from "@/lib/texto";

/** Cada sub-etapa leva de 0,8 s a 1,2 s. Total entre 3,2 s e 4,8 s. */
const MINIMO_MS = 800;
const VARIACAO_MS = 400;

/** Respiro depois da última barra encher, antes de trocar de tela. */
const PAUSA_FINAL_MS = 500;

/**
 * Tela 30 — a espera antes do resultado.
 *
 * As quatro sub-etapas preenchem UMA DE CADA VEZ, nunca juntas. Rápido demais
 * parece falso; lento demais faz sair. O tempo de cada uma varia de propósito:
 * barra com duração idêntica denuncia que não há cálculo nenhum acontecendo.
 *
 * O nome dela no título é o que segura a atenção durante a espera.
 */
export function Carregando({
  nome,
  onPronto,
}: {
  nome: string;
  onPronto: () => void;
}) {
  /** Quantas sub-etapas já terminaram. A de índice `concluidas` é a atual. */
  const [concluidas, setConcluidas] = useState(0);

  // Sorteadas uma única vez, na montagem. Se todas durassem o mesmo tempo, a
  // sequência denunciaria que não há cálculo nenhum acontecendo ali.
  const [duracoes] = useState(() =>
    ETAPAS_LOADING.map(() => MINIMO_MS + Math.round(Math.random() * VARIACAO_MS)),
  );

  useEffect(() => {
    if (concluidas >= ETAPAS_LOADING.length) {
      const fim = setTimeout(onPronto, PAUSA_FINAL_MS);
      return () => clearTimeout(fim);
    }

    const passo = setTimeout(
      () => setConcluidas((n) => n + 1),
      duracoes[concluidas],
    );
    return () => clearTimeout(passo);
  }, [concluidas, duracoes, onPronto]);

  const porcentagem = Math.round((concluidas / ETAPAS_LOADING.length) * 100);

  return (
    <div className="flex flex-1 flex-col justify-center gap-6">
      <div className="text-center">
        <h1 className="text-2xl font-black leading-tight tracking-tight">
          {interpolar(TELA_LOADING.titulo, { nome })}
        </h1>
        <p className="mt-1 text-sm font-medium text-tinta-suave">
          {TELA_LOADING.aviso}
        </p>
      </div>

      <ol className="flex flex-col gap-4">
        {ETAPAS_LOADING.map((etapa, i) => {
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
                {/* A barra da sub-etapa atual enche sozinha, por animação de
                    CSS. As já feitas ficam cheias, as futuras ficam vazias. */}
                <div
                  className={`h-full rounded-full bg-linear-to-r from-marca to-destaque ${
                    atual ? "w-0 animate-encher" : feita ? "w-full" : "w-0"
                  }`}
                  style={
                    atual
                      ? ({
                          "--duracao": `${duracoes[i]}ms`,
                        } as React.CSSProperties)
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
        aria-label="Preparando a sua análise"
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
