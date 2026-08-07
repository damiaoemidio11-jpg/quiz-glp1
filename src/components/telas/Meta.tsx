import { Botao } from "@/components/ui/Botao";
import { TextoRico } from "@/components/ui/TextoRico";
import { TELA_META } from "@/content/quiz";
import { calcularMeta } from "@/lib/calculos";
import { META, PRODUTO } from "@/lib/config";
import type { Respostas } from "@/lib/respostas";
import { interpolar } from "@/lib/texto";

/**
 * Tela 27 — a meta calculada. O pico de expectativa do quiz inteiro.
 *
 * A tela devolve o que ela pediu e em seguida diz que é pouco. Ela chegou aqui
 * esperando aprovação e recebe uma provocação seguida de uma promessa MAIOR do
 * que a que ela teve coragem de pedir — e é essa promessa que sustenta o preço
 * lá na frente.
 *
 * A barra do meio não é enfeite: mostra, em proporção real, quanto do caminho é
 * a meta dela (laranja) e quanto é o que a gente acrescenta (dourado).
 */
export function Meta({
  respostas,
  nome,
  onContinuar,
}: {
  respostas: Respostas;
  nome: string;
  onContinuar: () => void;
}) {
  const meta = calcularMeta(respostas);

  // Fatia laranja = os kg que ela pediu. Fatia dourada = os kg extras.
  // Guarda contra divisão por zero quando a meta estendida é o peso de hoje.
  const proporcaoPedida =
    meta.totalKg > 0 ? Math.round((meta.diferenca / meta.totalKg) * 100) : 0;

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-black leading-tight tracking-tight">
        {interpolar(TELA_META.titulo, { nome })}
      </h1>

      {/* O que ela pediu — apresentado com respeito, para a virada doer */}
      <div className="rounded-cartao border-2 border-borda bg-cartao p-5">
        <p className="text-lg leading-snug">
          <TextoRico>
            {interpolar(TELA_META.pedido, { desejado: meta.pesoDesejado })}
          </TextoRico>
        </p>
        <p className="mt-1 text-base text-tinta-suave">
          <TextoRico>
            {meta.diferenca > 0
              ? interpolar(TELA_META.faltam, { diferenca: meta.diferenca })
              : TELA_META.faltamZero}
          </TextoRico>
        </p>
      </div>

      {/* A virada */}
      <div className="rounded-cartao bg-marca-clara p-5 text-center">
        <p className="text-base font-black leading-snug">
          <span aria-hidden="true">🎯 </span>
          {TELA_META.virada}
        </p>

        <p className="mt-3 text-sm leading-relaxed">
          <TextoRico>
            {interpolar(TELA_META.ponte, { produto: PRODUTO })}
          </TextoRico>
        </p>

        <p className="mt-2">
          <span className="text-6xl font-black leading-none text-marca-escura">
            {meta.metaEstendida}
          </span>
          <span className="ml-2 text-2xl font-black text-tinta-suave">kg</span>
        </p>

        <p className="mt-2 text-lg font-black">
          {interpolar(TELA_META.prazo, { data: meta.dataMeta })}
        </p>

        {/* Proporção: o que ela pediu × o que a gente acrescenta */}
        <div className="mt-5">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-cartao">
            <div
              className="h-full bg-marca"
              style={{ width: `${proporcaoPedida}%` }}
            />
            <div className="h-full flex-1 bg-destaque" />
          </div>
          <div className="mt-2 flex justify-between text-xs font-bold text-tinta-suave">
            <span>
              {TELA_META.hoje} · {meta.pesoAtual} kg
            </span>
            <span>{meta.metaEstendida} kg</span>
          </div>
        </div>
      </div>

      <p className="text-center text-base leading-relaxed">
        <TextoRico>
          {meta.limitadaPeloPiso
            ? interpolar(TELA_META.totalLimitado, { total: meta.totalKg })
            : interpolar(TELA_META.total, {
                total: meta.totalKg,
                alem: META.kgAlemDaMeta,
              })}
        </TextoRico>
      </p>

      <p className="text-center text-base font-black text-cta">
        <span aria-hidden="true">✅ </span>
        {TELA_META.garantia}
      </p>

      <Botao onClick={onContinuar}>{TELA_META.botao}</Botao>
    </div>
  );
}
