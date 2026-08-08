# Imagens das telas do quiz

Eu não consigo salvar imagem no disco a partir da conversa. Você salva os arquivos aqui, com
**exatamente estes nomes**, e eu ligo — é uma linha por imagem.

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

## Tela 3 — as 4 silhuetas de tipo de corpo ✅ prontas

`corpo-falsa-magra.svg` · `corpo-pouco-acima.svg` · `corpo-bastante-acima.svg` · `corpo-muito-acima.svg`

**Não são fotos, são desenho** — SVG gerado por código, recorte de baixo do busto até a metade da coxa,
sem rosto. As quatro saem da mesma função: muda só a medida da costela, cintura, barriga, quadril e
coxa. É isso que garante que elas combinem entre si.

O gerador está em `ferramentas/gerar-corpos.mjs`. Para mexer nas proporções, altere a tabela `CORPOS` no
fim do arquivo e rode:

```bash
node ferramentas/gerar-corpos.mjs public/quiz
```

> A "falsa magra" é a única em que a **barriga é maior que o quadril** — corpo de peso normal com
> gordura abdominal. Se ela sair parecida com a "pouca coisa acima", a opção perde a função, e o
> roteiro trata essa opção como obrigatória.

---

## Enquanto as fotos não chegam

O cartão mostra o emoji (👩 👩‍🦰 👩‍🦱 👩‍🦳) **no espaço exato** que a foto vai ocupar. Quando você salvar
os arquivos, a tela não muda de altura — só troca o emoji pela imagem.
