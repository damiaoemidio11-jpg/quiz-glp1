"use client";

import { useState } from "react";
import { Botao } from "@/components/ui/Botao";

/**
 * Tela 6 — captura do nome.
 *
 * O nome é pedido no INÍCIO, não no fim. A partir daqui oito telas usam ele, e
 * cada uma aumenta a sensação de que a análise é sobre ela, não sobre "mulheres
 * que usam caneta".
 *
 * Nada de e-mail nem telefone aqui: pedir contato antes de entregar valor é o
 * que mais derruba conclusão de quiz.
 */
export function CapturaNome({
  valorInicial,
  onResponder,
}: {
  valorInicial?: string;
  onResponder: (nome: string) => void;
}) {
  const [nome, setNome] = useState(valorInicial ?? "");
  const valido = nome.trim().length >= 2;

  return (
    <form
      className="flex flex-1 flex-col justify-center gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (valido) onResponder(nome.trim());
      }}
    >
      <h1 className="text-2xl font-black leading-tight tracking-tight">
        Antes de continuar — como você prefere que a gente te chame?
      </h1>

      <div>
        <label htmlFor="nome" className="sr-only">
          Seu primeiro nome
        </label>
        <input
          id="nome"
          type="text"
          autoComplete="given-name"
          autoFocus
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Seu primeiro nome"
          className="min-h-14 w-full rounded-cartao border-2 border-borda bg-cartao px-4 text-lg font-bold text-tinta placeholder:font-medium placeholder:text-tinta-suave focus:border-marca focus:outline-none"
        />
      </div>

      <Botao type="submit" disabled={!valido}>
        Continuar
      </Botao>

      <p className="text-center text-xs font-medium text-tinta-suave">
        🔒 É só para deixar a sua análise personalizada. Não pedimos e-mail nem
        telefone aqui.
      </p>
    </form>
  );
}
