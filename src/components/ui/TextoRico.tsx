import { Fragment } from "react";

/**
 * Renderiza **negrito** dentro de um texto vindo dos arquivos de conteúdo.
 *
 * É de propósito que só exista negrito: os arquivos em src/content/ são copy,
 * não HTML. Se um dia precisarmos de mais formatação, o certo é criar um
 * componente próprio para aquele bloco, não expandir isto.
 */
export function TextoRico({
  children,
  classeDestaque = "font-black",
}: {
  children: string;
  /**
   * Como o trecho entre ** aparece. O padrão é só peso da fonte, que basta em
   * parágrafo. Em título — que já é todo font-black — peso não distingue nada,
   * e aí o destaque precisa vir de cor e sublinhado.
   */
  classeDestaque?: string;
}) {
  const partes = children.split(/\*\*(.+?)\*\*/g);

  return (
    <>
      {partes.map((parte, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={classeDestaque}>
            {parte}
          </strong>
        ) : (
          <Fragment key={i}>{parte}</Fragment>
        ),
      )}
    </>
  );
}
