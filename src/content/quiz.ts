/**
 * As 30 telas do quiz (telas 2 a 31 — a tela 1 é a abertura, em src/app/page.tsx).
 *
 * Fonte da verdade: conteudo/02-quiz.md. Se este arquivo divergir do markdown,
 * o markdown está certo — é ele que foi revisado e aprovado. Ao mudar copy,
 * atualizar os dois.
 *
 * REGRA: nenhum texto de tela vive dentro de componente. Tudo mora aqui.
 */

export type Opcao = {
  emoji: string;
  rotulo: string;
  /** Quantos pontos de Dívida Metabólica esta resposta soma. Ver lib/calculos.ts */
  divida?: number;
  /**
   * Caminho da foto em /public, só nas telas com `layout: "imagem"`.
   *
   * Enquanto for null, o cartão mostra o emoji sobre fundo neutro, ocupando
   * exatamente o mesmo espaço — assim a tela não muda de altura quando a foto
   * entrar. Para publicar a foto, basta trocar o null pelo caminho.
   */
  imagem?: string | null;
};

type Base = { id: string };

export type Tela =
  | (Base & {
      tipo: "escolha-unica";
      pergunta: string;
      opcoes: Opcao[];
      /** Fato educativo mostrado abaixo das opções. Alterna com telas "secas". */
      fato?: string;
      /** Emoji grande logo abaixo do título. Só onde ele acrescenta alguma coisa. */
      emojiTitulo?: string;
      /**
       * Bloco em destaque ACIMA da pergunta. Para o dado que a pergunta comenta:
       * ela lê a estatística primeiro e só então é chamada a se posicionar.
       */
      chamada?: { emoji: string; titulo: string; texto: string };
      /**
       * "imagem" mostra as opções como cartões com foto, em duas colunas.
       * "emoji-direita" empilha, com círculo de seleção à esquerda e o emoji
       * grande na ponta direita — para poucas opções com frase longa.
       * "emoji-circulo" põe o emoji na frente do círculo — para sim ou não,
       * em que o emoji já responde sozinho.
       * Ausente ou "lista" mantém os botões empilhados do resto do quiz.
       */
      layout?: "lista" | "imagem" | "emoji-direita" | "emoji-circulo";
    })
  | (Base & {
      tipo: "multi-escolha";
      pergunta: string;
      opcoes: Opcao[];
      fato?: string;
      /** Emoji grande logo abaixo do título. Só onde ele acrescenta alguma coisa. */
      emojiTitulo?: string;
    })
  | (Base & {
      tipo: "prova-depoimentos";
      titulo: string;
      /** A linha que liga os três depoimentos entre si, acima dos cartões. */
      subtitulo: string;
      /** Caixa de transição, logo acima do botão. */
      nota: string;
      botao: string;
    })
  | (Base & { tipo: "nome" })
  | (Base & { tipo: "quebra-crenca" })
  | (Base & { tipo: "depoimento"; titulo: string; subtitulo: string; botao: string })
  | (Base & {
      tipo: "slider";
      pergunta: string;
      min: number;
      max: number;
      passo: number;
      padrao: number;
      unidade: string;
      /** Casas decimais na exibição. Altura usa 2, peso usa 0. */
      casas?: number;
    })
  | (Base & { tipo: "meta" })
  | (Base & { tipo: "loading" })
  | (Base & { tipo: "resultado" });

/* ========================================================================== */
/* As telas, na ordem                                                         */
/* ========================================================================== */

export const TELAS: Tela[] = [
  /* --- ETAPA 2 · Qualificação inicial ----------------------------------- */
  {
    id: "genero",
    tipo: "escolha-unica",
    // A única tela com foto, e de propósito: é a primeira pergunta, onde a
    // pessoa decide se continua ou fecha. Imagem faz parecer app, não formulário.
    layout: "imagem",
    pergunta: "Para personalizar a sua análise, você é:",
    opcoes: [
      // ⏳ Fotos pendentes — ver PENDENCIAS.md, item 10.
      // Quando chegarem: imagem: "/quiz/genero-mulher.webp" e "/quiz/genero-homem.webp"
      { emoji: "👩", rotulo: "Mulher", imagem: null },
      { emoji: "👨", rotulo: "Homem", imagem: null },
    ],
  },
  {
    id: "corpo",
    tipo: "escolha-unica",
    pergunta: "Qual dessas frases mais parece com você hoje?",
    // Cada linha ganha uma miniatura do tipo de corpo, colada na direita.
    // ⏳ Fotos pendentes — ver PENDENCIAS.md, item 11.
    opcoes: [
      {
        emoji: "🪞",
        rotulo:
          "Falsa magra — o número da balança até é bom, mas o espelho não acompanha",
        imagem: null, // → "/quiz/corpo-falsa-magra.webp"
      },
      {
        emoji: "🙂",
        rotulo: "Estou pouca coisa acima do que eu queria",
        imagem: null, // → "/quiz/corpo-pouco-acima.webp"
      },
      {
        emoji: "😕",
        rotulo: "Estou bastante acima",
        imagem: null, // → "/quiz/corpo-bastante-acima.webp"
      },
      {
        emoji: "😣",
        rotulo: "Estou muito acima, e já faz tempo",
        imagem: null, // → "/quiz/corpo-muito-acima.webp"
      },
    ],
  },
  {
    // Tela 4. Subiu do bloco da canetinha para cá a pedido do dono: perguntar
    // cedo "quanto você quer eliminar" transforma o quiz na busca por um número
    // que ela mesma escolheu — e é esse número que a tela 27 vai desafiar.
    id: "quer_eliminar",
    tipo: "escolha-unica",
    pergunta: "Quantos quilos você **PRETENDE** eliminar?",
    emojiTitulo: "😃",
    opcoes: [
      { emoji: "🍃", rotulo: "0 a 5 kg" },
      { emoji: "🎯", rotulo: "6 a 10 kg" },
      { emoji: "🔥", rotulo: "11 a 15 kg" },
      { emoji: "💪", rotulo: "16 a 20 kg" },
      { emoji: "🚀", rotulo: "21 kg ou mais" },
    ],
  },
  {
    // Tela 5. A resposta mais importante do quiz: define o tom do resultado e
    // da página de vendas inteira. Subiu para cá e ficou com duas alternativas
    // só, a pedido do dono — cada uma já declara o OBJETIVO dela, e é isso que
    // a análise vai usar depois: emagrecer mais, ou não perder o que conquistou.
    id: "status_caneta",
    tipo: "escolha-unica",
    layout: "emoji-direita",
    // Sem {nome} aqui: esta tela agora vem ANTES da captura do nome.
    pergunta: "Atualmente você está fazendo uso da canetinha ou já parou?",
    opcoes: [
      { emoji: "😫", rotulo: "Estou usando, meu foco é emagrecer mais" },
      { emoji: "😔", rotulo: "Já parei, meu foco é manter", divida: 8 },
    ],
  },

  /* --- ETAPA 4 · Captura de nome ---------------------------------------- */
  { id: "nome", tipo: "nome" },

  {
    // Tela 7. Prova social com gente, logo depois de ela dar o nome — o ponto
    // em que ela já investiu alguma coisa e ainda não recebeu nada de volta.
    // Os três depoimentos daqui não se repetem no resto do quiz: ver o mapa em
    // content/depoimentos.ts.
    id: "prova_depoimentos",
    tipo: "prova-depoimentos",
    titulo:
      "Mais de **{pessoas} pessoas** tiraram o máximo de proveito das canetinhas com o nosso protocolo...",
    // A linha que faz o trabalho. Ela não vende o protocolo: separa quem usou a
    // caneta sozinha de quem usou a caneta COM protocolo, e deixa claro qual das
    // duas está na foto. É essa distinção que a leitora quer para ela.
    subtitulo:
      "Todas usaram canetinha, como você. A diferença é que não pararam nela — e por isso o peso não voltou quando a caneta saiu.",
    nota: "Na próxima etapa iremos identificar as melhores estratégias para o seu caso.",
    botao: "Continuar",
  },

  /* --- ETAPA 5 · Segmentação pela canetinha ------------------------------ */
  {
    // Tela 8. É a primeira PERGUNTA depois de ela dar o nome, então é aqui que
    // o {nome} entra — a tela 7 no meio é prova social, não pergunta.
    id: "ja_eliminou",
    tipo: "escolha-unica",
    // Antes era "E quantos você já eliminou...", encostado na pergunta do
    // quanto ela quer. Aquela subiu para a tela 4, então esta perdeu o par e
    // precisou virar frase inteira — senão o "E" abre do nada.
    pergunta: "{nome}, quantos quilos você já eliminou com a canetinha?",
    opcoes: [
      { emoji: "🚫", rotulo: "Ainda nenhum" },
      { emoji: "✅", rotulo: "Até 5 kg" },
      { emoji: "✅", rotulo: "De 5 a 10 kg", divida: 6 },
      { emoji: "✅", rotulo: "Mais de 10 kg", divida: 6 },
    ],
  },
  {
    /**
     * Tela 9. Sim ou não sobre flacidez e perda de massa muscular.
     *
     * As DUAS respostas concedem que o problema existe — "sim, infelizmente" ou
     * "não, mas já ouvi falar que acontece". Não há saída pelo "isso não é
     * comigo", e é esse o trabalho da tela: plantar a ameaça antes da quebra de
     * crença, não coletar dado.
     *
     * Não repete a tela 14: aqui é CRENÇA (você sabe que isso acontece), lá é
     * EVIDÊNCIA (quais desses sinais você já viu em você). Uma prepara a outra.
     */
    id: "flacidez",
    tipo: "escolha-unica",
    layout: "emoji-circulo",
    pergunta: "Percebeu sinais de flacidez ou diminuição da massa muscular?",
    opcoes: [
      { emoji: "👍", rotulo: "Sim, infelizmente", divida: 5 },
      { emoji: "👎", rotulo: "Não, mas já ouvi falar que acontece" },
    ],
    fato:
      "A caneta não escolhe de onde tira o peso. Sem proteína suficiente e sem estímulo de força, boa parte do que a balança mostra sai do músculo — e é o músculo que segura o seu gasto de energia lá em cima.",
  },
  {
    /**
     * Tela 10. A estatística deixou de ser tela de respiro e virou pergunta.
     *
     * Antes ela lia o dado e clicava em "Continuar" — leitura passiva, que o
     * dedo atravessa sem registrar. Agora ela precisa se posicionar, e quem se
     * posiciona continua respondendo.
     *
     * As duas respostas concedem o problema, como na tela 5 e na 9: ou ela não
     * sabia (e acabou de descobrir), ou já desconfiava (e acabou de ter a
     * desconfiança confirmada). Não existe "isso não acontece".
     *
     * Layout diferente do da tela 9, que também tem duas opções e vem logo
     * antes: lá o emoji fica na frente do círculo, aqui vai para a direita.
     */
    id: "sabia_disso",
    tipo: "escolha-unica",
    layout: "emoji-direita",
    chamada: {
      emoji: "📊",
      titulo:
        "8 em cada 10 mulheres que usam canetinha relatam que o resultado desacelerou a partir do terceiro mês.",
      texto: "E quase nenhuma foi avisada de que isso ia acontecer.",
    },
    pergunta: "Você já sabia disso?",
    opcoes: [
      { emoji: "😮", rotulo: "Não fazia ideia" },
      { emoji: "😔", rotulo: "Já desconfiava" },
    ],
  },
  {
    // Tela 11. Ficou seca: duas telas seguidas começando com o nome dela soa
    // como vendedor que decorou o nome e repete em toda frase.
    id: "qual_caneta",
    tipo: "escolha-unica",
    pergunta: "Qual você usa ou usou?",
    opcoes: [
      { emoji: "💊", rotulo: "Semaglutida — Ozempic, Wegovy" },
      { emoji: "💊", rotulo: "Tirzepatida — Mounjaro" },
      { emoji: "💊", rotulo: "Retatrutida" },
      { emoji: "🤷‍♀️", rotulo: "Sinceramente, não sei o nome" },
    ],
  },
  {
    id: "onde_mudou",
    tipo: "multi-escolha",
    pergunta: "Onde você mais sente que o seu corpo mudou?",
    opcoes: [
      { emoji: "🫃", rotulo: "Barriga" },
      { emoji: "🍑", rotulo: "Quadril e culote" },
      { emoji: "🦵", rotulo: "Coxas" },
      { emoji: "💪", rotulo: "Braços — principalmente atrás" },
      { emoji: "🎽", rotulo: "Costas e a marca do sutiã" },
      { emoji: "😔", rotulo: "Rosto e papada" },
      { emoji: "🦶", rotulo: "Pernas inchadas" },
      { emoji: "🙅‍♀️", rotulo: "Nenhum lugar específico, é o corpo todo" },
    ],
  },

  /* --- ETAPA 6 · Quebra de crença ---------------------------------------- */
  { id: "quebra_crenca", tipo: "quebra-crenca" },

  /* --- ETAPA 7 · Dor específica (alterna seca / com fato) ---------------- */
  {
    /**
     * Tela 14. Subiu para abrir a etapa, a pedido do dono, e ficou com duas
     * alternativas: lento ou acelerado.
     *
     * As antigas "Normal" e "Nunca soube dizer" saíram. É uma perda real —
     * quem nunca pensou no assunto agora precisa escolher um lado. Em troca, a
     * tela deixa de ter saída neutra: os dois caminhos levam a uma leitura
     * útil, e "lento" ainda soma na Dívida.
     */
    id: "metabolismo",
    tipo: "escolha-unica",
    layout: "emoji-circulo",
    pergunta: "Como era o seu metabolismo antes da canetinha?",
    opcoes: [
      {
        emoji: "🐢",
        rotulo: "Lento — difícil para perder e fácil para ganhar peso",
        divida: 5,
      },
      {
        emoji: "🔥",
        rotulo: "Acelerado — fácil de perder e difícil para ganhar peso",
      },
    ],
    fato:
      "Quem já vinha de metabolismo lento perde proporcionalmente mais massa magra durante o uso — e é justamente quem mais precisa de proteção.",
  },
  {
    /**
     * Tela 15. Histórico de dieta antes da caneta.
     *
     * Fica colada na do metabolismo porque as duas perguntam a mesma coisa: como
     * era o corpo dela ANTES. Juntas viram um bloco, e o "antes" fica montado na
     * cabeça dela bem na hora em que a quebra de crença acabou de dizer que o
     * resultado de agora é emprestado.
     *
     * As duas respostas servem, como sempre:
     *   "Sim, sem sucesso"   → o rebote não é medo, é o histórico dela
     *   "Não, sempre consegui" → ela fez tudo certo e mesmo assim chegou aqui,
     *                            o que tira a culpa e reforça a tese
     *
     * Sem pontos de Dívida de propósito: histórico de dieta não é o que mede
     * quanto do resultado está apoiado na caneta, e o índice já satura fácil.
     */
    id: "dificuldade_dieta",
    tipo: "escolha-unica",
    layout: "emoji-direita",
    pergunta: "Você tinha dificuldades para fazer dietas **ANTES** das canetinhas?",
    opcoes: [
      { emoji: "💪", rotulo: "Não, sempre fiz dieta com facilidade" },
      { emoji: "😩", rotulo: "Sim, tentei algumas, sem sucesso" },
    ],
  },
  {
    // Tela 16. Subiu junto com a do metabolismo, a pedido do dono.
    id: "exercicio",
    tipo: "escolha-unica",
    pergunta: "Com que frequência você se exercita?",
    opcoes: [
      { emoji: "🛋️", rotulo: "Não faço nada no momento", divida: 12 },
      { emoji: "🚶‍♀️", rotulo: "1 a 2 vezes por semana", divida: 6 },
      { emoji: "🏃‍♀️", rotulo: "3 a 4 vezes por semana" },
      { emoji: "🏋️‍♀️", rotulo: "5 vezes ou mais" },
    ],
  },
  {
    /**
     * Tela 16. Ficou no lugar, e foi de 10 alternativas para 5.
     *
     * As quatro que sobraram são as mais relatadas E as que o protocolo
     * resolve com comida — que é o que a oferta promete. Saíram vômito, azia,
     * dor de cabeça, tontura e aversão a comida: menos frequentes, e três
     * delas são caso de procurar médico, não de mudar cardápio.
     */
    id: "efeitos",
    tipo: "multi-escolha",
    pergunta: "O que você tem sentido desde que começou?",
    opcoes: [
      { emoji: "🤢", rotulo: "Enjoo" },
      { emoji: "🚽", rotulo: "Intestino desregulado — preso ou solto demais" },
      { emoji: "😴", rotulo: "Cansaço e fadiga" },
      { emoji: "🍽️", rotulo: "Comida que fica parada no estômago" },
      { emoji: "✅", rotulo: "Nenhum desses" },
    ],
    fato:
      "Nada disso é sinal de que a caneta está errada. É o estômago esvaziando mais devagar — e é por isso que o QUE você come nas poucas vezes que come muda tanto como você passa o dia.",
  },
  {
    id: "sinais_musculo",
    tipo: "multi-escolha",
    // Reescrita para não repetir a tela 9. Lá ela disse SE percebeu; aqui ela
    // diz QUAIS — e são esses itens, com as palavras dela, que voltam citados
    // no alerta de massa muscular do resultado.
    pergunta: "Quais desses sinais você já viu no seu corpo?",
    opcoes: [
      { emoji: "💪", rotulo: "Braço mole, principalmente atrás", divida: 5 },
      { emoji: "😮‍💨", rotulo: "Um cansaço que não passa nem dormindo bem", divida: 5 },
      { emoji: "🪞", rotulo: "Emagreci, mas o corpo ficou meio murcho", divida: 5 },
      { emoji: "😟", rotulo: "Ouvi que estou com a cara abatida", divida: 5 },
      { emoji: "✅", rotulo: "Não notei nada disso" },
    ],
  },
  {
    id: "apetite",
    tipo: "escolha-unica",
    pergunta: "Como está a sua fome hoje?",
    opcoes: [
      { emoji: "🚫", rotulo: "Quase não sinto fome nenhuma", divida: 10 },
      { emoji: "🤏", rotulo: "Como pouquíssimo e já fico satisfeita", divida: 6 },
      { emoji: "🍽️", rotulo: "Como normalmente" },
      { emoji: "😋", rotulo: "Ainda sinto bastante fome" },
    ],
    fato:
      "Comer muito pouco por muito tempo faz o corpo buscar energia no músculo. E é o músculo que mantém o seu gasto de energia lá em cima — perder ele é o que trava o resultado mais para a frente.",
  },
  {
    id: "sentada",
    tipo: "escolha-unica",
    pergunta: "Quantas horas por dia você passa sentada?",
    opcoes: [
      { emoji: "⏱️", rotulo: "Menos de 4 horas" },
      { emoji: "🪑", rotulo: "De 4 a 6 horas" },
      { emoji: "💺", rotulo: "De 6 a 9 horas", divida: 4 },
      { emoji: "🖥️", rotulo: "Mais de 9 horas", divida: 8 },
    ],
    fato:
      "Longos períodos sentada reduzem o gasto de energia do corpo mesmo em repouso. Somado à perda de músculo, é a combinação que mais trava resultado em quem usa canetinha.",
  },
  {
    id: "sono",
    tipo: "escolha-unica",
    pergunta: "Quantas horas você costuma dormir por noite?",
    opcoes: [
      { emoji: "😵", rotulo: "Menos de 5 horas", divida: 8 },
      { emoji: "🌙", rotulo: "De 5 a 6 horas", divida: 4 },
      { emoji: "🛌", rotulo: "De 7 a 8 horas" },
      { emoji: "☀️", rotulo: "Mais de 8 horas" },
    ],
  },

  /* --- ETAPA 8 · Depoimento no meio -------------------------------------- */
  {
    id: "depoimento_meio",
    tipo: "depoimento",
    titulo: "Você está quase lá, {nome}.",
    subtitulo: "Olha quem já passou por onde você está agora:",
    botao: "Continuar minha análise",
  },

  /* --- ETAPA 9 · Desejo e objetivo --------------------------------------- */
  {
    id: "desejos",
    tipo: "multi-escolha",
    pergunta: "Além do número na balança, o que você mais quer de volta?",
    opcoes: [
      { emoji: "👗", rotulo: "Voltar a usar as roupas que estão guardadas" },
      { emoji: "⚡", rotulo: "Ter energia o dia inteiro" },
      { emoji: "🪞", rotulo: "Me olhar no espelho sem procurar defeito" },
      { emoji: "💪", rotulo: "Ter o corpo firme, não só magro" },
      { emoji: "🛡️", rotulo: "Não depender da caneta para sempre" },
      { emoji: "📸", rotulo: "Voltar a aparecer nas fotos" },
      { emoji: "😌", rotulo: "Parar de pensar em comida o tempo todo" },
    ],
  },
  {
    id: "future_pacing",
    tipo: "escolha-unica",
    pergunta:
      "Imagine você daqui a 60 dias, {nome}. Mesma rotina, mesma correria — só que com o seu corpo trabalhando a favor. Como você se veria?",
    opcoes: [
      { emoji: "✨", rotulo: "Bem melhor do que hoje" },
      { emoji: "🔥", rotulo: "Irreconhecível" },
      { emoji: "🙂", rotulo: "Um pouco melhor, já estaria ótimo" },
    ],
    fato:
      "Mais de 12.000 mulheres já responderam esta análise, e 9 em cada 10 disseram que nunca tinham ouvido falar do que descobriram aqui.",
  },

  /* --- ETAPA 10 · Micro-compromisso (todas as respostas são "sim") ------- */
  {
    id: "compromisso_tempo",
    tipo: "escolha-unica",
    pergunta:
      "Se existisse um jeito de manter o resultado sem depender da caneta, você toparia dedicar 15 minutos do seu dia?",
    opcoes: [
      { emoji: "✅", rotulo: "Sim, com certeza" },
      { emoji: "👍", rotulo: "Sim, se for simples de seguir" },
      { emoji: "🤝", rotulo: "Sim, eu tentaria" },
    ],
  },
  {
    id: "compromisso_rotina",
    tipo: "escolha-unica",
    pergunta:
      "E se a comida fosse gostosa, prática e não parecesse dieta — você trocaria o delivery por ela?",
    opcoes: [
      { emoji: "✅", rotulo: "Trocaria na hora" },
      { emoji: "👍", rotulo: "Trocaria na maioria dos dias" },
      { emoji: "🤝", rotulo: "Trocaria aos poucos" },
    ],
  },

  /* --- ETAPA 11 · Números ------------------------------------------------ */
  {
    id: "peso_atual",
    tipo: "slider",
    pergunta: "Qual o seu peso hoje?",
    min: 40,
    max: 180,
    passo: 1,
    padrao: 78,
    unidade: "kg",
  },
  {
    id: "altura",
    tipo: "slider",
    pergunta: "E a sua altura?",
    min: 1.4,
    max: 2.0,
    passo: 0.01,
    padrao: 1.63,
    unidade: "m",
    casas: 2,
  },
  {
    id: "peso_desejado",
    tipo: "slider",
    pergunta: "Qual peso você quer alcançar?",
    min: 40,
    max: 180,
    passo: 1,
    padrao: 65,
    unidade: "kg",
  },
  { id: "meta", tipo: "meta" },

  /* --- ETAPA 12 · Comprometimento final ---------------------------------- */
  {
    id: "comprometimento",
    tipo: "escolha-unica",
    pergunta:
      "Última coisa antes do seu resultado, {nome}. Você se compromete a seguir o protocolo por 21 dias seguidos?",
    opcoes: [
      { emoji: "💯", rotulo: "Me comprometo, sem falhar um dia" },
      { emoji: "🤞", rotulo: "Me comprometo" },
      { emoji: "🙏", rotulo: "Vou dar o meu melhor" },
    ],
  },
  {
    id: "resultado_primeiro",
    tipo: "multi-escolha",
    pergunta: "O que você quer ver acontecer primeiro?",
    opcoes: [
      { emoji: "👗", rotulo: "As roupas do armário servindo de novo" },
      { emoji: "⚡", rotulo: "Energia o dia inteiro" },
      { emoji: "🪞", rotulo: "O espelho sem defeito para procurar" },
      { emoji: "💪", rotulo: "O corpo firme" },
      { emoji: "🛡️", rotulo: "A independência da caneta" },
      { emoji: "📸", rotulo: "Voltar para as fotos" },
      { emoji: "😌", rotulo: "A cabeça livre de comida" },
    ],
  },

  /* --- ETAPA 13 e 14 · Loading e resultado ------------------------------- */
  { id: "loading", tipo: "loading" },
  { id: "resultado", tipo: "resultado" },
];

/* ========================================================================== */
/* Textos das telas especiais                                                 */
/* ========================================================================== */

/** Rótulos de navegação do quiz. */
export const NAVEGACAO = {
  voltar: "Voltar",
} as const;

/** Tela 11 — quebra de crença. O momento mais importante do funil. */
export const QUEBRA_CRENCA = {
  titulo: "{nome}, não é falta de força de vontade.",
  paragrafos: [
    "Se dependesse só de querer, você já teria resolvido isso há muito tempo.",
    "A canetinha faz uma coisa, e faz muito bem: **ela abaixa o volume da sua fome.** O que ela nunca fez foi desligar o alarme.",
    "Enquanto o remédio está no seu corpo, o volume fica baixo. No dia em que ele sai, o alarme volta a tocar na mesma altura de antes — só que agora num corpo mais leve, que precisa de menos comida do que precisava. **Mais fome e menos necessidade.** Essa conta nunca fecha, e não tem nada a ver com disciplina.",
  ],
  destaque: "É isso que se chama DÍVIDA METABÓLICA.",
  frase: "A caneta não te deu esse resultado. **Ela te emprestou.**",
  caracteristicas: [
    {
      titulo: "1. Ela cresce enquanto você não paga.",
      texto:
        "Cada mês aplicando sem protocolo é mais músculo perdido, mais metabolismo devagar, mais dívida acumulada.",
    },
    {
      titulo: "2. O corpo cobra tudo de uma vez.",
      texto:
        "Não vem parcelado. Vem no primeiro mês sem caneta, e vem inteiro.",
    },
  ],
  fechamento: {
    titulo: "A boa notícia: dívida se quita — e agora é a hora certa.",
    texto:
      "Enquanto a caneta ainda está segurando a sua fome, existe uma janela em que quitar é fácil. Depois que ela sai, você teria que fazer o mesmo trabalho com o alarme tocando na sua orelha.",
  },
  botao: "Quero ver o tamanho da minha dívida",
} as const;

/**
 * Tela 27 — a meta calculada.
 *
 * "A sua meta é pequena demais" é a virada: ela chegou esperando aprovação e
 * recebeu uma provocação, seguida de uma promessa maior do que a que ela teve
 * coragem de pedir.
 */
export const TELA_META = {
  titulo: "{nome}, a sua meta é pequena demais.",
  pedido: "Você quer chegar aos **{desejado} kg**",
  faltam: "Faltam **{diferenca} kg**",
  /** Quando ela pede o peso que já tem — a provocação continua valendo. */
  faltamZero: "Ou seja: você já parou de mirar mais longe",
  virada: "Mas os seus números mostram outra coisa:",
  ponte:
    "Com o **{produto}** rodando junto com o que você já faz, o seu perfil chega a",
  prazo: "até {data}",
  hoje: "hoje",
  suaMeta: "a sua meta",
  total:
    "São **{total} kg no total** — e **{alem} kg além da meta que você mesma se deu.**",
  /** Usado quando o piso de IMC limitou a meta. Ver META.imcMinimo. */
  totalLimitado:
    "São **{total} kg no total** — o máximo que o seu perfil comporta com segurança para a sua altura.",
  garantia: "E dessa vez sem voltar depois.",
  botao: "Ver minha análise completa",
} as const;

/** Tela 30 — as 4 sub-etapas do loading, preenchidas em sequência. */
export const ETAPAS_LOADING = [
  { emoji: "📊", rotulo: "Calculando a sua faixa de peso e o seu índice" },
  { emoji: "🎂", rotulo: "Avaliando o seu perfil por faixa etária" },
  { emoji: "⚠️", rotulo: "Analisando os sinais de alerta que você marcou" },
  { emoji: "🎯", rotulo: "Mapeando os seus objetivos" },
] as const;

/** Tela 30 — o texto ao redor das sub-etapas. */
export const TELA_LOADING = {
  titulo: "{nome}, estamos preparando a sua análise",
  aviso: "Não feche esta página",
} as const;

/** Tela 31 — a análise final. */
export const TELA_RESULTADO = {
  titulo: "{nome}, a sua análise está pronta.",
  subtitulo: "E ela não é boa.",
  rotuloIndice: "SUA DÍVIDA METABÓLICA",
  explicacao:
    "Esse número mede **o quanto do seu resultado está apoiado na canetinha, e não no seu corpo.**",
  traducao:
    "Traduzindo: **{divida}% do peso que você eliminou está emprestado.** É o que o seu corpo vai cobrar de volta no dia em que a última aplicação passar do efeito.",
  /** A régua mostrada a ela. A faixa vermelha começa em 55. */
  escala: [
    { min: 0, max: 29, rotulo: "Dívida Baixa" },
    { min: 30, max: 54, rotulo: "Dívida Moderada" },
    { min: 55, max: 100, rotulo: "Dívida Alta" },
  ],
  alertasTitulo: "{quantidade} sinais de alerta na sua análise",
  /** Só aparece quando ela marca o mesmo desejo na tela 20 e na tela 29. */
  repetido:
    "Você repetiu **{desejo}** nas duas vezes — é isso que mais importa para você.",
  ponte: {
    titulo: "Os {extenso} sinais são a mesma dívida, {nome}.",
    paragrafos: [
      "Nenhum deles é culpa sua, e nenhum se resolve com mais dose. Todos vêm do mesmo lugar: **o resultado é da caneta, não é seu ainda.**",
      "E dívida só tem dois destinos — ou você quita, ou ela cobra.",
    ],
    fecho: "O **{produto}** é o que quita.",
  },
  beneficiosTitulo: "O que acontece quando você quita a dívida:",
  botao: "Ver meu plano personalizado",
  selo: "🔒 Análise gerada uma única vez",
} as const;

/** Quantidade de alertas por extenso. São sempre 3 ou 4 — ver montarAlertas. */
export const POR_EXTENSO: Record<number, string> = {
  3: "três",
  4: "quatro",
};

/** Tela 31 — os benefícios listados depois da frase-ponte. */
export const BENEFICIOS = [
  "**Você chega aos {meta} kg até {data}** — 5 kg além da meta que você mesma se deu",
  "**O resultado destrava** — a mesma dose volta a render, porque o corpo para de economizar",
  "**O músculo fica protegido** — proteína suficiente em porção pequena, feita para estômago que enche rápido",
  "**O peso deixa de ser refém da caneta** — a rotina continua de pé quando ela sair",
  "**Os enjoos e o mal-estar diminuem** — quando o pouco que você come é o certo, o corpo reclama menos",
  "**A vontade de doce perde a força** — o gatilho é trabalhado, não só resistido",
  "**Você para de decidir todo dia** — uma tarde de organização resolve a semana inteira",
] as const;

/**
 * Substitui o PRIMEIRO benefício quando o piso de IMC limitou a meta.
 *
 * Sem isso, uma mulher que já está perto do peso saudável leria "5 kg além da
 * meta que você mesma se deu" ao lado de um número que não é 5 kg além de nada.
 * Promessa que não bate com o número da tela ao lado destrói a análise inteira.
 */
export const BENEFICIO_META_LIMITADA =
  "**Você chega aos {meta} kg até {data}** — o limite saudável para a sua altura, e sem voltar depois";
