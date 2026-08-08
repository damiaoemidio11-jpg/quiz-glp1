# Imagens das telas do quiz

## Como o processo funciona

**Imagem que você manda no chat eu vejo, mas não consigo gravar em disco.** Então o caminho é:

1. Você salva o arquivo em `C:\Users\W10\Desktop\PROJETOS\imagens para usar no quiz\`
2. Me avisa
3. Eu rodo a ferramenta de preparo, que ajusta e converte:

```bash
node ferramentas/preparar-imagem.mjs "<caminho da imagem>" "public/quiz/<nome>.webp"
```

Ela descobre a cor de fundo da própria foto, **completa até 3:4 sem cortar nada** (foto de corpo
inteiro cortada em 3:4 perde a cabeça ou os pés), reduz para 600 × 800 e salva em WebP. Uma foto de
1,2 MB sai com cerca de 15 KB.

> ⚠️ Detalhe que já me pegou: o `sharp` aplica `resize` **antes** de `extend`, não importa a ordem em
> que você chama. Por isso a ferramenta faz duas passadas, gravando em buffer no meio. Sem isso, sai
> 937 × 800 em vez de 600 × 800.

**Formato de saída, sempre:** WebP, 600 × 800. Na Cloudflare o Next não redimensiona imagem sozinho, e
por isso tudo precisa entrar pronto.

---

## Tela 1 — as 4 faixas de idade

| Cartão | Salve como |
| --- | --- |
| 18 a 29 anos | `idade-18-29.webp` |
| 30 a 39 anos | `idade-30-39.webp` |
| 40 a 49 anos | `idade-40-49.webp` |
| 50 anos ou mais | `idade-50-mais.webp` |

### Especificação

| Item | O que precisa ser |
| --- | --- |
| Quem aparece | **Uma mulher da faixa de idade do cartão.** É o cartão inteiro que diz a idade — a foto tem que confirmar, não contradizer |
| Enquadramento | Do peito para cima, olhando para a câmera |
| Proporção | **3:4** (em pé), mínimo 600 × 800 px |
| Formato | **WebP**, largura máxima 800 px, já otimizada |
| ⚠️ Consistência | **Mesmo fundo, mesma luz, mesma distância e mesmo estilo de roupa nas quatro.** Só a pessoa muda |

**Por que tudo igual:** ela compara os quatro cartões em dois segundos. Se um tiver fundo claro e outro
escuro, ou um for mais perto que os outros, ela compara as *fotos* em vez de se reconhecer — e a
primeira microescolha do funil, que é o clique que começa o quiz, fica mais lenta.

**Por que isso vale a pena:** com foto, o cartão deixa de ser uma faixa de idade e passa a ser uma
**pessoa**. Ela não escolhe mais "30 a 39 anos" — ela escolhe aquela em que se reconhece.

**⚠️ Se forem pessoas reais, preciso da autorização de uso por escrito.** Evite banco de imagem
genérico: em anúncio de emagrecimento é o tipo de coisa que o Meta olha.

---

## Tela 3 — as 4 imagens de tipo de corpo

| Cartão | Arquivo | Situação |
| --- | --- | --- |
| Falsa magra | `corpo-falsa-magra.webp` | ⏳ falta |
| Pouca coisa acima | `corpo-pouco-acima.webp` | ⏳ falta |
| Bastante acima | `corpo-bastante-acima.webp` | ✅ **pronta** — a mulher de verde, 07/08/2026 |
| Muito acima | `corpo-muito-acima.webp` | ⏳ falta |

> A "bastante acima" que já está no ar veio de uma imagem **gerada por IA** pelo dono (Gemini), não de
> foto de pessoa real. Por isso não há direito de imagem nem autorização a resolver nela.
>
> **As outras três precisam sair do mesmo lugar e no mesmo estilo:** corpo inteiro, de frente, fundo
> creme liso, mesma distância. Se vierem de fonte diferente, os quatro cartões não conversam.

Mesma especificação das fotos de idade: **3:4, mínimo 600 × 800 px, WebP até 800 px de largura**, e as
quatro com **mesmo fundo, mesma luz, mesma distância e mesma roupa**. Só o corpo muda.

⚠️ **Precisam ser 4 arquivos separados.** Um print da tela inteira não serve: eu não recorto imagem,
só ligo arquivo que já existe. Se a sua ferramenta gerar tudo numa imagem só, recorte antes de salvar.

⚠️ **E os 4 corpos precisam ser diferentes de verdade.** Gerador de imagem costuma devolver quatro
variações quase idênticas quando recebe um pedido só. Coloque lado a lado antes de me mandar: se você
não distingue à primeira vista, a visitante também não vai.

> **As silhuetas em SVG que eu tinha desenhado saíram do ar em 07/08/2026** — o dono reprovou, e com
> razão: eu desenhei sem conseguir ver o resultado, e não chegou perto da referência. Estão no
> histórico do git (commit `de11070`) se um dia servirem de base.

**A "falsa magra" é a mais difícil e a mais importante:** peso normal, com gordura abdominal e pouca
definição. Se ela sair parecida com a "pouca coisa acima", a opção perde a função — e o roteiro trata
essa opção como obrigatória.

---

## Enquanto as fotos não chegam

O cartão mostra o emoji (👩 👩‍🦰 👩‍🦱 👩‍🦳) **no espaço exato** que a foto vai ocupar. Quando você salvar
os arquivos, a tela não muda de altura — só troca o emoji pela imagem.
