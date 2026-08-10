"use client";

import dynamic from "next/dynamic";

/**
 * A PÁGINA DE VENDAS — os 10 blocos de conteudo/03-pagina-vendas.md.
 *
 * Sem renderização no servidor, pelo mesmo motivo do quiz: a página inteira é
 * personalizada com as respostas que estão no navegador dela — o nome, o índice
 * de dívida, a meta, o total de quilos. O servidor não tem acesso a nada disso.
 */
const PaginaOferta = dynamic(
  () => import("@/components/oferta/PaginaOferta").then((m) => m.PaginaOferta),
  { ssr: false },
);

export default function Oferta() {
  return <PaginaOferta />;
}
