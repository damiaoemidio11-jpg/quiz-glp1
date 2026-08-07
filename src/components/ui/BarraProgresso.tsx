/**
 * Barra de progresso do quiz.
 *
 * O preenchimento usa o gradiente laranja → dourado, que é o único gradiente
 * do sistema. Meio segundo de transição: rápido o bastante para não atrasar,
 * lento o bastante para ela ver o avanço acontecer — e é esse "ver avançar"
 * que segura a pessoa até o fim.
 */
export function BarraProgresso({
  atual,
  total,
}: {
  atual: number;
  total: number;
}) {
  const porcentagem = Math.min(100, Math.round((atual / total) * 100));

  return (
    <div className="mb-6">
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-suave"
        role="progressbar"
        aria-valuenow={atual}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`Pergunta ${atual} de ${total}`}
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-marca to-destaque transition-all duration-500 ease-out"
          style={{ width: `${porcentagem}%` }}
        />
      </div>
      <p className="mt-2 text-right text-xs font-bold text-tinta-suave">
        {atual} de {total}
      </p>
    </div>
  );
}
