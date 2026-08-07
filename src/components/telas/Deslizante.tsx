"use client";

import { useState } from "react";
import { Botao } from "@/components/ui/Botao";
import type { Tela } from "@/content/quiz";

type TelaSlider = Extract<Tela, { tipo: "slider" }>;

/**
 * Telas 24 a 26 — peso, altura e peso desejado.
 *
 * O número aparece grande acima do controle porque no celular o dedo tampa o
 * cursor: se o valor ficasse só na barra, ela arrastaria às cegas.
 */
export function Deslizante({
  tela,
  valorInicial,
  onResponder,
}: {
  tela: TelaSlider;
  valorInicial?: number;
  onResponder: (valor: number) => void;
}) {
  // O funil remonta este componente a cada tela (ver a `key` em
  // components/quiz/Funil.tsx), então o valor já nasce certo em cada slider.
  const [valor, setValor] = useState(valorInicial ?? tela.padrao);

  const exibido = valor.toFixed(tela.casas ?? 0).replace(".", ",");

  return (
    <div className="flex flex-1 flex-col justify-center gap-8">
      <h1 className="text-center text-2xl font-black leading-tight tracking-tight">
        {tela.pergunta}
      </h1>

      <div className="text-center">
        <span className="text-6xl font-black leading-none text-marca-escura">
          {exibido}
        </span>
        <span className="ml-2 text-2xl font-black text-tinta-suave">
          {tela.unidade}
        </span>
      </div>

      <div>
        <label htmlFor={tela.id} className="sr-only">
          {tela.pergunta}
        </label>
        <input
          id={tela.id}
          type="range"
          min={tela.min}
          max={tela.max}
          step={tela.passo}
          value={valor}
          onChange={(e) => setValor(Number(e.target.value))}
          className="h-3 w-full cursor-pointer appearance-none rounded-full bg-suave accent-marca"
        />
        <div className="mt-2 flex justify-between text-xs font-bold text-tinta-suave">
          <span>
            {tela.min.toFixed(tela.casas ?? 0).replace(".", ",")} {tela.unidade}
          </span>
          <span>
            {tela.max.toFixed(tela.casas ?? 0).replace(".", ",")} {tela.unidade}
          </span>
        </div>
      </div>

      <Botao onClick={() => onResponder(valor)}>Continuar</Botao>
    </div>
  );
}
