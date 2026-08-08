"use client";

import { useState } from "react";
import { OpcaoBotao } from "@/components/ui/OpcaoBotao";
import { OpcaoImagem } from "@/components/ui/OpcaoImagem";
import { TextoRico } from "@/components/ui/TextoRico";
import { Botao } from "@/components/ui/Botao";
import type { Tela } from "@/content/quiz";

type TelaPergunta = Extract<Tela, { tipo: "escolha-unica" | "multi-escolha" }>;

/** Opções que zeram a seleção quando marcadas ("Nenhum desses", "Não notei"). */
function ehExcludente(rotulo: string): boolean {
  return rotulo.startsWith("Nenhum") || rotulo.startsWith("Não notei");
}

export function Pergunta({
  tela,
  pergunta,
  valorInicial,
  onResponder,
}: {
  tela: TelaPergunta;
  /** A pergunta já com {nome} substituído. */
  pergunta: string;
  valorInicial?: string | string[];
  onResponder: (valor: string | string[]) => void;
}) {
  const multi = tela.tipo === "multi-escolha";
  const emCartoes = tela.tipo === "escolha-unica" && tela.layout === "imagem";
  const emojiADireita =
    tela.tipo === "escolha-unica" && tela.layout === "emoji-direita";
  const emojiEcirculo =
    tela.tipo === "escolha-unica" && tela.layout === "emoji-circulo";
  // Não precisa zerar quando a tela troca: o funil remonta este componente a
  // cada pergunta (ver a `key` em components/quiz/Funil.tsx), então a seleção
  // já nasce do zero — ou das respostas dela, quando ela volta uma tela.
  const [marcadas, setMarcadas] = useState<string[]>(
    Array.isArray(valorInicial) ? valorInicial : [],
  );

  function alternar(rotulo: string) {
    setMarcadas((atual) => {
      if (ehExcludente(rotulo)) return atual.includes(rotulo) ? [] : [rotulo];

      const semExcludentes = atual.filter((r) => !ehExcludente(r));
      return semExcludentes.includes(rotulo)
        ? semExcludentes.filter((r) => r !== rotulo)
        : [...semExcludentes, rotulo];
    });
  }

  return (
    <>
      {/* O dado vem ANTES da pergunta: ela lê a estatística, e só então é
          chamada a se posicionar diante dela. Invertendo, a pergunta chega
          sem contexto e a resposta vira chute. */}
      {tela.tipo === "escolha-unica" && tela.chamada && (
        <div className="mb-5 rounded-cartao bg-suave p-5 text-center">
          <p className="text-4xl" aria-hidden="true">
            {tela.chamada.emoji}
          </p>
          <p className="mt-2 text-lg font-black leading-snug">
            {tela.chamada.titulo}
          </p>
          <p className="mt-2 text-sm font-medium leading-relaxed text-tinta-suave">
            {tela.chamada.texto}
          </p>
        </div>
      )}

      <h1 className="mb-2 text-2xl font-black leading-tight tracking-tight">
        {/* O trecho entre ** vira âmbar sublinhado. Serve para a palavra que
            muda o sentido da pergunta — "PRETENDE" eliminar, e não "já
            eliminou". Sem o destaque, os dois títulos se parecem demais e a
            pessoa responde um pelo outro. */}
        <TextoRico classeDestaque="text-marca-escura underline decoration-2 underline-offset-4">
          {pergunta}
        </TextoRico>
      </h1>

      {tela.emojiTitulo && (
        <p className="mb-2 text-center text-4xl" aria-hidden="true">
          {tela.emojiTitulo}
        </p>
      )}

      {multi && (
        <p className="mb-4 text-sm font-medium text-tinta-suave">
          Pode marcar mais de uma
        </p>
      )}

      {emCartoes ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {tela.opcoes.map((opcao) => (
            <OpcaoImagem
              key={opcao.rotulo}
              emoji={opcao.emoji}
              rotulo={opcao.rotulo}
              imagem={opcao.imagem}
              selecionado={valorInicial === opcao.rotulo}
              onClick={() => onResponder(opcao.rotulo)}
            />
          ))}
        </div>
      ) : (
        <div className={`flex flex-col gap-3 ${multi ? "" : "mt-4"}`}>
          {tela.opcoes.map((opcao) => (
            <OpcaoBotao
              key={opcao.rotulo}
              emoji={opcao.emoji}
              imagem={opcao.imagem}
              emojiADireita={emojiADireita}
              emojiEcirculo={emojiEcirculo}
              selecionado={
                multi
                  ? marcadas.includes(opcao.rotulo)
                  : valorInicial === opcao.rotulo
              }
              onClick={() =>
                multi ? alternar(opcao.rotulo) : onResponder(opcao.rotulo)
              }
            >
              {opcao.rotulo}
            </OpcaoBotao>
          ))}
        </div>
      )}

      {/* Fato educativo — alterna com as telas "secas", como no roteiro */}
      {tela.fato && (
        <aside className="mt-5 rounded-cartao border-l-4 border-marca bg-suave p-4">
          <p className="text-sm font-medium leading-relaxed text-tinta">
            <span aria-hidden="true">💡 </span>
            {tela.fato}
          </p>
        </aside>
      )}

      {multi && (
        <div className="mt-6">
          <Botao
            onClick={() => onResponder(marcadas)}
            disabled={marcadas.length === 0}
          >
            Continuar
          </Botao>
        </div>
      )}
    </>
  );
}
