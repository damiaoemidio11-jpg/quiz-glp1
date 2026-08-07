import { Botao } from "@/components/ui/Botao";
import { CartaoDepoimento } from "@/components/ui/CartaoDepoimento";
import { TextoRico } from "@/components/ui/TextoRico";
import { DEPOIMENTO_FINAL } from "@/content/depoimentos";
import {
  BENEFICIOS,
  BENEFICIO_META_LIMITADA,
  POR_EXTENSO,
  TELA_RESULTADO,
} from "@/content/quiz";
import {
  calcularDivida,
  calcularMeta,
  classificarDivida,
  desejoRepetido,
  montarAlertas,
} from "@/lib/calculos";
import { PRODUTO } from "@/lib/config";
import type { Respostas } from "@/lib/respostas";
import { interpolar } from "@/lib/texto";

/**
 * Tela 31 — a análise final, em seis blocos: índice, alertas, ponte,
 * benefícios, depoimento e botão.
 *
 * O botão é LARANJA, não verde. Ele leva para a página de vendas, e seguir em
 * frente é grátis. Verde neste funil significa uma coisa só: comprar.
 *
 * O roteiro do quiz termina aqui. Preço e oferta vivem na página de vendas.
 */
export function Resultado({
  respostas,
  nome,
  onContinuar,
}: {
  respostas: Respostas;
  nome: string;
  onContinuar: () => void;
}) {
  const divida = calcularDivida(respostas);
  const faixa = classificarDivida(divida);
  const meta = calcularMeta(respostas);
  const alertas = montarAlertas(respostas);
  const repetido = desejoRepetido(respostas);

  const extenso = POR_EXTENSO[alertas.length] ?? String(alertas.length);

  // O primeiro benefício promete "5 kg além da meta". Quando o piso de IMC
  // limitou o cálculo, essa promessa deixa de bater com o número da tela — e aí
  // usamos a versão que fala do limite saudável.
  const beneficios = [
    interpolar(
      meta.limitadaPeloPiso ? BENEFICIO_META_LIMITADA : BENEFICIOS[0],
      { meta: meta.metaEstendida, data: meta.dataMeta },
    ),
    ...BENEFICIOS.slice(1),
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* ---- Bloco A · Índice de Dívida Metabólica --------------------- */}
      <header className="text-center">
        <h1 className="text-2xl font-black leading-tight tracking-tight">
          {interpolar(TELA_RESULTADO.titulo, { nome })}
        </h1>
        <p className="mt-1 text-lg font-black text-alerta">
          {TELA_RESULTADO.subtitulo}
        </p>
      </header>

      <section className="rounded-cartao border-2 border-alerta bg-cartao p-5 text-center">
        <p className="text-xs font-black tracking-widest text-tinta-suave">
          <span aria-hidden="true">🔴 </span>
          {TELA_RESULTADO.rotuloIndice}
        </p>

        <p className="mt-2">
          <span className="text-6xl font-black leading-none text-alerta">
            {divida}
          </span>
          <span className="text-2xl font-black text-tinta-suave">/100</span>
        </p>

        <p className="mt-1 text-lg font-black text-alerta">{faixa.rotulo}</p>

        <div
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-suave"
          role="img"
          aria-label={`Índice de dívida metabólica: ${divida} de 100`}
        >
          <div
            className="h-full rounded-full bg-alerta"
            style={{ width: `${divida}%` }}
          />
        </div>

        {/* A régua, para o número dela ter contra o que ser lido */}
        <ul className="mt-4 flex flex-col gap-1">
          {TELA_RESULTADO.escala.map((nivel) => {
            const ativa = divida >= nivel.min && divida <= nivel.max;
            return (
              <li
                key={nivel.rotulo}
                className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-xs ${
                  ativa
                    ? "bg-alerta font-black text-white"
                    : "font-bold text-tinta-suave"
                }`}
              >
                <span>
                  {nivel.min} a {nivel.max}
                </span>
                <span>{nivel.rotulo}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="text-base leading-relaxed">
        <TextoRico>{TELA_RESULTADO.explicacao}</TextoRico>
      </p>

      <p className="text-base leading-relaxed">
        <TextoRico>
          {interpolar(TELA_RESULTADO.traducao, { divida })}
        </TextoRico>
      </p>

      {/* Texto próprio de quem ficou perto do piso — "você tem mais a perder" */}
      {faixa.textoAlternativo && (
        <aside className="rounded-cartao border-l-4 border-marca bg-suave p-4">
          <p className="text-sm font-medium leading-relaxed">
            {faixa.textoAlternativo}
          </p>
        </aside>
      )}

      {/* ---- Bloco B · Sinais de alerta -------------------------------- */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-black leading-tight tracking-tight">
          <span aria-hidden="true">⚠️ </span>
          {interpolar(TELA_RESULTADO.alertasTitulo, {
            quantidade: alertas.length,
          })}
        </h2>

        {alertas.map((alerta) => (
          <article
            key={alerta.titulo}
            className="rounded-cartao border-2 border-borda bg-cartao p-4"
          >
            <h3 className="text-base font-black leading-snug">
              <span aria-hidden="true">❌ </span>
              {alerta.titulo}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-tinta-suave">
              {alerta.texto}
            </p>
          </article>
        ))}
      </section>

      {/* ---- Bloco C · Frase-ponte ------------------------------------- */}
      <section className="flex flex-col gap-4 border-t-2 border-borda pt-6">
        <h2 className="text-xl font-black leading-tight tracking-tight">
          {interpolar(TELA_RESULTADO.ponte.titulo, { extenso, nome })}
        </h2>

        {TELA_RESULTADO.ponte.paragrafos.map((paragrafo) => (
          <p key={paragrafo} className="text-base leading-relaxed">
            <TextoRico>{paragrafo}</TextoRico>
          </p>
        ))}

        {repetido && (
          <p className="text-base leading-relaxed">
            <TextoRico>
              {interpolar(TELA_RESULTADO.repetido, { desejo: repetido })}
            </TextoRico>
          </p>
        )}

        <p className="text-xl leading-snug">
          <TextoRico>
            {interpolar(TELA_RESULTADO.ponte.fecho, { produto: PRODUTO })}
          </TextoRico>
        </p>
      </section>

      {/* ---- Bloco D · Benefícios -------------------------------------- */}
      <section className="rounded-cartao bg-marca-clara p-5">
        <h2 className="text-lg font-black leading-snug">
          {TELA_RESULTADO.beneficiosTitulo}
        </h2>

        <ul className="mt-4 flex flex-col gap-3">
          {beneficios.map((beneficio) => (
            <li key={beneficio} className="flex gap-2 text-sm leading-relaxed">
              <span aria-hidden="true" className="shrink-0">
                ✅
              </span>
              <span>
                <TextoRico>{beneficio}</TextoRico>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- Bloco E · Depoimento final -------------------------------- */}
      <CartaoDepoimento depoimento={DEPOIMENTO_FINAL} destaque />

      {/* ---- Bloco F · Botão ------------------------------------------- */}
      <div className="flex flex-col gap-2">
        <Botao onClick={onContinuar}>{TELA_RESULTADO.botao}</Botao>
        <p className="text-center text-xs font-medium text-tinta-suave">
          {TELA_RESULTADO.selo}
        </p>
      </div>
    </div>
  );
}
