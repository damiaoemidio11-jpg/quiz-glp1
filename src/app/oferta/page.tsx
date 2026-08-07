import { Tela } from "@/components/ui/Tela";

/**
 * PÁGINA DE VENDAS — os 10 blocos de conteudo/03-pagina-vendas.md.
 *
 * ⚠️ Ainda não construída. Isto aqui existe só para o botão do resultado ter
 * para onde ir enquanto o quiz é testado de ponta a ponta. Vem na próxima
 * fatia, e este arquivo é substituído inteiro.
 */
export default function Oferta() {
  return (
    <Tela className="justify-center gap-4 text-center">
      <p className="text-5xl" aria-hidden="true">
        🚧
      </p>
      <h1 className="text-2xl font-black leading-tight">
        A página de vendas entra aqui
      </h1>
      <p className="text-base leading-relaxed text-tinta-suave">
        O quiz já está completo. Os 10 blocos da oferta são a próxima etapa da
        construção.
      </p>
    </Tela>
  );
}
