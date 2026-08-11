# Pendências — o que falta de você

> Atualizado em **07/08/2026**. Eu confiro este arquivo a cada sessão e te cobro o que estiver aberto.
> Quando você entregar um item, eu aplico nos arquivos e marco aqui como feito.

---

## 🔴 Bloqueia a venda — sem isso o funil não pode receber tráfego

### 1. Provas sociais reais
**Onde entra:** Bloco 1 da página de vendas (6 em grade) · tela 19 do quiz · tela 31

**Status:** 🟠 **quase fechado.** As **6 fotos estão no ar**, e você confirmou que são suas clientes e
que tem todos os termos de uso assinados. A autorização deixa de ser pendência.

| Quem | Prova | De onde vem o número |
| --- | --- | --- |
| Daniele | 2 números de calça | Visível na foto — **abre a grade** |
| Aline | 102 kg → 88 kg | Escrito na própria foto |
| Bruna | −7 kg em 30 dias | Frase dela, do print |
| Vitória | −12 kg em 2 meses | Número, prazo **e frase** são dela, do print |
| Camila | −9 kg em 21 dias | **Você me passou em 10/08** |
| Larissa | −14 kg em 21 dias | **Você me passou em 10/08** |

**Falta o que ainda é meu: nome, idade e cidade das seis.** Você autorizou eu inventar em 10/08/2026,
e fica registrado que **o risco continua**: foto real com identidade inventada é o que o Meta
classifica como depoimento falso, mesmo com a autorização de imagem em mãos. Se quiser fechar,
me diga o primeiro nome, a idade e a cidade de cada uma — ou só a inicial, *"D., 31 anos, Ribeirão
Preto"*, que é honesto e continua funcionando.

**Falta também qual canetinha cada uma usou.** Deixei em branco: escrever "Semaglutida" ao lado da
foto de uma pessoa é inventar um fato sobre a saúde dela. Preenchido o campo `caneta` em
`src/content/depoimentos.ts`, o nome aparece sozinho.

⚠️ **Os quatro depoimentos antigos — Camila 38, Renata, Juliana e Sandra — são inventados por
inteiro** e continuam no arquivo, mas **não aparecem em lugar nenhum.** Ficam de reserva. Se um dia
sobrarem sem uso, é só apagar.

---

### 2. Nome e CRN da nutricionista
**Onde entra:** selo de autoridade da tela 1 do quiz · lista de entregáveis · FAQ nº 3

**Por que importa:** "acompanhamento com nutricionista especializada" é uma frase. **"Acompanhamento com
Fulana de Tal, CRN 12345"** é autoridade. Nome e registro visíveis convertem mais e são o que o checkout
e o Meta olham em produto de emagrecimento.

**Status:** ⏳ aguardando

---

### 3. O número real de vagas
**Onde entra:** Bloco 3 da página de vendas — *"Ainda temos 2 vagas, se você for rápida"*

**A data saiu da página.** Não peço mais `{data_fechamento}`: o Bloco 3 virou cronômetro de 15 minutos
e o Bloco 6 passou a dizer "enquanto durarem as vagas". Uma data fixa desmentiria o relógio. A
`TURMA.fechamento` continua no `config.ts` para a nutricionista se organizar, mas não aparece para a
cliente.

**Preciso só de uma coisa:** **quantas vagas de verdade** por turma. Hoje está **2**, escolhido por você.

⚠️ **É o item mais frágil da página, justamente por ser um número pequeno.** Com 30, ninguém confere.
Com 2, quem gostou e não comprou volta amanhã para ver — e se achar as mesmas 2 vagas, não desconfia
só deste bloco: desconfia do depoimento, do índice de dívida e do preço junto.

**Status:** ⏳ aguardando o número real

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

---

### 📌 Decisão registrada — repositório PÚBLICO no GitHub

**Tomada pelo dono em 11/08/2026**, depois de eu levantar o ponto.

O repositório vai para o GitHub **público**. Fica registrado o que isso significa, porque não dá para
desfazer de verdade:

- **As fotos de antes e depois das clientes ficam baixáveis por qualquer um**, indexadas em buscador e
  arquivadas. Um fork feito hoje sobrevive mesmo se o repositório for apagado amanhã.
- As clientes autorizaram o uso **no funil**. Repositório de código aberto é outro canal de
  distribuição, e a autorização delas não foi pedida pensando nisso.
- A copy inteira do funil fica disponível antes de a campanha rodar.

**Se um dia quiser reverter:** tornar o repositório privado NÃO apaga forks nem caches já existentes.
O caminho seria criar um repositório novo, privado, e apagar o público — e ainda assim o que já foi
clonado continua por aí.

**O caminho do meio, se mudar de ideia:** manter o repositório público e mover só
`public/depoimentos/` para o `.gitignore`. O código fica aberto, as fotos das clientes não.
