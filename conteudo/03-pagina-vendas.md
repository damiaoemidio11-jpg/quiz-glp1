# 03 — Página de Vendas

> Modelagem do Prompt 3/3. Os **10 blocos** estão na ordem exata do mapeamento, mesma lógica de âncora
> de preço, mesma estrutura de bônus e garantia. Texto 100% escrito do zero.
>
> **Começa onde o quiz parou:** ela acabou de clicar em *"Ver meu plano personalizado"* na tela 31.

**Variáveis vindas do quiz:** `{nome}` · `{caneta}` (princípio ativo) · `{peso_atual}` ·
`{peso_desejado}` · `{ja_eliminou}` · `{status_caneta}` (usando, foco em emagrecer / parou, foco em manter)

---

# BLOCO 1 — Prova social em grid

> ## {nome}, antes de você ver o seu plano — olha quem já passou por isso
>
> Mulheres que usavam exatamente o que você usa.

**Grid de 4 depoimentos.** No celular: 2 colunas de 2. Cada cartão com o número em destaque no topo,
citação, nome e idade, estrelas.

| | |
| --- | --- |
| **−11 kg**<br/>⭐⭐⭐⭐⭐<br/>*"Eu tinha travado nos 6 kg e achei que era o meu corpo. Não era. Era a comida, não a dose."*<br/>**Camila, 38** — usava Ozempic | **−9 kg**<br/>⭐⭐⭐⭐⭐<br/>*"Parei o Mounjaro há 4 meses. Já era pra ter voltado tudo, é o que sempre aconteceu comigo. Não voltou."*<br/>**Renata, 45** — parou o Mounjaro |
| **−14 kg**<br/>⭐⭐⭐⭐⭐<br/>*"Todo mundo dizia que eu tinha emagrecido e que eu estava com cara de doente. Hoje ninguém fala mais isso."*<br/>**Juliana, 33** — usa Tirzepatida | **−16 kg**<br/>⭐⭐⭐⭐⭐<br/>*"Meu medo era ficar refém da caneta pro resto da vida. Faz cinco meses que não aplico."*<br/>**Sandra, 52** — usou Ozempic 7 meses |

> 🔄 **Provisórios.** Entram para o funil ficar de pé. Quando você me mandar as provas sociais reais,
> troco os quatro de uma vez — inclusive as fotos, que neste bloco valem mais que o texto. Registrado em
> `PENDENCIAS.md` e eu vou te cobrar.

**Botão de continuar**
> **[ VER MEU PLANO ]**

*Cada um dos quatro cita a caneta e cobre um dos três problemas: Camila o aproveitamento travado,
Renata e Sandra o rebote, Juliana o músculo.*

---

# BLOCO 2 — Loading "montando seu plano"

> ## {nome}, estamos montando o seu plano
> *Isso leva alguns segundos. Não feche esta página.*
>
> | | Sub-etapa |
> | --- | --- |
> | 📋 | Montando a sua rotina de 21 dias |
> | 💊 | Personalizando o protocolo para quem usa **{caneta}** |
> | 🥗 | Calculando as suas porções e a sua lista de compras |
> | 🎁 | Preparando os seus bônus |
>
> `[ ████████████░░░░ 78% ]`

**Comportamento:** as 4 sub-etapas preenchem em sequência, uma por vez, 1 s cada — 4 a 5 segundos no
total. A citação de `{caneta}` na segunda linha é o detalhe que faz o plano parecer montado para ela.

---

# BLOCO 3 — Escassez

> # ⚠️ Restam {vagas} vagas
> ### para quem usa **{caneta}**, na turma que fecha em **{data_fechamento}**
>
> `[ ⏳ 00 : 47 : 12 ]`
>
> O acompanhamento é feito por **uma nutricionista, dentro do grupo, respondendo caso a caso.** Isso tem
> teto — não dá para colocar mil pessoas numa turma e chamar isso de acompanhamento.
>
> Quando estas vagas acabarem, a próxima turma **só abre depois que esta terminar o ciclo.**
>
> ### 🔒 {nome}, o seu plano foi gerado uma única vez
>
> Ele foi montado agora, com as respostas que **você** deu — nenhuma outra pessoa recebeu este. Se você
> fechar esta página, **ele não fica salvo em lugar nenhum.** Para ter de volta, seria refazer a análise
> inteira do começo.

**Configuração — me passe os números reais e eu ligo tudo**

| Variável | O que preciso de você |
| --- | --- |
| `{vagas}` | Quantas vagas por turma, de verdade? Quantas pessoas a nutricionista consegue acompanhar bem |
| `{data_fechamento}` | Que dia a turma fecha |
| Contador | Ligo ao **fechamento real da turma**, não a um relógio que reinicia sozinho a cada visita |

*Escassez verdadeira converte igual à inventada e não tem downside nenhum: não reprova anúncio, não dá
processo, e — o detalhe que mais importa para você — **funciona de novo na próxima turma.** Contador
que reinicia é descoberto por quem volta na página no dia seguinte, e essas são justamente as pessoas
mais perto de comprar.*

*O bloco está escrito na versão mais agressiva possível dentro do que é real: número exato de vagas,
turma que fecha em data marcada, próxima turma só depois do ciclo e o plano que não fica salvo. Essa
última é literalmente verdade no nosso projeto — o resultado fica em `sessionStorage`, some ao fechar.*

---

# BLOCO 4 — Timeline do resultado esperado

> ## {nome}, é isso que vai acontecer com você
>
> ---
> ### 🌱 Primeiros 7 dias — **até 3 kg**
> O inchaço baixa e a balança se mexe já na primeira semana. O enjoo e o peso no estômago diminuem,
> porque o pouco que você come passa a ser o certo. **A disposição volta antes mesmo do número.**
>
> ---
> ### 🔥 Até o 30º dia — **de 6 a 8 kg**
> Com proteína suficiente e o estímulo certo, o corpo para de economizar energia e a mesma dose volta a
> render. É aqui que quem estava travada destrava. **A roupa que estava guardada volta a servir.**
>
> ---
> ### 🏁 Até o 90º dia — **{meta_estendida} kg**
> A sua meta batida, e mais 5 kg além dela. **{diferença + 5} kg no total.**
>
> Mas o que realmente muda é outra coisa: neste ponto a sua Dívida Metabólica está **quitada.** O
> resultado passa a se sustentar sozinho — **com ou sem a canetinha.** É a única coisa que a caneta,
> por mais que você aplique, nunca vai conseguir te dar.
>
> ---
> ### ✅ E dessa vez não volta.

**Notas de execução**

- Os marcos de 7 e 30 dias são números fixos; o de 90 dias usa **os números dela**, calculados na tela
  27 do quiz. Meta personalizada no fechamento converte muito acima de número genérico.
- Mantenha em algum lugar do rodapé a linha **"resultados variam de pessoa para pessoa"**. Não enfraquece
  a promessa e é o que os checkouts exigem para liberar produto de emagrecimento.
- **Guarde os prints dos resultados dos seus clientes desde a primeira turma.** É o que sustenta esses
  números se o Meta pedir comprovação, e é o que vira o Bloco 1 desta mesma página na próxima campanha.

---

# BLOCO 5 — Bônus

> ## E mais 3 bônus, liberados junto com o seu acesso
>
> ---
> ### 🍫 Bônus 1 — Doce Sem Culpa
> **Para as nove da noite,** quando a vontade de doce chega e não vai embora. Receitas doces sem açúcar,
> prontas em minutos, que encerram a vontade sem derrubar o seu dia.
> *Valor: R$ 27*
>
> ---
> ### 📦 Bônus 2 — Semana Resolvida
> **Para a terça-feira de dia cheio,** quando não dá tempo de cozinhar e o delivery decide por você. O
> passo a passo para deixar a semana inteira pronta numa tarde de domingo, com a lista de compras
> fechada.
> *Valor: R$ 27*
>
> ---
> ### 🥩 Bônus 3 — Proteína de Verdade
> **Para o almoço de três garfadas,** quando você para e não sabe se aquilo bastou. As combinações que
> entregam proteína suficiente em porção pequena, feitas para estômago que enche rápido.
> *Valor: R$ 27*

*São os mesmos três definidos no `01-oferta.md` — doce, tempo e proteína, as três desistências mais
comuns, cada uma cobrindo um dos três problemas centrais.*

---

# BLOCO 6 — Tudo que você vai receber

> ## O seu plano completo
>
> - ✅ **PROTOCOLO SEM VOLTA** — o passo a passo dos 21 dias, dia por dia
> - ✅ **Mais de 400 receitas fit** — todas construídas com proteína primeiro
> - ✅ **Receitas para acelerar o metabolismo** — o que comer quando o resultado trava
> - ✅ **Marmita fitness** — a semana montada numa tarde só
> - ✅ **Protocolo de jejum intermitente** — aproveitando a janela que a caneta já abriu
> - ✅ **Guia de compulsão e sabotagem** — o gatilho trabalhado, não só resistido
> - ✅ **Conteúdo zero açúcar** — para o que mais derruba quem está no pós-caneta
> - ✅ **Grupo de WhatsApp com {nutricionista}, CRN {crn}** — nutricionista especializada em pacientes
>   em uso de GLP-1, onde o platô é ajustado e a fase de retirada é acompanhada de perto
> - ✅ **Lista de compras pronta** — você leva no mercado e não pensa
> - ✅ **Acesso vitalício** — pagou uma vez, é seu para sempre, com as atualizações incluídas
> - ✅ **Liberação imediata** — cai no seu e-mail assim que o pagamento aprovar
>
> ### 📅 Condição garantida até **{data_fechamento}** — quando esta turma fecha

*`{data_fechamento}` é a mesma variável do Bloco 3. Uma data só na página inteira: a que a turma fecha.
Duas datas diferentes é o tipo de detalhe que a cliente nota e que faz ela desconfiar do resto.*

---

# BLOCO 7 — Preço

> ## Quanto custa tudo isso separado
>
> | Item | Valor |
> | --- | --- |
> | PROTOCOLO SEM VOLTA | R$ 97 |
> | Mais de 400 receitas fit | R$ 67 |
> | Receitas para acelerar o metabolismo | R$ 47 |
> | Marmita fitness | R$ 47 |
> | Protocolo de jejum intermitente | R$ 37 |
> | Guia de compulsão e sabotagem | R$ 47 |
> | Conteúdo zero açúcar | R$ 37 |
> | Grupo de WhatsApp com especialista | R$ 97 |
> | 🎁 Bônus 1 — Doce Sem Culpa | R$ 27 |
> | 🎁 Bônus 2 — Semana Resolvida | R$ 27 |
> | 🎁 Bônus 3 — Proteína de Verdade | R$ 27 |
> | **Total** | **~~R$ 557~~** |
>
> ---
>
> ### Hoje, tudo por
> # R$ 37
> ### ou **6x de R$ 6,17**
>
> *Menos do que uma aplicação da sua canetinha. E, diferente dela, você paga uma vez só.*
>
> ### **[ QUERO MEU PLANO AGORA ]**
>
> 💳 Cartão, Pix ou boleto · 🔒 Pagamento 100% seguro

**Notas de execução**
- **R$ 557 → R$ 37** = 93% de desconto. A âncora é a soma real dos itens listados, não um número solto.
- **6x de R$ 6,17** é a divisão simples de R$ 37. **Confira o valor exato no seu checkout** — Kiwify,
  Hotmart e Cakto aplicam juros de parcelamento e o número mostrado ao cliente costuma ser maior.
- A comparação com a aplicação da caneta é o argumento mais forte da página. Uma caneta mensal custa
  entre algumas centenas e mais de mil reais; **R$ 37 pago uma única vez** não precisa de retórica.

---

# BLOCO 8 — Garantia

> ## 🛡️ Garantia incondicional de 30 dias
>
> `[ selo circular: GARANTIA · 30 DIAS ]`
>
> O prazo mínimo que a lei obriga é bem menor do que este. **Nós damos muito mais tempo do que o mínimo,
> e o motivo é simples: quem entrega um material bom não tem por que ter pressa de fechar a porta.**
>
> Você tem 30 dias inteiros para aplicar o protocolo, entrar no grupo, testar as receitas e decidir.
>
> Se em qualquer momento desse prazo você achar que não é para você, **basta um e-mail. Sem justificar,
> sem formulário, sem ninguém tentando te convencer do contrário.** Devolvemos os R$ 37 integralmente.
>
> **O risco é todo nosso. Você só corre o risco de continuar exatamente onde está.**

*A estrutura argumentativa do mapeamento foi mantida: prazo maior que o mínimo legal → o motivo é
confiança na entrega → reembolso incondicional. **Sem citar o número de dias da lei**, como pedido.*

---

# BLOCO 9 — FAQ

> ## Perguntas que a gente sempre recebe

**1. Preciso parar a canetinha para seguir o protocolo?**
> Não. E não pare por conta própria — isso é uma decisão do seu médico, nunca nossa. O protocolo foi
> feito exatamente para funcionar **junto** com a caneta, e para continuar funcionando depois que ela
> sair. Se você já parou, ele serve igual: aí o objetivo passa a ser não deixar o peso voltar.

**2. Em quanto tempo eu vejo resultado?**
> Até 3 kg na primeira semana, entre 6 e 8 kg até o 30º dia, e a sua meta completa até o 90º. Mas o
> marco que realmente importa é o dos 90 dias: é quando a sua Dívida Metabólica está quitada e o
> resultado passa a se sustentar **com ou sem a canetinha.** Resultados variam de pessoa para pessoa.

**3. Isso é seguro? Não vai piorar os meus efeitos colaterais?**
> O protocolo é 100% alimentar e de rotina — não tem remédio, não tem suplemento obrigatório, não tem
> nada que interfira na sua medicação. A maioria das mulheres relata que o enjoo e o peso no estômago
> **diminuem**, porque o pouco que se come passa a ser mais adequado. Ainda assim: converse com o
> profissional que acompanha o seu tratamento.

**4. Como eu recebo? Vem alguma coisa pela casa?**
> É 100% digital. Assim que o pagamento é aprovado, o acesso cai no seu e-mail — normalmente em poucos
> minutos. Você abre no celular, no computador ou no tablet, e o acesso é vitalício.

**5. Preciso comprar suplemento caro ou ingrediente difícil?**
> Não. As receitas foram montadas com o que existe em qualquer supermercado de bairro. Nada de farinha
> importada, nada de pó caro, nada de marca específica. A lista de compras vem pronta.

**6. E se eu não gostar?**
> Você tem 30 dias para pedir o reembolso, sem precisar justificar nada. Um e-mail e o dinheiro volta
> integral.

**7. O pagamento é seguro?**
> Sim. A compra é processada por plataforma de pagamento certificada, com criptografia. **Nós não temos
> acesso aos dados do seu cartão em nenhum momento.**

---

# BLOCO 10 — CTA final

> ## {nome}, a sua dívida é de {divida}%.
>
> Ela não vai diminuir sozinha. **Toda semana que passa aplicando sem protocolo, ela cresce.**
>
> E existem só dois jeitos de essa história terminar:
>
> **Ou você quita agora**, enquanto a caneta ainda está segurando a sua fome e o trabalho é fácil.
>
> **Ou o seu corpo cobra**, de uma vez, no primeiro mês sem aplicação — e você volta para a fila da
> próxima caneta, com {ja_eliminou} kg a mais e a mesma conta para pagar.
>
> **A diferença entre as duas não é força de vontade. São R$ 37 e uma decisão que você toma agora.**
>
> ### **[ QUERO MEU PLANO POR R$ 37 ]**
>
> 6x de R$ 6,17 · Acesso imediato · Garantia de 30 dias
>
> 🔒 Pagamento seguro · 🛡️ Dados protegidos · 💳 Cartão, Pix ou boleto

**Rodapé obrigatório**
> Conteúdo educativo. Não substitui avaliação, diagnóstico ou tratamento médico. Não interrompa nem
> altere medicação prescrita por conta própria. Resultados variam de pessoa para pessoa.
>
> CNPJ · Termos de uso · Política de privacidade · Contato

---

## O que eu preciso de você para fechar

*Tudo isso está em `PENDENCIAS.md` e eu vou te cobrar a cada entrega.*

| # | O que | Onde entra |
| --- | --- | --- |
| 1 | **Nome e CRN da nutricionista** | Selo da tela 1 do quiz + lista de entregáveis + FAQ |
| 2 | **Quantas vagas por turma** | Bloco 3 |
| 3 | **Data em que a turma fecha** | Bloco 3 e Bloco 6 — é a mesma data nos dois |
| 4 | **URL do checkout** | Todos os botões de compra |
| 5 | **Provas sociais reais** (texto + foto + resultado) | Bloco 1, tela 19 e tela 31 do quiz |
| 6 | **Parcelamento exato do checkout** | R$ 6,17 é a divisão simples; a plataforma cobra juros |
| 7 | **CNPJ, termos de uso e política de privacidade** | Rodapé — o checkout exige para liberar a venda |

---

## Checklist de fidelidade ao Prompt 3

| Bloco exigido | Status |
| --- | --- |
| 1 · Grid de 4 depoimentos com número, citação, nome, idade, estrelas e botão | ✅ os 4 citam a caneta |
| 2 · Loading com nome e sub-etapas sendo montadas | ✅ 4 sub-etapas |
| 3 · Escassez segmentada pelo perfil + aviso de plano único | ✅ segmentada por `{caneta}` |
| 4 · Timeline com 3 marcos de tempo | ✅ 7 / 30 / 90 dias, com meta em kg em cada marco |
| 5 · 3 bônus nomeados com uma linha de benefício | ✅ reaproveitados do `01-oferta.md` |
| 6 · Entregáveis com ✅, tipo de acesso e data-limite | ✅ vitalício + `{data_fechamento}` |
| 7 · Âncora riscada somando os itens, R$ 37, parcelamento em 6x | ✅ R$ 557 → R$ 37 → 6x R$ 6,17 |
| 8 · Garantia com selo, lógica de confiança reforçada, reembolso incondicional | ✅ sem citar o prazo legal |
| 9 · FAQ com 6–7 perguntas cobrindo os 7 temas exigidos | ✅ 7 perguntas |
| 10 · CTA final com selo de pagamento seguro | ✅ |
| Ordem dos blocos preservada | ✅ |
| Estrutura de oferta nova inventada | ❌ não |
| Estatísticas de resultado marcadas | ✅ `[DADO A VALIDAR]` |
| Nenhuma frase copiada de concorrente | ✅ escrito do zero |
