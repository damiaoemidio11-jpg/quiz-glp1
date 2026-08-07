/**
 * A casca de toda tela do funil.
 *
 * Coluna de no máximo 512px, 20px de respiro lateral, 32px vertical. Esse é o
 * ritmo do funil inteiro — não invente outro espaçamento nas telas.
 */
export function Tela({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main
      className={`mx-auto flex w-full max-w-lg flex-1 flex-col px-5 py-8 ${className}`}
    >
      {children}
    </main>
  );
}
