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

1. **Plano antes de construir.** Mostrar o plano e esperar aprovação antes de qualquer implementação.
2. **Uma mudança por vez.** Não alterar o que não foi pedido.
3. **Commit a cada mudança relevante já aprovada**, com mensagem clara em português:
   `feat:` `fix:` `refactor:` `chore:` `docs:`
4. **Nunca dar push sem o dono revisar.** Nunca rodar `npm run deploy` sem autorização explícita.
5. **Explicar tudo em português simples.** Quando der erro, **explicar antes de corrigir**.
6. **Caprichar no design.** Tem que ficar bom no celular desde o começo.
7. **Cobrar as pendências.** Conferir `PENDENCIAS.md` a cada sessão e lembrar o dono do que falta.

---

## Estado atual

- ✅ Projeto criado, adaptador da Cloudflare configurado, primeiro commit feito
- ✅ Os 3 documentos de conteúdo escritos e revisados
- ✅ **O quiz inteiro, telas 1 a 31**, rodando de ponta a ponta. Lint, build e `preview`
  no runtime `workerd` passaram limpos. O texto vive em `src/content/quiz.ts`, a condução
  em `src/components/quiz/Funil.tsx` e os cálculos em `src/lib/calculos.ts`
- ⬜ **Próximo:** a página de vendas — os 10 blocos de `conteudo/03-pagina-vendas.md`.
  Hoje `/oferta` é só um marcador temporário, para o botão do resultado ter destino
- ⬜ Repositório no GitHub — só depois da revisão do dono
- ⬜ Deploy na Cloudflare — só depois da revisão do dono
- ⬜ Supabase — quando precisarmos guardar as respostas. Hoje nada é salvo em servidor

**Pendências com o dono:** ver `PENDENCIAS.md`. As que bloqueiam a venda são nome e CRN da
nutricionista, vagas e data da turma, URL do checkout, provas sociais reais e os dados do rodapé.
