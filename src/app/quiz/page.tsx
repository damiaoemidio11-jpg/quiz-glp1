"use client";

import dynamic from "next/dynamic";

/**
 * TELAS 2 a 31 — o quiz.
 *
 * O funil é carregado sem renderização no servidor de propósito. Ele nasce das
 * respostas guardadas no navegador, e o servidor não tem acesso a elas: se
 * tentasse renderizar lá, o HTML do build sairia diferente do que o navegador
 * monta, e a página piscaria o conteúdo errado antes de se corrigir.
 *
 * O custo é zero em conversão: quem chega aqui já veio da tela 1, com o site
 * carregado e a fonte em cache. Quem precisa ser instantânea é a abertura — e
 * ela é estática, em app/page.tsx.
 */
const Funil = dynamic(
  () => import("@/components/quiz/Funil").then((m) => m.Funil),
  { ssr: false },
);

export default function Quiz() {
  return <Funil />;
}
