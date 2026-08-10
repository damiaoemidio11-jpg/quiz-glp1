@AGENTS.md

# QUIZ — Funil GLP-1

Funil de quiz para produto digital de **R$ 37**, voltado a mulheres que usam ou já usaram canetinha
emagrecedora (Semaglutida/Ozempic, Tirzepatida/Mounjaro, Retatrutida). O produto é um protocolo natural
complementar: resolve o que a caneta não resolve sozinha — platô, perda de massa muscular e efeito
rebote ao parar.

**Nomes do funil:** o inimigo é a **DÍVIDA METABÓLICA**, o produto é o **PROTOCOLO SEM VOLTA**.
Gancho de abertura: *"Você não emagreceu com a canetinha. Você pegou emprestado."*

---

## Stack

Não trocar nada disso sem o dono do projeto pedir.

| Camada | Ferramenta | Versão instalada |
| --- | --- | --- |
| Runtime | Node.js | 24.19.0 LTS |
| Framework | Next.js (App Router) | 16.3.0 |
| UI | React | 19.2.8 |
| Estilo | Tailwind CSS | v4 |
| Adaptador Cloudflare | @opennextjs/cloudflare | 1.20.2 |
| CLI Cloudflare | Wrangler | 4.120.0 |
| Linguagem | TypeScript | 5 |
| Versionamento | Git + GitHub | — |
| Hospedagem | Cloudflare Workers | — |
| Banco de dados | Supabase — **ainda não usado** | — |

**Sempre a versão mais recente.** Antes de integrar qualquer biblioteca ou API, conferir a documentação
oficial atual. Quando a API tiver versão na URL, deixar essa versão numa **constante única** em
`src/lib/config.ts`, para atualizar num lugar só.

---

## Comandos

```bash
npm run dev         # desenvolvimento em http://localhost:3000 (servidor do Next, recarga rápida)
npm run build       # build de produção — tem que passar sem erro nem aviso
npm run lint        # ESLint
npm run preview     # roda no runtime workerd, igual à Cloudflare em produção
npm run deploy      # publica na Cloudflare — NÃO RODAR sem autorização explícita
npm run cf-typegen  # gera os tipos dos bindings da Cloudflare
```

**A diferença entre `dev` e `preview`:** `dev` roda em Node.js e é ótimo para escrever código. Produção
roda em `workerd`, que é outro runtime. **Todo erro de incompatibilidade aparece só no `preview`** — por
isso é ele que valida antes de qualquer deploy, não o `dev`.

**Quando rodar cada um.** Enquanto o quiz está mudando, validar com `lint` + `build`, que levam segundos.
O `preview` é caro: no Windows ele obriga a parar o `npm run dev`, refazer o build para a Cloudflare e
religar tudo — vários minutos por rodada. **Guardar o `preview` para antes do deploy**, ou quando mexer
em algo que o runtime possa rejeitar: API de Node, biblioteca nova, `next.config.ts`, imagem, cache,
middleware. Mudança de copy, de layout ou de componente não precisa dele.

⚠️ **No Windows o `preview` só roda com o `npm run dev` parado.** O vigia de arquivos do Turbopack trava
a pasta `.open-next`, e o build da Cloudflare começa apagando essa pasta. A sequência é: parar o `dev`,
apagar `.open-next`, `opennextjs-cloudflare build`, `preview`, e religar o `dev` no fim. Encerrar o
preview mata só o processo de topo — a árvore do `wrangler` e o `workerd` precisam ser encerrados junto,
senão a pasta continua travada.

⚠️ No Windows, o PATH do Node não persiste entre chamadas de shell nesta ferramenta. Se der
"npm não é reconhecido", rodar antes:
```powershell
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
```

---

## Estrutura

```
QUIZ/
├── conteudo/                  ← a fonte da verdade do texto, revisada pelo dono
│   ├── 01-oferta.md           ← segmentação, 3 problemas, depoimentos, bônus
│   ├── 02-quiz.md             ← roteiro das 31 telas, tela por tela
│   ├── 03-pagina-vendas.md    ← os 10 blocos da página de vendas
│   └── 04-design-system.mdx   ← design system levantado do concorrente
├── PENDENCIAS.md              ← o que falta o dono entregar — conferir a cada sessão
├── src/app/                   ← rotas (App Router)
├── src/components/            ← componentes
├── src/content/               ← o texto tipado que alimenta as telas
├── src/lib/                   ← config, cálculos, utilitários
├── wrangler.jsonc             ← configuração da Cloudflare
└── open-next.config.ts        ← configuração do adaptador e do cache
```

---

## Convenções

1. **Texto nunca dentro de componente.** Toda copy vive em `src/content/*.ts`, tipada. O dono edita
   texto sem encostar em código, e o componente só recebe dados.
2. **`conteudo/` manda em `src/content/`.** Se os dois divergirem, o markdown está certo — ele é o que
   foi revisado e aprovado. Ao mudar copy, atualizar os dois.
3. **Mobile-first de verdade.** Todo o tráfego vem de anúncio no celular. Escrever o estilo base para
   celular e só depois adicionar breakpoint, se precisar. Coluna de no máximo `max-w-lg` (512px).
4. **Alvo de toque mínimo de 56px** de altura em botão. Dedo não é cursor.
5. **Acessibilidade não é opcional:** contraste AA, foco visível no teclado, `aria-label` onde o texto
   não basta, e animação que respeita `prefers-reduced-motion`.
6. **Português em tudo** que o usuário final lê e nos comentários de código.
7. **Uma mudança por vez.** Não alterar o que não foi pedido.

---

## Segurança

- **Segredo só em variável de ambiente.** `.env.local` no desenvolvimento, Environment Variables no
  painel da Cloudflare em produção. Nunca no código, nunca commitado.
- O `.gitignore` já cobre `.env*`, com exceção do `.env.example` — que só tem placeholder.
- **`NEXT_PUBLIC_` expõe o valor no navegador.** Usar só para o que já é público de qualquer forma
  (link de checkout, ID de pixel). **Nenhuma chave, token ou senha pode ter esse prefixo.**
- Antes de commitar, conferir que nenhum valor real entrou em arquivo versionado.

---

## Como trabalhar neste projeto

Regras do dono do projeto. Valem em tudo.

1. **Executar, não pedir permissão.** Atualizado em 07/08/2026, a pedido do dono: *"não precisa me pedir
   tanta permissão, só faça, eu confio em você. Faça do jeito que fique melhor."* Não apresentar plano
   nem esperar aprovação para implementar. Decidir e entregar. Explicar as decisões **depois**, junto
   com o resultado. Perguntar só quando a resposta mudar o que é entregue de verdade — copy que precisa
   ser aprovada, ou uma escolha que o dono já disse que é dele.
2. **Rodar os comandos sozinho.** `lint`, `build`, `preview`, parar e religar o `npm run dev`, encerrar
   processo travado — tudo isso é rotina autorizada. Não perguntar.
3. **⛔ A única linha vermelha: não publicar.** Nada de `npm run deploy` e nada de `git push` sem o dono
   pedir com todas as letras. O quiz ainda vai mudar bastante.
4. **Uma mudança por vez.** Não alterar o que não foi pedido.
5. **Commit a cada mudança relevante**, com mensagem clara em português:
   `feat:` `fix:` `refactor:` `chore:` `docs:`
6. **Explicar tudo em português simples.** Quando der erro, **explicar antes de corrigir**.
7. **Caprichar no design.** Tem que ficar bom no celular desde o começo.
8. **Cobrar as pendências.** Conferir `PENDENCIAS.md` a cada sessão e lembrar o dono do que falta.

---

## As duas linhas do projeto

Em 07/08/2026 o dono decidiu **voltar para a versão original do quiz** e recomeçar as mudanças a
partir dela. As duas linhas existem, e nenhuma se perde.

| Onde | O que é |
| --- | --- |
| **`main`** | ← **a linha de trabalho.** A versão original: **31 telas** |
| `mudancas-de-hoje` · tag `v2-mudancas-07-08-2026` | Tudo o que foi feito em 07/08: **34 telas** |

**O que está guardado em `mudancas-de-hoje`,** caso o dono queira alguma peça de volta. São 14
commits separados por assunto, então dá para trazer um item sem levar o resto:

| Commit | O que faz |
| --- | --- |
| `6ebb09d` | Tela 2 vira cartão com foto, em duas colunas. Sai "Prefiro não informar" |
| `c62741c` | Tela 3 ganha miniatura do tipo de corpo em cada linha |
| `562f4e1` | "Quantos quilos PRETENDE eliminar" vira a tela 4, com 5 faixas · token `--color-marca-escura`, que corrige o contraste AA do laranja como texto |
| `75b9426` | Status da canetinha vira tela 5, com 2 opções · nome sobe para a 6 |
| `7232b79` | Tela de prova social com três depoimentos |
| `e5c45bb` | Depoimento aceita imagem de prova (antes e depois, ou print) |
| `d2e4afb` | Três depoimentos com foto real, nome, cidade e estado |
| `e300c03` | Depoimentos passam a dizer "canetinha + protocolo" |
| `aa66884` | "Quanto já eliminou" troca de lugar com "qual princípio ativo" |
| `732251f` | Tela de flacidez e perda de massa muscular, sim ou não |
| `61511a7` | A estatística "8 em cada 10" vira pergunta |
| `91dd1ed` | Metabolismo com 2 opções · efeitos colaterais de 10 para 5 |
| `0267e57` | Tela de dificuldade com dieta antes da canetinha |

**Para trazer uma peça:** `git cherry-pick <commit>`. **Para ver a versão de hoje inteira:**
`git switch mudancas-de-hoje`, e `git switch main` para voltar.

⚠️ **As 7 imagens de depoimento que o dono mandou** (dois antes e depois aproveitáveis, dois prints
de outro produto, e três descartadas) estão descritas em `public/depoimentos/LEIAME.md` **na branch
`mudancas-de-hoje`**. Os arquivos em si nunca chegaram ao disco — o dono ainda precisa salvá-los.

---

## Estado atual

- ✅ Projeto criado, adaptador da Cloudflare configurado, primeiro commit feito
- ✅ Os 3 documentos de conteúdo escritos e revisados
- ✅ **O quiz inteiro, telas 1 a 31**, rodando de ponta a ponta. Lint, build e `preview`
  no runtime `workerd` passaram limpos. O texto vive em `src/content/quiz.ts`, a condução
  em `src/components/quiz/Funil.tsx` e os cálculos em `src/lib/calculos.ts`
- ✅ **A página de vendas, os 10 blocos**, em `/oferta`. Três fases: prova social →
  montando o plano → oferta. Portada do `FUNIL-02` em 10/08/2026, já com a copy que
  o dono refinou lá — bônus reescrito, cronômetro de 15 minutos no lugar da data fixa,
  "ainda temos 2 vagas", e a promessa num número mestre só (`PROMESSA_DESTAQUE`)
- ✅ **6 provas sociais com foto real** de cliente, na grade da oferta e nas telas 19 e 31
- ⬜ **Próximo:** as pendências do `PENDENCIAS.md`, que é o que falta para anunciar
- ⬜ `npm run preview` no runtime `workerd` — **nunca rodou depois da página de vendas**
- ⬜ Repositório no GitHub — só depois da revisão do dono
- ⬜ Deploy na Cloudflare — só depois da revisão do dono
- ⬜ Supabase — quando precisarmos guardar as respostas. Hoje nada é salvo em servidor

**Pendências com o dono:** ver `PENDENCIAS.md`. As que bloqueiam a venda são nome e CRN da
nutricionista, o número real de vagas, a URL do checkout, os dados do rodapé, e nome/idade/cidade
reais das seis clientes.

---

## As regras da página de vendas

Nasceram de problemas reais no `FUNIL-02` e valem aqui igual.

| Regra | De onde veio |
| --- | --- |
| **Verde só em botão de compra** | O laranja ensina "seguir em frente, é grátis"; o verde vale por ser raro |
| **Caixa preenchida = só onde se clica** | Uma caixa vermelha competiu com o botão e ninguém sabia onde tocar |
| **Âmbar `#b45309` quando a cor vira texto** | O laranja da marca dá 2,7:1 sobre o creme e reprova no AA |
| **Uma data só, ou nenhuma** | Data fixa desmentia o cronômetro do Bloco 3 |
| **A promessa num número mestre só** | `PROMESSA_DESTAQUE`, depois de a página se contradizer em três lugares |

⚠️ **O cronômetro de 15 minutos guarda o prazo no `localStorage`**, e não no `sessionStorage` — se
morresse com a aba, bastaria fechar e abrir para voltar aos 15 minutos. Contador que reinicia é
descoberto justamente por quem volta no dia seguinte, que é quem está mais perto de comprar.

⚠️ **A ordem da grade de provas é decisão de negócio.** A Daniele abre porque a foto dela se lê sem
ler; a Larissa, com −14 kg em 21 dias, é justamente a que não pode abrir. Está comentado em
`src/content/depoimentos.ts`.
