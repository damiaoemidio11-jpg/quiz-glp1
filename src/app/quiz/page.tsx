import { Tela } from "@/components/ui/Tela";

/**
 * TELAS 2 a 31 — o quiz.
 *
 * Ainda não construído. Vem na próxima fatia: a máquina de estados que conduz
 * as 30 telas restantes, seguindo conteudo/02-quiz.md.
 */
export default function Quiz() {
  return (
    <Tela className="justify-center gap-4 text-center">
      <p className="text-5xl" aria-hidden="true">
        🚧
      </p>
      <h1 className="text-2xl font-black leading-tight">
        As perguntas entram aqui
      </h1>
      <p className="text-base leading-relaxed text-tinta-suave">
        A idade já foi registrada. As telas 2 a 31 são a próxima etapa da
        construção.
      </p>
    </Tela>
  );
}
