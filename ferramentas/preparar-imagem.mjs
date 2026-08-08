/**
 * Prepara uma imagem para virar cartão do quiz.
 *
 * O que ele faz, nesta ordem:
 *   1. Descobre a cor de fundo lendo um pixel do canto
 *   2. Completa a imagem até a proporção 3:4 com essa mesma cor, em vez de
 *      cortar — foto de corpo inteiro cortada em 3:4 perde a cabeça ou os pés
 *   3. Reduz para 600 × 800 e salva em WebP
 *
 * Por que WebP e por que 800px: na Cloudflare o Next não redimensiona imagem
 * sozinho (ver PENDENCIAS.md, item 10), então tudo tem que entrar pronto.
 *
 * Uso:
 *   node ferramentas/preparar-imagem.mjs <entrada> <saida.webp>
 */
import sharp from "sharp";

const [entrada, saida] = process.argv.slice(2);

if (!entrada || !saida) {
  console.error("uso: node ferramentas/preparar-imagem.mjs <entrada> <saida.webp>");
  process.exit(1);
}

const LARGURA = 600;
const ALTURA = 800; // 3:4

const original = sharp(entrada);
const { width, height } = await original.metadata();

// Um pixel perto do canto superior esquerdo: em foto de estúdio é o fundo.
const { data } = await sharp(entrada)
  .extract({ left: 4, top: 4, width: 1, height: 1 })
  .raw()
  .toBuffer({ resolveWithObject: true });
const fundo = { r: data[0], g: data[1], b: data[2] };

// Quanto falta de largura para chegar em 3:4 sem cortar nada da altura.
const larguraAlvo = Math.max(width, Math.round(height * (LARGURA / ALTURA)));
const sobra = larguraAlvo - width;

/**
 * DUAS passadas, e não uma só: o sharp aplica as operações numa ordem fixa
 * própria, em que o `resize` acontece ANTES do `extend`. Numa passada só, ele
 * reduziria para 600×800 e depois grudaria as bordas, devolvendo 937×800.
 * Gravar em buffer no meio força a ordem que a gente quer.
 */
const emProporcao = await sharp(entrada)
  .extend({
    left: Math.floor(sobra / 2),
    right: Math.ceil(sobra / 2),
    background: fundo,
  })
  .toBuffer();

await sharp(emProporcao)
  .resize(LARGURA, ALTURA, { fit: "fill" })
  .flatten({ background: fundo }) // PNG com transparência vira fundo sólido
  .webp({ quality: 82 })
  .toFile(saida);

const final = await sharp(saida).metadata();
console.log(
  `${entrada}\n  ${width}×${height} → ${final.width}×${final.height} webp` +
    `  ·  fundo rgb(${fundo.r},${fundo.g},${fundo.b})  ·  ${saida}`,
);
