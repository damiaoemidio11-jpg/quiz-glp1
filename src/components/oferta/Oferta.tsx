"use client";

import { useState } from "react";
import { Cronometro } from "@/components/ui/Cronometro";
import { TextoRico } from "@/components/ui/TextoRico";
import {
  BLOCO_BONUS,
  BLOCO_ENTREGA,
  BLOCO_ESCASSEZ,
  BLOCO_FAQ,
  BLOCO_FINAL,
  BLOCO_GARANTIA,
  BLOCO_PRECO,
  BLOCO_TIMELINE,
  DESTAQUE_PROMESSA,
} from "@/content/oferta";
import { calcularDivida, calcularMeta } from "@/lib/calculos";
import {
  CHECKOUT_URL,
  PRECO,
  PROMESSA_DESTAQUE,
  TURMA,
  VALOR_PARCELA,
} from "@/lib/config";
import type { Respostas } from "@/lib/respostas";
import { interpolar } from "@/lib/texto";

/**
 * Não existe mais data nenhuma nesta página, e é de propósito.
 *
 * A `TURMA.fechamento` continua no config porque a nutricionista precisa dela
 * para organizar a turma — mas ela **não aparece para a cliente.** Data fixa na
 * página desmentiria o cronômetro de 15 minutos: se a condição vale até o fim
 * do mês, o relógio não vale nada. A página conta uma história só, e é a das
 * vagas acabando.
 */
const reais = (v: number) =>
  v.toLocaleString("pt-BR", { minimumFractionDigits: 2 });

/**
 * O botão de compra — o ÚNICO verde do funil inteiro.
 *
 * Do quiz até aqui, tudo é laranja. Em 25 telas o olho dela aprendeu que
 * laranja significa "seguir em frente, e é grátis". O verde aparece uma vez só,
 * e significa outra coisa.
 *
 * Fica fora do componente da página de propósito: definido dentro do render,
 * ele seria um componente novo a cada pintura, e o React desmontaria e
 * remontaria o botão à toa.
 */
function BotaoCompra({ rotulo }: { rotulo: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      className="flex min-h-14 w-full items-center justify-center rounded-cartao bg-cta px-5 py-4 text-center text-lg font-black tracking-tight text-white shadow-lg transition-all duration-200 hover:bg-cta-escuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta active:scale-[0.98]"
    >
      {rotulo}
    </a>
  );
}

/**
 * BLOCOS 3 a 10 — a oferta.
 *
 * Uma página só, rolável. Os oito blocos são uma sequência de argumentos e
 * precisam ser lidos nessa ordem: escassez (por que agora) → timeline (o que
 * acontece) → bônus e entrega (o que vem) → preço (quanto) → garantia (e se
 * não der certo) → FAQ (as dúvidas) → o último empurrão.
 *
 * **Verde é o botão de compra, e só ele.** É o único lugar do funil inteiro com
 * essa cor num botão — todo o resto, do quiz até aqui, é laranja. O olho dela
 * já aprendeu em 25 telas que laranja significa "seguir em frente, é grátis".
 */
export function Oferta({
  respostas,
  nome,
}: {
  respostas: Respostas;
  nome: string;
}) {
  const meta = calcularMeta(respostas);
  const divida = calcularDivida(respostas);
  // Quem sabe se o prazo acabou é o cronômetro, que é quem tem o relógio. Ele
  // avisa a página, e a página só troca a frase.
  const [prazoZerado, setPrazoZerado] = useState(false);

  const total = BLOCO_PRECO.itens.reduce((soma, i) => soma + i.valor, 0);
  const desconto = Math.round((1 - PRECO.valor / total) * 100);

  return (
    <div className="flex flex-col gap-10">
      {/* ---- 3 · Escassez ------------------------------------------------ */}
      <section className="rounded-cartao border-2 border-alerta/40 bg-alerta/5 p-5 text-center">
        <p className="text-3xl font-black leading-tight text-alerta">
          <span aria-hidden="true">⚠️ </span>
          <TextoRico classeDestaque="text-alerta">
            {interpolar(BLOCO_ESCASSEZ.titulo, { vagas: TURMA.vagas })}
          </TextoRico>
        </p>
        <p className="mt-0.5 text-base font-bold text-tinta-suave">
          {BLOCO_ESCASSEZ.complementoTitulo}
        </p>

        <div className="mt-3">
          <Cronometro aoZerar={setPrazoZerado} />
          <p className="mt-1 text-xs font-bold text-tinta-suave">
            {prazoZerado
              ? BLOCO_ESCASSEZ.avisoZerado
              : BLOCO_ESCASSEZ.avisoContador}
          </p>
        </div>

        {/* Dois avisos de uma linha, cada um no seu bloco. Parágrafo longo aqui
            é onde o dedo começa a rolar rápido, e ela chega no preço sem ter
            lido a urgência. */}
        <ul className="mt-5 flex flex-col gap-2 text-left">
          {BLOCO_ESCASSEZ.avisos.map((aviso) => (
            <li
              key={aviso.texto}
              className="flex gap-3 rounded-cartao bg-cartao p-3 text-sm leading-snug"
            >
              <span aria-hidden="true" className="shrink-0 text-lg">
                {aviso.emoji}
              </span>
              <span>
                <TextoRico>{aviso.texto}</TextoRico>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-3 rounded-cartao bg-cartao p-4 text-left">
          <p className="text-base font-black leading-snug">
            {interpolar(BLOCO_ESCASSEZ.tituloPlano, { nome })}
          </p>
          <p className="mt-1 text-sm font-bold text-tinta-suave">
            {BLOCO_ESCASSEZ.textoPlano}
          </p>

          <ul className="mt-2 flex flex-col gap-1.5">
            {BLOCO_ESCASSEZ.perdas.map((perda) => (
              <li
                key={perda}
                className="flex gap-2 text-sm leading-snug text-tinta"
              >
                <span aria-hidden="true" className="shrink-0 text-alerta">
                  ✕
                </span>
                <span>
                  <TextoRico>{perda}</TextoRico>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 text-base leading-snug">
          <TextoRico classeDestaque="font-black text-marca-escura">
            {interpolar(BLOCO_ESCASSEZ.decisao, { nome })}
          </TextoRico>
        </p>
      </section>

      {/* ---- A promessa, em destaque ------------------------------------- */}
      {/* Fica entre a escassez e a timeline: ela acabou de ler que o tempo
          está acabando, e a próxima coisa que vê é o que ganha se agir. Sem
          forma de cartão preenchido — a regra da tela 10 vale aqui também, e
          nada além do botão de compra pode parecer clicável. */}
      <section className="border-y-2 border-marca/30 py-6 text-center">
        <p className="text-base font-black tracking-widest text-tinta-suave uppercase">
          {interpolar(DESTAQUE_PROMESSA.prazo, {
            dias: PROMESSA_DESTAQUE.prazoDias,
          })}
        </p>
        <p className="mt-1 text-4xl font-black leading-tight tracking-tight text-marca-escura text-balance">
          {interpolar(DESTAQUE_PROMESSA.resultado, {
            kg: PROMESSA_DESTAQUE.kgAte,
          })}
        </p>
      </section>

      {/* ---- 4 · Timeline ------------------------------------------------ */}
      <section className="flex flex-col gap-4">
        <h2 className="text-center text-2xl font-black leading-tight tracking-tight text-balance">
          <TextoRico classeDestaque="text-marca-escura">
            {interpolar(BLOCO_TIMELINE.titulo, { nome })}
          </TextoRico>
        </h2>

        {BLOCO_TIMELINE.marcos.map((marco) => (
          <article
            key={marco.prazo}
            className="rounded-cartao border-2 border-borda bg-cartao p-4"
          >
            <p className="flex flex-wrap items-baseline gap-x-2 text-base font-black leading-snug">
              <span aria-hidden="true">{marco.emoji}</span>
              <span>{marco.prazo}</span>
              <span className="text-marca-escura">
                —{" "}
                {interpolar(marco.resultado, {
                  kg: PROMESSA_DESTAQUE.kgAte,
                })}
              </span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-tinta-suave">
              {/* Sem interpolação: desde o arco de 21 dias, o número vive só
                  no `resultado` de cada marco, e o texto é argumento puro. */}
              <TextoRico>{marco.texto}</TextoRico>
            </p>
          </article>
        ))}

        <p className="text-center text-lg font-black text-cta-escuro">
          <span aria-hidden="true">✅ </span>
          {BLOCO_TIMELINE.fechamento}
        </p>
      </section>

      {/* ---- 5 · Bônus --------------------------------------------------- */}
      <section className="flex flex-col gap-4">
        <h2 className="text-center text-2xl font-black leading-tight tracking-tight text-balance">
          {BLOCO_BONUS.titulo}
        </h2>

        {BLOCO_BONUS.itens.map((bonus, i) => (
          <article
            key={bonus.nome}
            className="rounded-cartao border-2 border-marca/30 bg-marca-clara/40 p-4"
          >
            <p className="text-base font-black leading-snug">
              <span aria-hidden="true">{bonus.emoji} </span>
              Bônus {i + 1} — {bonus.nome}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-tinta">
              <strong className="font-black">{bonus.chamada}</strong>{" "}
              {bonus.texto}
            </p>
            <p className="mt-2 text-xs font-black text-tinta-suave">
              Valor: {bonus.valor}
            </p>
          </article>
        ))}
      </section>

      {/* ---- 6 · Tudo que você recebe ------------------------------------ */}
      <section className="rounded-cartao bg-suave p-5">
        <h2 className="text-xl font-black leading-snug">
          {BLOCO_ENTREGA.titulo}
        </h2>
        <ul className="mt-4 flex flex-col gap-3">
          {BLOCO_ENTREGA.itens.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-relaxed">
              <span aria-hidden="true" className="shrink-0">
                ✅
              </span>
              <span>
                <TextoRico>{item}</TextoRico>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-cartao bg-cartao px-4 py-3 text-center text-sm font-black">
          <TextoRico classeDestaque="text-alerta">
            {BLOCO_ENTREGA.rodape}
          </TextoRico>
        </p>
      </section>

      {/* ---- 7 · Preço --------------------------------------------------- */}
      <section className="flex flex-col gap-4">
        <h2 className="text-center text-2xl font-black leading-tight tracking-tight text-balance">
          {BLOCO_PRECO.titulo}
        </h2>

        <div className="overflow-hidden rounded-cartao border-2 border-borda bg-cartao">
          <ul>
            {BLOCO_PRECO.itens.map((item) => (
              <li
                key={item.nome}
                className="flex items-center justify-between gap-3 border-b border-borda px-4 py-2.5 text-sm"
              >
                <span className="font-medium">{item.nome}</span>
                <span className="shrink-0 font-bold text-tinta-suave">
                  R$ {item.valor}
                </span>
              </li>
            ))}
          </ul>
          <p className="flex items-center justify-between gap-3 bg-suave px-4 py-3 text-base font-black">
            <span>{BLOCO_PRECO.rotuloTotal}</span>
            <s className="text-tinta-suave">R$ {total}</s>
          </p>
        </div>

        <div className="rounded-cartao border-2 border-cta bg-cta/10 p-6 text-center">
          <p className="text-base font-bold text-tinta-suave">
            {BLOCO_PRECO.hoje}
          </p>
          <p className="mt-1">
            <span className="text-6xl font-black leading-none text-cta-escuro">
              R$ {PRECO.valor}
            </span>
          </p>
          <p className="mt-2 text-base font-black">
            ou {PRECO.parcelas}x de R$ {reais(VALOR_PARCELA)}
          </p>
          <p className="mt-1 inline-block rounded-full bg-cta px-3 py-1 text-xs font-black text-white">
            {desconto}% de desconto
          </p>

          <p className="mt-4 text-sm leading-relaxed">
            <TextoRico>{BLOCO_PRECO.comparacao}</TextoRico>
          </p>

          <div className="mt-5">
            <BotaoCompra rotulo={BLOCO_PRECO.botao} />
          </div>
          <p className="mt-2 text-xs font-medium text-tinta-suave">
            {BLOCO_PRECO.pagamento}
          </p>
        </div>
      </section>

      {/* ---- 8 · Garantia ------------------------------------------------ */}
      <section className="rounded-cartao border-2 border-borda bg-cartao p-5 text-center">
        <div
          aria-hidden="true"
          className="mx-auto flex size-28 flex-col items-center justify-center rounded-full border-4 border-cta text-cta-escuro"
        >
          <span className="text-[10px] font-black tracking-widest">
            {BLOCO_GARANTIA.selo.linha1}
          </span>
          <span className="text-3xl font-black leading-none">
            {BLOCO_GARANTIA.selo.linha2}
          </span>
          <span className="text-[10px] font-black tracking-widest">
            {BLOCO_GARANTIA.selo.linha3}
          </span>
        </div>

        <h2 className="mt-4 text-xl font-black leading-snug">
          <span aria-hidden="true">🛡️ </span>
          {BLOCO_GARANTIA.titulo}
        </h2>

        {BLOCO_GARANTIA.paragrafos.map((p) => (
          <p key={p} className="mt-3 text-sm leading-relaxed text-tinta">
            <TextoRico>{p}</TextoRico>
          </p>
        ))}

        <p className="mt-4 text-base font-black leading-snug text-cta-escuro">
          {BLOCO_GARANTIA.fechamento}
        </p>
      </section>

      {/* ---- 9 · FAQ ----------------------------------------------------- */}
      <section className="flex flex-col gap-3">
        <h2 className="text-center text-2xl font-black leading-tight tracking-tight text-balance">
          {BLOCO_FAQ.titulo}
        </h2>

        {BLOCO_FAQ.itens.map((item) => (
          /* <details> nativo: abre sem JavaScript, é acessível por teclado e
             não custa biblioteca nenhuma. */
          <details
            key={item.pergunta}
            className="group rounded-cartao border-2 border-borda bg-cartao"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-black leading-snug marker:content-none">
              {item.pergunta}
              <span
                aria-hidden="true"
                className="shrink-0 text-marca-escura transition-transform duration-200 group-open:rotate-45"
              >
                ＋
              </span>
            </summary>
            <p className="border-t border-borda p-4 text-sm leading-relaxed text-tinta-suave">
              <TextoRico>{item.resposta}</TextoRico>
            </p>
          </details>
        ))}
      </section>

      {/* ---- 10 · CTA final ---------------------------------------------- */}
      <section className="flex flex-col gap-4 border-t-2 border-borda pt-8">
        <h2 className="text-center text-2xl font-black leading-tight tracking-tight text-balance">
          <TextoRico classeDestaque="text-alerta">
            {interpolar(BLOCO_FINAL.titulo, { nome, divida })}
          </TextoRico>
        </h2>

        {BLOCO_FINAL.paragrafos.map((p) => (
          <p key={p} className="text-base leading-relaxed">
            <TextoRico>{p}</TextoRico>
          </p>
        ))}

        <div className="flex flex-col gap-3">
          {BLOCO_FINAL.caminhos.map((caminho) => (
            <p
              key={caminho.texto}
              className="flex gap-2 rounded-cartao border-2 border-borda bg-cartao p-4 text-sm leading-relaxed"
            >
              <span aria-hidden="true" className="shrink-0">
                {caminho.emoji}
              </span>
              <span>
                <TextoRico>
                  {interpolar(caminho.texto, { total: meta.totalKg })}
                </TextoRico>
              </span>
            </p>
          ))}
        </div>

        <p className="text-center text-lg leading-snug">
          <TextoRico classeDestaque="font-black text-cta-escuro">
            {interpolar(BLOCO_FINAL.fechamento, { preco: PRECO.valor })}
          </TextoRico>
        </p>

        <BotaoCompra
          rotulo={interpolar(BLOCO_FINAL.botao, { preco: PRECO.valor })}
        />

        <p className="text-center text-xs font-bold text-tinta-suave">
          {interpolar(BLOCO_FINAL.apoio, {
            parcelas: PRECO.parcelas,
            parcela: reais(VALOR_PARCELA),
          })}
        </p>
        <p className="text-center text-xs font-medium text-tinta-suave">
          {BLOCO_FINAL.seguranca}
        </p>
      </section>
    </div>
  );
}
