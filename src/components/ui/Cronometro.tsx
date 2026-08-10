"use client";

import { useEffect, useState } from "react";
import { prazoDaOferta } from "@/lib/respostas";

/**
 * Contagem regressiva em MM:SS.
 *
 * O prazo é um **instante absoluto guardado em localStorage** (ver
 * `prazoDaOferta`), não uma contagem que começa do zero a cada visita. Sair da
 * página e voltar não devolve tempo nenhum — que é exatamente o que a frase ao
 * lado promete, e promessa de página tem que ser verdade até no detalhe.
 *
 * Não guarda estado de "acabou": ele é derivado do relógio a cada segundo.
 * Estado duplicado seria uma segunda fonte de verdade para a mesma coisa.
 */
export function Cronometro({
  aoZerar,
}: {
  /** Chamado quando o contador chega a zero, para a tela trocar a mensagem. */
  aoZerar?: (zerado: boolean) => void;
}) {
  // Inicializador preguiçoso: lê (ou cria) o prazo uma vez só, na montagem.
  const [fim] = useState(prazoDaOferta);
  const [agora, setAgora] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const restanteMs = Math.max(0, fim - agora);
  const zerado = restanteMs === 0;

  useEffect(() => {
    aoZerar?.(zerado);
  }, [zerado, aoZerar]);

  const totalSegundos = Math.floor(restanteMs / 1000);
  const minutos = String(Math.floor(totalSegundos / 60)).padStart(2, "0");
  const segundos = String(totalSegundos % 60).padStart(2, "0");

  return (
    <p
      className={`font-black tabular-nums ${zerado ? "text-tinta-suave" : "text-alerta"}`}
      role="timer"
      aria-live="off"
    >
      <span aria-hidden="true">⏱️ </span>
      <span className="text-4xl leading-none tracking-tight">
        {minutos}:{segundos}
      </span>
    </p>
  );
}
