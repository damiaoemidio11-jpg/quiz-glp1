/**
 * A página de vendas — os 10 blocos de conteudo/03-pagina-vendas.md.
 *
 * Começa onde o quiz parou: ela acabou de clicar em "Ver meu plano
 * personalizado" na tela 25.
 *
 * ⚠️ ADAPTAÇÃO em relação ao markdown: o roteiro foi escrito para o primeiro
 * funil e usa `{caneta}` (princípio ativo) e `{ja_eliminou}`. **Este quiz não
 * pergunta nenhum dos dois** — a estrutura de 25 telas não tem a tela "qual
 * princípio ativo". Onde o texto pedia o nome do remédio, entra "a sua
 * canetinha"; onde pedia quanto ela já eliminou, o argumento foi reescrito com
 * os números que este funil de fato coleta.
 */

/* ---- BLOCO 1 · Prova social ------------------------------------------- */
export const BLOCO_PROVA = {
  titulo: "**{nome}**, antes de ver o seu plano — olha quem já passou por isso",
  subtitulo: "Mulheres que usavam exatamente o que você usa.",
  botao: "VER MEU PLANO",
} as const;

/* ---- BLOCO 2 · Loading ------------------------------------------------ */
export const BLOCO_LOADING = {
  titulo: "**{nome}**, estamos montando o seu plano",
  aviso: "Isso leva alguns segundos. Não feche esta página.",
  etapas: [
    { emoji: "📋", rotulo: "Montando a sua rotina de 21 dias" },
    { emoji: "💊", rotulo: "Personalizando o protocolo para quem usa canetinha" },
    { emoji: "🥗", rotulo: "Calculando as suas porções e a lista de compras" },
    { emoji: "🎁", rotulo: "Preparando os seus bônus" },
  ],
} as const;

/* ---- BLOCO 3 · Escassez ------------------------------------------------ */
/**
 * Reescrito curto em 08/08/2026. A versão anterior tinha dois parágrafos
 * longos, e parágrafo longo em página de vendas é onde o dedo começa a rolar
 * rápido — ela chega no preço sem ter lido a urgência.
 *
 * Agora são frases de uma linha, em blocos separados. Cada uma se lê de
 * relance, e a essência não mudou: o tempo acaba, as vagas acabam, o grupo tem
 * teto, e o plano some se ela fechar.
 */
export const BLOCO_ESCASSEZ = {
  titulo: "Ainda temos **{vagas} vagas**",
  /**
   * O "se você for rápida" faz mais trabalho do que parece: transforma a
   * escassez em CONVITE, e não em ameaça. "Sobraram 2" é um fato triste; "ainda
   * temos 2, se você for rápida" é alguém segurando a porta para ela.
   */
  complementoTitulo: "se você for rápida",
  /** Frase ao lado do contador enquanto ele está correndo. */
  avisoContador: "e ele não pausa nem se você fechar a aba",
  /**
   * A mensagem depois do zero. **Não diz que a turma fechou**, e isso é de
   * propósito: o botão de compra continua funcionando, e afirmar o contrário
   * seria uma frase que a própria página desmente no clique seguinte.
   */
  avisoZerado: "o seu tempo reservado acabou",
  /**
   * Dois avisos de uma linha. O tom é de conversa, não de aviso de condomínio:
   * a frase precisa ser lida inteira num piscar, e uma frase divertida se lê
   * mais rápido que uma frase séria com o mesmo tamanho.
   */
  avisos: [
    {
      emoji: "🚪",
      texto:
        "Zerou o relógio ou acabaram as vagas? **A porta fecha.** E só reabre quando esta turma terminar.",
    },
    {
      emoji: "💬",
      texto:
        "No grupo a nutricionista responde ao vivo. Só que **grupo com mil pessoas não é acompanhamento, é plateia** — por isso são poucas.",
    },
  ],
  tituloPlano: "🔒 {nome}, esse plano aqui é só seu",
  textoPlano: "Foi montado agora, com as suas respostas. Fechou a aba, some — e leva junto:",
  perdas: [
    "O plano com o **seu** peso e a **sua** meta",
    "A sua vaga nesta turma",
    "A janela boa — cada semana parada, a dívida cresce",
  ],
  decisao: "**{nome}**, a escolha é sua. Só que dessa vez ela tem hora.",
} as const;

/* ---- Destaque da promessa ---------------------------------------------- */
/**
 * Faixa de destaque, entre a escassez e a timeline.
 *
 * ⚠️ Os números vêm de `PROMESSA_DESTAQUE`, no config, e **conflitam com a
 * timeline logo abaixo** — ver o aviso lá.
 */
export const DESTAQUE_PROMESSA = {
  prazo: "Em {dias} dias",
  resultado: "Perda de até {kg}kg",
} as const;

/* ---- BLOCO 4 · Timeline ------------------------------------------------ */
/**
 * Realinhada em 08/08/2026 ao arco de 21 dias, que é a duração do protocolo.
 *
 * Antes eram 7 / 30 / 90 dias, e isso brigava com o destaque logo acima — que
 * promete 12 kg em 21. Os três marcos agora **derivam de
 * `PROMESSA_DESTAQUE`**: a faixa anuncia o destino, e a timeline mostra o
 * caminho até ele em três paradas.
 *
 * ⚠️ Os números aqui têm que fechar com o config. Se o destaque mudar, estes
 * mudam junto — cada marco tem um argumento próprio, então é texto à mão.
 */
export const BLOCO_TIMELINE = {
  titulo: "**{nome}**, é isso que vai acontecer com você",
  marcos: [
    {
      emoji: "🌱",
      prazo: "Primeiros 7 dias",
      resultado: "até 4 kg",
      texto:
        "O inchaço baixa e a balança se mexe já na primeira semana. O enjoo e o peso no estômago diminuem, porque o pouco que você come passa a ser o certo. **A disposição volta antes mesmo do número.**",
    },
    {
      emoji: "🔥",
      prazo: "Até o 14º dia",
      resultado: "até 8 kg",
      texto:
        "Com proteína suficiente e o estímulo certo, o corpo para de economizar e **a mesma dose volta a render.** É aqui que quem estava travada destrava — e a roupa que estava guardada volta a servir.",
    },
    {
      emoji: "🏁",
      prazo: "Até o 21º dia",
      resultado: "até {kg} kg",
      texto:
        "Mas o que muda de verdade é outra coisa: neste ponto a sua Dívida Metabólica está **quitada.** O resultado passa a se sustentar sozinho — **com ou sem a canetinha.** É a única coisa que a caneta, por mais que você aplique, nunca vai conseguir te dar.",
    },
  ],
  fechamento: "E dessa vez não volta.",
} as const;

/* ---- BLOCO 5 · Bônus --------------------------------------------------- */
export const BLOCO_BONUS = {
  titulo: "E mais 3 bônus, liberados junto com o seu acesso",
  // As três desistências mais comuns: o doce da noite, a terça sem tempo, e a
  // refeição pequena que não se sabe se bastou.
  itens: [
    {
      emoji: "🍫",
      nome: "Doce Sem Culpa",
      chamada: "Para as nove da noite,",
      texto:
        "quando a vontade de doce chega e não vai embora. Receitas doces sem açúcar, prontas em minutos, que encerram a vontade sem derrubar o seu dia.",
      valor: "R$ 27",
    },
    {
      emoji: "📦",
      nome: "Semana Resolvida",
      chamada: "Para a terça-feira de dia cheio,",
      texto:
        "quando não dá tempo de cozinhar e o delivery decide por você. O passo a passo para deixar a semana pronta numa tarde de domingo, com a lista de compras fechada.",
      valor: "R$ 27",
    },
    {
      emoji: "🥩",
      nome: "Rendimento Máximo",
      // O único dos três que fala de DINHEIRO, e por isso é o que mais pesa
      // logo antes do preço: ela chega no bloco 7 já pensando em quanto está
      // desperdiçando por mês, e não em quanto vai gastar.
      chamada:
        "Cada mês de canetinha sem o ajuste certo é dinheiro sendo queimado pela metade.",
      texto:
        "Você está pagando o preço cheio por um resultado pela metade. O checklist com os ajustes que fazem cada real que você investe valer o dobro.",
      valor: "R$ 27",
    },
  ],
} as const;

/* ---- BLOCO 6 · Tudo que você recebe ------------------------------------ */
export const BLOCO_ENTREGA = {
  titulo: "O seu plano completo",
  itens: [
    "**PROTOCOLO SEM VOLTA** — o passo a passo dos 21 dias, dia por dia",
    "**Mais de 400 receitas fit** — todas construídas com proteína primeiro",
    "**Receitas para acelerar o metabolismo** — o que comer quando o resultado trava",
    "**Marmita fitness** — a semana montada numa tarde só",
    "**Protocolo de jejum intermitente** — aproveitando a janela que a caneta já abriu",
    "**Guia de compulsão e sabotagem** — o gatilho trabalhado, não só resistido",
    "**Conteúdo zero açúcar** — para o que mais derruba quem está no pós-caneta",
    "**Grupo de WhatsApp com a nutricionista** — onde o platô é ajustado e a retirada é acompanhada de perto",
    "**Lista de compras pronta** — você leva no mercado e não pensa",
    "**Acesso vitalício** — pagou uma vez, é seu para sempre, com as atualizações",
    "**Liberação imediata** — cai no seu e-mail assim que o pagamento aprovar",
  ],
  /**
   * Sem data, de propósito. Ela saiu em 08/08/2026, quando o bloco 3 virou
   * cronômetro: uma data fixa aqui embaixo desmentiria o relógio lá em cima —
   * se a condição vale até o fim do mês, o contador de 15 minutos não vale
   * nada. Agora a página conta **uma história só**: acaba quando as vagas
   * acabarem.
   */
  rodape: "🔥 Condição garantida **enquanto durarem as vagas**",
} as const;

/* ---- BLOCO 7 · Preço --------------------------------------------------- */
export const BLOCO_PRECO = {
  titulo: "Quanto custa tudo isso separado",
  // A âncora é a soma REAL dos itens listados, não um número solto. Se a conta
  // não fechar, a leitora que somar descobre — e perde a página inteira junto.
  itens: [
    { nome: "PROTOCOLO SEM VOLTA", valor: 97 },
    { nome: "Mais de 400 receitas fit", valor: 67 },
    { nome: "Receitas para acelerar o metabolismo", valor: 47 },
    { nome: "Marmita fitness", valor: 47 },
    { nome: "Protocolo de jejum intermitente", valor: 37 },
    { nome: "Guia de compulsão e sabotagem", valor: 47 },
    { nome: "Conteúdo zero açúcar", valor: 37 },
    { nome: "Grupo de WhatsApp com especialista", valor: 97 },
    { nome: "🎁 Bônus 1 — Doce Sem Culpa", valor: 27 },
    { nome: "🎁 Bônus 2 — Semana Resolvida", valor: 27 },
    { nome: "🎁 Bônus 3 — Rendimento Máximo", valor: 27 },
  ],
  rotuloTotal: "Total",
  hoje: "Hoje, tudo por",
  comparacao:
    "Menos do que uma aplicação da sua canetinha. E, diferente dela, **você paga uma vez só.**",
  botao: "QUERO MEU PLANO AGORA",
  pagamento: "💳 Cartão, Pix ou boleto · 🔒 Pagamento 100% seguro",
} as const;

/* ---- BLOCO 8 · Garantia ------------------------------------------------ */
export const BLOCO_GARANTIA = {
  titulo: "Garantia incondicional de 30 dias",
  selo: { linha1: "GARANTIA", linha2: "30", linha3: "DIAS" },
  paragrafos: [
    "O prazo mínimo que a lei obriga é bem menor do que este. **Nós damos muito mais tempo do que o mínimo, e o motivo é simples: quem entrega um material bom não tem por que ter pressa de fechar a porta.**",
    "Você tem 30 dias inteiros para aplicar o protocolo, entrar no grupo, testar as receitas e decidir.",
    "Se em qualquer momento desse prazo você achar que não é para você, **basta um e-mail. Sem justificar, sem formulário, sem ninguém tentando te convencer do contrário.**",
  ],
  fechamento:
    "O risco é todo nosso. Você só corre o risco de continuar exatamente onde está.",
} as const;

/* ---- BLOCO 9 · FAQ ----------------------------------------------------- */
export const BLOCO_FAQ = {
  titulo: "Perguntas que a gente sempre recebe",
  itens: [
    {
      pergunta: "Preciso parar a canetinha para seguir o protocolo?",
      resposta:
        "Não. E não pare por conta própria — isso é decisão do seu médico, nunca nossa. O protocolo foi feito para funcionar **junto** com a caneta, e para continuar funcionando depois que ela sair. Se você já parou, ele serve igual: aí o objetivo passa a ser não deixar o peso voltar.",
    },
    {
      pergunta: "Em quanto tempo eu vejo resultado?",
      // Os mesmos três marcos da timeline, na mesma ordem e com os mesmos
      // números. Se divergirem, é aqui que a leitora atenta percebe.
      resposta:
        "Até 4 kg na primeira semana, até 8 kg no 14º dia, e até 12 kg até o fim dos 21. Mas o marco que importa é o último: é quando a sua Dívida Metabólica está quitada e o resultado se sustenta **com ou sem a canetinha.** Resultados variam de pessoa para pessoa.",
    },
    {
      pergunta: "Isso é seguro? Não vai piorar os meus efeitos colaterais?",
      resposta:
        "O protocolo é 100% alimentar e de rotina — não tem remédio, não tem suplemento obrigatório, nada que interfira na sua medicação. A maioria relata que o enjoo e o peso no estômago **diminuem**, porque o pouco que se come passa a ser mais adequado. Ainda assim: converse com o profissional que acompanha o seu tratamento.",
    },
    {
      pergunta: "Como eu recebo? Vem alguma coisa pela casa?",
      resposta:
        "É 100% digital. Assim que o pagamento é aprovado, o acesso cai no seu e-mail — normalmente em poucos minutos. Abre no celular, no computador ou no tablet, e o acesso é vitalício.",
    },
    {
      pergunta: "Preciso comprar suplemento caro ou ingrediente difícil?",
      resposta:
        "Não. As receitas foram montadas com o que existe em qualquer supermercado de bairro. Nada de farinha importada, nada de pó caro, nada de marca específica. A lista de compras vem pronta.",
    },
    {
      pergunta: "E se eu não gostar?",
      resposta:
        "Você tem 30 dias para pedir o reembolso, sem precisar justificar nada. Um e-mail e o dinheiro volta integral.",
    },
    {
      pergunta: "O pagamento é seguro?",
      resposta:
        "Sim. A compra é processada por plataforma de pagamento certificada, com criptografia. **Nós não temos acesso aos dados do seu cartão em nenhum momento.**",
    },
  ],
} as const;

/* ---- BLOCO 10 · CTA final ---------------------------------------------- */
export const BLOCO_FINAL = {
  titulo: "**{nome}**, a sua dívida é de **{divida}%**.",
  paragrafos: [
    "Ela não vai diminuir sozinha. **Toda semana que passa aplicando sem protocolo, ela cresce.**",
    "E existem só dois jeitos de essa história terminar:",
  ],
  caminhos: [
    {
      emoji: "✅",
      texto:
        "**Ou você quita agora**, enquanto a caneta ainda está segurando a sua fome e o trabalho é fácil.",
    },
    {
      emoji: "❌",
      texto:
        "**Ou o seu corpo cobra**, de uma vez, no primeiro mês sem aplicação — e você volta para a fila da próxima caneta, com os mesmos {total} kg para perder de novo.",
    },
  ],
  fechamento:
    "A diferença entre as duas não é força de vontade. **São R$ {preco} e uma decisão que você toma agora.**",
  botao: "QUERO MEU PLANO POR R$ {preco}",
  apoio: "{parcelas}x de R$ {parcela} · Acesso imediato · Garantia de 30 dias",
  seguranca: "🔒 Pagamento seguro · 🛡️ Dados protegidos · 💳 Cartão, Pix ou boleto",
} as const;
