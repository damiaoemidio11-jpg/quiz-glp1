import { Fragment } from "react";

/**
 * Renderiza **negrito** dentro de um texto vindo dos arquivos de conteúdo.
 *
 * É de propósito que só exista negrito: os arquivos em src/content/ são copy,
 * não HTML. Se um dia precisarmos de mais formatação, o certo é criar um
 * componente próprio para aquele bloco, não expandir isto.
 */
export function TextoRico({ children }: { children: string }) {
  const partes = children.split(/\*\*(.+?)\*\*/g);

  return (
    <>
      {partes.map((parte, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-black">
            {parte}
          </strong>
        ) : (
          <Fragment key={i}>{parte}</Fragment>
        ),
      )}
    </>
  );
}
