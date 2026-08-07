import { SeletorIdade } from "@/components/abertura/SeletorIdade";
import { Tela } from "@/components/ui/Tela";
import { INIMIGO, NUTRICIONISTA } from "@/lib/config";

/**
 * TELA 1 — Abertura.
 *
 * Roteiro em conteudo/02-quiz.md, Etapa 1.
 *
 * Componente de servidor: é HTML estático, chega pronto e aparece instantâneo.
 * Só o seletor de idade é interativo, e ele está isolado no seu próprio
 * componente de cliente. Em funil de tráfego pago isso é dinheiro: cada 100ms
 * a mais de carregamento é gente que fecha antes de ler a headline.
 */
export default function Abertura() {
  return (
    <Tela className="justify-center gap-6">
      {/* Selo de autoridade */}
      <div className="flex items-center justify-center gap-2 rounded-full bg-suave px-4 py-2">
        <span aria-hidden="true">🩺</span>
        <p className="text-xs font-bold leading-tight text-tinta-suave">
          {NUTRICIONISTA.nome ? (
            <>
              Acompanhamento com {NUTRICIONISTA.nome} — Nutricionista CRN{" "}
              {NUTRICIONISTA.crn}
            </>
          ) : (
            <>Acompanhamento com nutricionista especializada em GLP-1</>
          )}
        </p>
      </div>

      {/* Headline — o gancho de 2 segundos */}
      <h1 className="text-center text-3xl font-black leading-tight tracking-tight">
        Você não emagreceu com a canetinha.
        <br />
        <span className="text-marca-escura">Você pegou emprestado.</span>
      </h1>

      <p className="text-center text-base font-medium leading-relaxed text-tinta-suave">
        E o seu corpo vai cobrar de volta no dia em que você parar de aplicar.
      </p>

      <p className="text-center text-base font-bold leading-snug">
        Descubra em 2 minutos o tamanho da sua{" "}
        <span className="text-marca-escura">{INIMIGO}</span> — e o que fazer para
        quitar antes que a caneta acabe.
      </p>

      {/* Prova social + promessa de tempo */}
      <div className="flex flex-col items-center gap-1">
        <p className="text-lg tracking-widest text-destaque" aria-hidden="true">
          ★★★★★
        </p>
        <p className="text-xs font-bold text-tinta-suave">
          Mais de 12.000 mulheres já fizeram esta análise
        </p>
        <p className="text-xs font-medium text-tinta-suave">
          ⏱️ Leva menos de 2 minutos · 100% gratuito
        </p>
      </div>

      {/* Faixa etária — o clique aqui é o botão de começar */}
      <div className="mt-2">
        <p className="mb-3 text-center text-base font-black">
          Selecione a sua idade para começar:
        </p>
        <SeletorIdade />
      </div>
    </Tela>
  );
}
