/**
 * Gera as 4 silhuetas de tipo de corpo da tela 3, em SVG.
 *
 * Todas saem da MESMA função, mudando só as medidas. É isso que garante que
 * elas combinem entre si — o problema que nenhum banco de fotos resolve.
 *
 * Recorte: de baixo do busto até a metade da coxa. Sem rosto, sem identidade.
 */
import fs from "node:fs";
import path from "node:path";

const L = 240; // largura
const A = 320; // altura — 3:4
const C = L / 2; // centro

const PELE = "#e2b68f";
const PELE_SOMBRA = "#cf9f76";
const ROUPA = "#e05a12";
const ROUPA_ESCURA = "#c14a0c";

/** Uma medida por altura do corpo. `barriga` é independente da cintura. */
function silhueta({ costela, cintura, barriga, quadril, coxa }) {
  const e = (m) => C - m; // esquerda
  const d = (m) => C + m; // direita

  return [
    `M ${e(costela)} 34`,
    // costela → cintura
    `C ${e(costela) - 1} 78, ${e(cintura) - 5} 116, ${e(cintura)} 150`,
    // cintura → barriga → quadril
    `C ${e(barriga)} 176, ${e(quadril)} 196, ${e(quadril)} 218`,
    // quadril → coxa
    `C ${e(quadril)} 252, ${e(coxa)} 288, ${e(coxa)} 320`,
    `L ${d(coxa)} 320`,
    `C ${d(coxa)} 288, ${d(quadril)} 252, ${d(quadril)} 218`,
    `C ${d(quadril)} 196, ${d(barriga)} 176, ${d(cintura)} 150`,
    `C ${d(cintura) + 5} 116, ${d(costela) + 1} 78, ${d(costela)} 34`,
    "Z",
  ].join(" ");
}

/** Faixa do top, colada no topo do recorte. */
function top(costela) {
  const e = C - costela;
  const d = C + costela;
  return `M ${e} 34 L ${d} 34 L ${d - 1} 70 C ${C + 20} 82, ${C - 20} 82, ${e + 1} 70 Z`;
}

/** Short, colado na base do recorte. */
function short({ quadril, coxa }) {
  const eq = C - quadril;
  const dq = C + quadril;
  const ec = C - coxa;
  const dc = C + coxa;
  return [
    `M ${eq} 214`,
    `C ${C - 30} 226, ${C + 30} 226, ${dq} 214`,
    `C ${dq} 250, ${dc} 288, ${dc} 320`,
    `L ${ec} 320`,
    `C ${ec} 288, ${eq} 250, ${eq} 214`,
    "Z",
  ].join(" ");
}

function svg(m) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${A}" width="${L}" height="${A}" role="img" aria-hidden="true">
  <rect width="${L}" height="${A}" fill="#f5ede3"/>
  <path d="${silhueta(m)}" fill="${PELE}"/>
  <path d="${silhueta(m)}" fill="none" stroke="${PELE_SOMBRA}" stroke-width="2"/>
  <ellipse cx="${C}" cy="188" rx="3.5" ry="5" fill="${PELE_SOMBRA}" opacity="0.75"/>
  <path d="${short(m)}" fill="${ROUPA}"/>
  <path d="${top(m.costela)}" fill="${ROUPA}"/>
  <path d="M ${C - 30} 224 C ${C - 10} 232, ${C + 10} 232, ${C + 30} 224" fill="none" stroke="${ROUPA_ESCURA}" stroke-width="2" opacity="0.6"/>
</svg>
`;
}

/**
 * "Falsa magra" é a única em que a BARRIGA é maior que o quadril: corpo de
 * peso normal com gordura abdominal. É o perfil que o roteiro trata como
 * obrigatório, e se ela sair parecida com a seguinte, perde a função.
 */
const CORPOS = {
  "corpo-falsa-magra": { costela: 50, cintura: 46, barriga: 64, quadril: 56, coxa: 54 },
  "corpo-pouco-acima": { costela: 57, cintura: 56, barriga: 66, quadril: 67, coxa: 63 },
  "corpo-bastante-acima": { costela: 65, cintura: 68, barriga: 80, quadril: 79, coxa: 73 },
  "corpo-muito-acima": { costela: 74, cintura: 83, barriga: 94, quadril: 91, coxa: 83 },
};

const destino = process.argv[2];
for (const [nome, medidas] of Object.entries(CORPOS)) {
  const arquivo = path.join(destino, `${nome}.svg`);
  fs.writeFileSync(arquivo, svg(medidas));
  console.log("gerado:", arquivo);
}
