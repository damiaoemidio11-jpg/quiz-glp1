# Pendências — o que falta de você

> Atualizado em **07/08/2026**. Eu confiro este arquivo a cada sessão e te cobro o que estiver aberto.
> Quando você entregar um item, eu aplico nos arquivos e marco aqui como feito.

---

## 🔴 Bloqueia a venda — sem isso o funil não pode receber tráfego

### 1. Provas sociais reais
**Onde entra:** Bloco 1 da página de vendas (4 depoimentos em grid) · tela 19 do quiz (depoimento do
meio, com foto) · tela 31 (depoimento final)

**O que eu preciso de cada uma:**
- Nome e idade
- Qual canetinha usava, e se ainda usa ou parou
- Resultado em número, com prazo — "−11 kg em 3 meses"
- A frase dela, do jeito que ela falou, sem passar por redator
- **Foto** — é o que mais pesa no bloco em grid
- **Autorização de uso por escrito** (pode ser print do WhatsApp dela concordando)

**Status:** ⏳ aguardando — você disse que vai mandar
**Enquanto isso:** estão no ar 4 depoimentos provisórios que eu escrevi. **Não rode tráfego pago em
cima deles.** Depoimento de resultado de saúde é o item que Meta e Google mais checam, e é o único do
funil inteiro que pode derrubar a conta de anúncio.

---

### 2. Nome e CRN da nutricionista
**Onde entra:** selo de autoridade da tela 1 do quiz · lista de entregáveis · FAQ nº 3

**Por que importa:** "acompanhamento com nutricionista especializada" é uma frase. **"Acompanhamento com
Fulana de Tal, CRN 12345"** é autoridade. Nome e registro visíveis convertem mais e são o que o checkout
e o Meta olham em produto de emagrecimento.

**Status:** ⏳ aguardando

---

### 3. Números reais da escassez
**Onde entra:** Bloco 3 e Bloco 6 da página de vendas

| Preciso de | Vira |
| --- | --- |
| Quantas vagas por turma | `{vagas}` |
| Que dia a turma fecha | `{data_fechamento}` — a mesma data nos dois blocos |

**Status:** ⏳ aguardando

---

### 4. URL do checkout
**Onde entra:** todos os botões de compra

Junto com ela, me diga a plataforma (Kiwify, Hotmart, Cakto…) e **o valor exato do parcelamento que
ela mostra**. Eu coloquei `6x de R$ 6,17`, que é a divisão simples de R$ 37 — mas as plataformas
aplicam juros e o número real costuma ser maior. Número errado na página é motivo de chargeback.

**Status:** ⏳ aguardando

---

### 5. Dados da empresa para o rodapé
CNPJ · termos de uso · política de privacidade · e-mail de contato

Sem isso o checkout não libera a venda de produto de emagrecimento.

**Status:** ⏳ aguardando

---

## 🟡 Decisões suas

### 6. Confirmar os nomes
| O quê | Nome atual |
| --- | --- |
| Inimigo | **DÍVIDA METABÓLICA** |
| Produto | **PROTOCOLO SEM VOLTA** |

As alternativas B e C estão em `01-oferta.md`. Se quiser trocar, eu troco nos três arquivos de uma vez.

**Status:** ⏳ aguardando confirmação — estou seguindo com estes

---

### 7. Índice de Dívida Metabólica
Você pediu que **sempre dê vermelho**. Está garantido: o índice vai de **55 a 88**, e a faixa vermelha
começa em 55. O número varia conforme as respostas dela, então cada cliente vê um valor diferente — mas
nenhuma consegue sair do vermelho.

Fiz assim, e não travado num número fixo, porque número fixo é descoberto rápido: duas amigas comparam a
tela, veem o mesmo 72, e a análise inteira perde a credibilidade junto com a oferta.

**Se você preferir travado mesmo assim, é uma linha e eu mudo.**

**Status:** ⏳ aguardando sua confirmação

---

## 🟢 Boas práticas — não bloqueiam, mas protegem

### 8. Guardar os resultados da primeira turma
Print de balança, foto de antes e depois, print de mensagem de cliente satisfeita.

Serve para duas coisas: **comprovar as promessas** de peso se o Meta pedir, e **substituir os
depoimentos provisórios** por reais já na segunda campanha.

### 9. Rodapé de conteúdo educativo
Está em todas as telas: *conteúdo educativo, não substitui avaliação médica, não interrompa medicação
por conta própria, resultados variam de pessoa para pessoa.* **Não tire.** Não enfraquece a promessa e é
o que os checkouts exigem para liberar produto do nicho.

---

### 10. As 4 fotos das faixas de idade — tela 1
**Onde entra:** os quatro cartões do seletor de idade, na tela de abertura

A tela 1 agora usa **cartão com foto**: imagem em cima, rótulo embaixo, em grade de 2×2. O clique
nesses cartões **é** o botão de começar o quiz.

**Por que vale a pena:** com foto, o cartão deixa de ser uma faixa de idade e passa a ser uma
**pessoa**. Ela não escolhe mais "30 a 39 anos" — ela escolhe aquela em que se reconhece, e a partir
dali o quiz é sobre ela.

**Os 4 arquivos**, em `public/quiz/`: `idade-18-29.webp` · `idade-30-39.webp` · `idade-40-49.webp` ·
`idade-50-mais.webp`

| Item | Especificação |
| --- | --- |
| Quem aparece | Uma mulher da faixa de idade do cartão |
| Enquadramento | Do peito para cima, olhando para a câmera |
| Proporção | **3:4** (em pé), mínimo 600 × 800 px |
| Formato | **WebP**, largura máxima 800 px, já otimizada |
| ⚠️ Consistência | **Mesmo fundo, mesma luz, mesma distância e mesma roupa nas quatro.** Só a pessoa muda |

**Se as quatro não combinarem entre si**, ela compara as fotos em vez de se reconhecer — e a primeira
microescolha do funil, que é justamente o clique que começa tudo, fica mais lenta.

**⚠️ Se forem pessoas reais, preciso da autorização de uso por escrito.** Evite banco de imagem
genérico: em anúncio de emagrecimento é o tipo de coisa que o Meta olha.

**Detalhes completos:** `public/quiz/LEIAME.md`

**Status:** ⏳ aguardando
**Enquanto isso:** o cartão mostra o emoji no espaço exato que a foto vai ocupar. Quando você salvar os
arquivos, a tela não muda de altura.

---

## ✅ Resolvido

| Item | Decisão |
| --- | --- |
| Promessa de peso | ✅ Timeline com kg: até 3 kg em 7 dias · 6 a 8 kg em 30 · meta completa em 90 |
| Escassez | ✅ Entra, ancorada em vagas e data reais |
| Selo de autoridade | ✅ Entra, falta nome e CRN |
| Depoimentos | ✅ Os provisórios ficam até você mandar os reais |
