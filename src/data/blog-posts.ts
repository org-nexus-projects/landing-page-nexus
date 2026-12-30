export interface Author {
  name: string;
  avatar: string;
  role: string;
  bio?: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
  // optional fields used by the author hover card
  campus?: string;
  curso?: string;
  handle?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Now stores HTML instead of Markdown
  image: string;
  authors?: Author[]; // Multiple authors
  date: string;
  readTime: string;
  categories: string[];
  slug: string;
  tags?: string[];
  visible: boolean;
}

export const blogPostsDatabase: Record<string, BlogPost> = {
  "recap-2026-nosso-ano-de-amadurecimento": {
    id: "2",
    title: "Nosso ano de amadurecimento: o recap 2026 do Nexus",
    excerpt:
      "3.768 commits, 857 PRs e sete frentes de trabalho. O resumo de tudo o que construímos, aspiramos e dedicamos como time em 2026.",
    image: "/email/recap-2026/f-time-reunido.jpg",
    authors: [
      {
        name: "Gabriel Monteiro",
        avatar: "/members/active/gabriel.jpeg",
        role: "Fundador & CEO",
        social: {
          linkedin: "https://www.linkedin.com/in/gabriel-monteiro-rocha7/",
          github: "https://github.com/brMonteiro-G",
        },
        campus: "UFABC Santo André",
        curso: "Ciência da Computação",
      },
    ],
    date: "30 de Dezembro, 2026",
    readTime: "6 min de leitura",
    categories: ["community", "updates"],
    slug: "recap-2026-nosso-ano-de-amadurecimento",
    tags: ["recap", "2026", "comunidade", "UFABC Next", "Communications"],
    content: `
<p class="mb-6"><strong>Quanta coisa cabe em um ano?</strong> Em 2026 o Nexus fez <strong>3.768 commits</strong> na branch principal, abriu <strong>857 PRs</strong> e mergeou <strong>697</strong>. Este é o resumo de tudo o que construímos, aspiramos e dedicamos como time, projeto por projeto, e de quem fez tudo acontecer.</p>

<figure class="not-prose my-8">
<div class="flex justify-between text-[11px] uppercase tracking-widest text-muted-foreground mb-1"><span>FIG_001</span><span>[ o ecossistema ]</span></div>
<div class="rounded-xl border bg-muted/30 p-4 flex justify-center"><img src="/email/recap-2026/fig-orbita.gif" alt="O logo do Nexus no centro e os projetos girando ao redor" class="rounded-lg w-full" style="max-width: 600px" /></div>
<figcaption class="text-sm italic text-muted-foreground mt-2">O Nexus no centro, cada projeto na sua órbita e, no conectaverso, o UFABC Conecta, nosso parceiro.</figcaption>
</figure>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">01</p>
<h2 class="text-2xl font-bold mt-0 mb-4">Em números</h2>

<div class="not-prose grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">3.768</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">commits na main</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">857</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">PRs criados</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">697</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">PRs mergeados</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">16</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">repositórios ativos</p></div>
</div>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">02</p>
<h2 class="text-2xl font-bold mt-0 mb-4">Top repositórios</h2>

<ol class="not-prose my-6 divide-y border-y"><li class="flex justify-between py-3"><span><span class="text-primary font-bold mr-3">1.</span><span class="font-mono">ufabc-parser</span></span><span class="text-muted-foreground">1.343 commits</span></li><li class="flex justify-between py-3"><span><span class="text-primary font-bold mr-3">2.</span><span class="font-mono">ufabc-next</span></span><span class="text-muted-foreground">864 commits</span></li><li class="flex justify-between py-3"><span><span class="text-primary font-bold mr-3">3.</span><span class="font-mono">communications-api-v2</span></span><span class="text-muted-foreground">678 commits</span></li><li class="flex justify-between py-3"><span><span class="text-primary font-bold mr-3">4.</span><span class="font-mono">UFABCcronos</span></span><span class="text-muted-foreground">303 commits</span></li><li class="flex justify-between py-3"><span><span class="text-primary font-bold mr-3">5.</span><span class="font-mono">tamandu-ai</span></span><span class="text-muted-foreground">113 commits</span></li></ol>

<p class="text-sm italic text-muted-foreground mb-6">Commits na branch principal. O antigo ufabc-next-backend foi arquivado em setembro, quando entrou no monorepo.</p>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">03</p>
<h2 class="text-2xl font-bold mt-0 mb-4">Entregas por projeto</h2>

<p class="mb-6">Três grandes entregas por frente. Embaixo de cada uma, como num PR, quem fez commits ali em 2026.</p>

<div class="not-prose rounded-xl border bg-background p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-next.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-[11px] uppercase tracking-widest text-muted-foreground">03.1</p><p class="text-lg font-bold leading-tight">UFABC Next</p><p class="text-xs font-mono text-muted-foreground">ufabc-next</p></div></div><ul class="list-disc pl-5 mt-4 space-y-1 text-[15px] leading-relaxed"><li>Backend, web e extensão unificados em um monorepo. O backend antigo foi arquivado em setembro.</li><li>Archive engine, uma página para monitorar os arquivos e o fluxo de consumo de arquivos pela extensão do Moodle.</li><li>Endpoints mais seguros e sumarização dos comentários sobre professores, integrada ao TamanduAI.</li></ul><div class="flex items-center gap-3 mt-5 pt-4 border-t border-dashed"><div class="flex -space-x-2"><img src="/email/recap-2026/p-joabe.jpg" alt="Joabe" title="Joabe" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-mateus.jpg" alt="Mateus" title="Mateus" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-gabriel.jpg" alt="Gabriel" title="Gabriel" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-nicolas.jpg" alt="Nicolas" title="Nicolas" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-rafael.jpg" alt="Rafael" title="Rafael" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-igor.jpg" alt="Igor" title="Igor" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-vitor-facioni.jpg" alt="Vitor" title="Vitor" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /></div><span class="text-xs text-muted-foreground">Joabe, Mateus +5 · commits</span></div></div>

<div class="not-prose rounded-xl border bg-background p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-parser.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-[11px] uppercase tracking-widest text-muted-foreground">03.2</p><p class="text-lg font-bold leading-tight">Parser</p><p class="text-xs font-mono text-muted-foreground">ufabc-parser</p></div></div><ul class="list-disc pl-5 mt-4 space-y-1 text-[15px] leading-relaxed"><li>Requisitos de currículo coletados direto do SIGAA.</li><li>Webhooks que avisam quando dados de alunos e componentes mudam.</li><li>Vínculo do aluno como entidade própria, base da rota /courses.</li></ul><div class="flex items-center gap-3 mt-5 pt-4 border-t border-dashed"><div class="flex -space-x-2"><img src="/email/recap-2026/p-joabe.jpg" alt="Joabe" title="Joabe" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-rafael.jpg" alt="Rafael" title="Rafael" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-bruno.jpg" alt="Bruno" title="Bruno" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-gabriel.jpg" alt="Gabriel" title="Gabriel" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /></div><span class="text-xs text-muted-foreground">Joabe, Rafael +2 · commits</span></div></div>

<div class="not-prose rounded-xl border bg-background p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-communications.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-[11px] uppercase tracking-widest text-muted-foreground">03.3</p><p class="text-lg font-bold leading-tight">Communications</p><p class="text-xs font-mono text-muted-foreground">communications-api-v2</p></div></div><ul class="list-disc pl-5 mt-4 space-y-1 text-[15px] leading-relaxed"><li>Banco de dados modelado, com o ciclo de vida da sessão controlado por ele.</li><li>Nova estrutura da API, depois do deploy com SST.</li><li>Observabilidade com Axiom e alertas de notificação.</li></ul><div class="flex items-center gap-3 mt-5 pt-4 border-t border-dashed"><div class="flex -space-x-2"><img src="/email/recap-2026/p-joabe.jpg" alt="Joabe" title="Joabe" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-gabriel.jpg" alt="Gabriel" title="Gabriel" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-rafael.jpg" alt="Rafael" title="Rafael" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-igor.jpg" alt="Igor" title="Igor" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /></div><span class="text-xs text-muted-foreground">Joabe, Gabriel +2 · commits</span></div></div>

<div class="not-prose rounded-xl border bg-background p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-cronos.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-[11px] uppercase tracking-widest text-muted-foreground">03.4</p><p class="text-lg font-bold leading-tight">Cronos</p><p class="text-xs font-mono text-muted-foreground">UFABCcronos</p></div></div><ul class="list-disc pl-5 mt-4 space-y-1 text-[15px] leading-relaxed"><li>Planejamento de quadrimestres integrado à seleção de matrículas.</li><li>Novos filtros de matrícula e login com UFABC Next.</li><li>Convalidações pela API do Parser.</li></ul><div class="flex items-center gap-3 mt-5 pt-4 border-t border-dashed"><div class="flex -space-x-2"><img src="/email/recap-2026/p-bruno.jpg" alt="Bruno" title="Bruno" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-nicolas.jpg" alt="Nicolas" title="Nicolas" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-gabriel.jpg" alt="Gabriel" title="Gabriel" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-rafael.jpg" alt="Rafael" title="Rafael" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /></div><span class="text-xs text-muted-foreground">Bruno, Nicolas +2 · commits</span></div></div>

<div class="not-prose rounded-xl border bg-background p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-tamanduai.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-[11px] uppercase tracking-widest text-muted-foreground">03.5</p><p class="text-lg font-bold leading-tight">TamanduAI</p><p class="text-xs font-mono text-muted-foreground">tamandu-ai</p></div></div><ul class="list-disc pl-5 mt-4 space-y-1 text-[15px] leading-relaxed"><li>Extrator de PDFs com Lambda disparada pelo S3.</li><li>Assistente de WhatsApp que consulta a base de conhecimento da UFABC e responde convalidações.</li><li>Disciplinas enriquecidas com planos de ensino.</li></ul><div class="flex items-center gap-3 mt-5 pt-4 border-t border-dashed"><div class="flex -space-x-2"><img src="/email/recap-2026/p-joabe.jpg" alt="Joabe" title="Joabe" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-igor.jpg" alt="Igor" title="Igor" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-gabriel.jpg" alt="Gabriel" title="Gabriel" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /></div><span class="text-xs text-muted-foreground">Joabe, Igor +1 · commits</span></div></div>

<div class="not-prose rounded-xl border bg-background p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-nexus.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-[11px] uppercase tracking-widest text-muted-foreground">03.6</p><p class="text-lg font-bold leading-tight">nexus-mcp-plugins</p><p class="text-xs font-mono text-muted-foreground">nexus-mcp-plugins</p></div></div><ul class="list-disc pl-5 mt-4 space-y-1 text-[15px] leading-relaxed"><li>Conectores e plugins com uma fonte só para vários agentes de IA.</li><li>Plugins internos de operação: banco e logs.</li><li>UFABC KB rodando em modo Worker.</li></ul><div class="flex items-center gap-3 mt-5 pt-4 border-t border-dashed"><div class="flex -space-x-2"><img src="/email/recap-2026/p-joabe.jpg" alt="Joabe" title="Joabe" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-gabriel.jpg" alt="Gabriel" title="Gabriel" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-bruno.jpg" alt="Bruno" title="Bruno" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /></div><span class="text-xs text-muted-foreground">Joabe, Gabriel +1 · commits</span></div></div>

<div class="not-prose rounded-xl border bg-background p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-nexus.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-[11px] uppercase tracking-widest text-muted-foreground">03.7</p><p class="text-lg font-bold leading-tight">Landing page</p><p class="text-xs font-mono text-muted-foreground">landing-page-nexus</p></div></div><ul class="list-disc pl-5 mt-4 space-y-1 text-[15px] leading-relaxed"><li>Páginas de projeto.</li><li>Novo design e formulário de voluntários.</li><li>Blog no ar.</li></ul><div class="flex items-center gap-3 mt-5 pt-4 border-t border-dashed"><div class="flex -space-x-2"><img src="/email/recap-2026/p-gabriel.jpg" alt="Gabriel" title="Gabriel" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-rafael.jpg" alt="Rafael" title="Rafael" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-vitor-facioni.jpg" alt="Vitor" title="Vitor" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /><img src="/email/recap-2026/p-igor.jpg" alt="Igor" title="Igor" class="h-8 w-8 rounded-full object-cover ring-2 ring-background" /></div><span class="text-xs text-muted-foreground">Gabriel, Rafael +2 · commits</span></div></div>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">04</p>
<h2 class="text-2xl font-bold mt-0 mb-4">Projetos em números</h2>

<div class="not-prose rounded-xl border bg-muted/30 p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-communications.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-lg font-bold leading-tight">Communications</p><p class="text-xs font-mono text-muted-foreground">communications-api-v2</p></div></div><div class="not-prose grid grid-cols-2 md:grid-cols-3 gap-3 my-6">
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">3.236</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">grupos de WhatsApp geridos</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">9.950</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">participantes únicos</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">20.193</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">mensagens processadas</p></div>
</div><p class="text-[15px] leading-relaxed">Os temas que mais aparecem nas perguntas dos alunos são disciplinas, curso e grade, matrícula e chutes, professores e a rotina no campus. Perto do fim do ano, a matrícula de 2027.1 dominou as conversas.</p><p class="text-[11px] uppercase tracking-widest text-primary mt-6 mb-2">Conheça o Ping</p><p class="text-[15px] leading-relaxed mb-4">O projeto ganhou um mascote: o <strong>Ping</strong>, um agente que responde dúvidas direto no WhatsApp, para que os alunos tirem as principais dúvidas que surgem durante a universidade.</p><img src="/email/recap-2026/ping-whatsapp.png" alt="Print do WhatsApp: um aluno pergunta ao Ping quando será a prova e ele responde com as datas" class="rounded-lg border w-full" /></div>

<div class="not-prose rounded-xl border bg-muted/30 p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-next.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-lg font-bold leading-tight">UFABC Next</p><p class="text-xs font-mono text-muted-foreground">ufabc-next</p></div></div><div class="not-prose grid grid-cols-2 md:grid-cols-2 gap-3 my-6">
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">6 mil</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">usuários da extensão</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">5.519</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">alunos sincronizaram pela extensão</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">2.143</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">novos usuários</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">11.705</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">novos comentários de avaliação</p></div>
</div></div>

<div class="not-prose grid md:grid-cols-2 gap-4"><div class="not-prose rounded-xl border bg-muted/30 p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-parser.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-lg font-bold leading-tight">Parser</p><p class="text-xs font-mono text-muted-foreground">ufabc-parser</p></div></div><div class="not-prose grid grid-cols-1 gap-3 my-6">
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">22.496</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">históricos processados em 2026</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">14.870</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">estudantes diferentes registrados</p></div>
</div></div><div class="not-prose rounded-xl border bg-muted/30 p-6 my-4"><div class="flex items-center gap-4"><img src="/email/recap-2026/c-cronos.png" alt="" class="h-14 w-14 object-contain" /><div><p class="text-lg font-bold leading-tight">Cronos</p><p class="text-xs font-mono text-muted-foreground">UFABCcronos</p></div></div><div class="not-prose grid grid-cols-1 gap-3 my-6">
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">2.243</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">logins com o UFABC Next</p></div>
  <div class="rounded-xl border bg-background p-4"><p class="text-3xl font-bold text-primary">2.832</p><p class="text-[11px] uppercase tracking-widest text-muted-foreground mt-1">novos visitantes em 2026</p></div>
</div></div></div>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">05</p>
<h2 class="text-2xl font-bold mt-0 mb-4">Conectaverso</h2>

<p class="mb-6">O UFABC Conecta, nosso parceiro, usa a API do Parser e a do Next. Entre 18/09 e 24/12 foram <strong>127.893 requisições</strong> ao Parser, cerca de 1.305 por dia, e de julho a dezembro, <strong>26.328 acessos</strong> aos grupos de WhatsApp pelo Next.</p>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">06</p>
<h2 class="text-2xl font-bold mt-0 mb-4">Developer Experience</h2>

<div class="not-prose space-y-3 my-6"><div class="flex gap-4 items-start rounded-xl border p-4"><img src="/email/recap-2026/p-mateus.jpg" alt="Mateus Braga" class="h-12 w-12 rounded-full object-cover" /><div><p class="font-semibold">Mateus Braga</p><p class="text-[15px] text-muted-foreground">DX do monorepo, scripts de desenvolvimento, frontend organizado por feature e testes de volta ao CI.</p></div></div><div class="flex gap-4 items-start rounded-xl border p-4"><img src="/email/recap-2026/p-nicolas.jpg" alt="Nicolas Greco" class="h-12 w-12 rounded-full object-cover" /><div><p class="font-semibold">Nicolas Greco</p><p class="text-[15px] text-muted-foreground">Setup do ambiente de desenvolvimento do Next, estrutura do monorepo e banco local mais fácil.</p></div></div><div class="flex gap-4 items-start rounded-xl border p-4"><img src="/email/recap-2026/p-joabe.jpg" alt="Joabe Varjão" class="h-12 w-12 rounded-full object-cover" /><div><p class="font-semibold">Joabe Varjão</p><p class="text-[15px] text-muted-foreground">Revisão de PR com OpenCode, do Communications ao Parser, ao Next e ao Cronos.</p></div></div></div>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">07</p>
<h2 class="text-2xl font-bold mt-0 mb-4">Semana da Computação</h2>

<p class="mb-6">As palestras da Semana da Computação e a ativação que o time Nexus montou por lá.</p>

<figure class="not-prose my-8">
<div class="flex justify-between text-[11px] uppercase tracking-widest text-muted-foreground mb-1"><span>FIG_7.1</span><span>[ palestra · vídeo ]</span></div>
<div class="rounded-xl border bg-muted/30 p-4 flex justify-center"><img src="/email/recap-2026/palestra.gif" alt="Palestra na Semana da Computação" class="rounded-lg w-full" style="max-width: 400px" /></div>
<figcaption class="text-sm italic text-muted-foreground mt-2">Palestra na Semana da Computação.</figcaption>
</figure>

<div class="not-prose grid md:grid-cols-2 gap-4"><figure class="not-prose my-8">
<div class="flex justify-between text-[11px] uppercase tracking-widest text-muted-foreground mb-1"><span>FIG_7.2</span><span>[ palestra ]</span></div>
<div class="rounded-xl border bg-muted/30 p-4 flex justify-center"><img src="/email/recap-2026/palestra-carreira.jpg" alt="Palestrante no palco com o slide Carreira em Tecnologia" class="rounded-lg w-full" /></div>
<figcaption class="text-sm italic text-muted-foreground mt-2">Palestra “Carreira em Tecnologia: da Graduação a Eng. Software Sênior (Tech Lead)”.</figcaption>
</figure><figure class="not-prose my-8">
<div class="flex justify-between text-[11px] uppercase tracking-widest text-muted-foreground mb-1"><span>FIG_7.3</span><span>[ palestra · vídeo ]</span></div>
<div class="rounded-xl border bg-muted/30 p-4 flex justify-center"><img src="/email/recap-2026/palestra-brian.gif" alt="Brian Andreossi na palestra Os 7 pecados capitais da minha carreira" class="rounded-lg w-full" /></div>
<figcaption class="text-sm italic text-muted-foreground mt-2">“Os 7 pecados capitais da minha carreira”, com Brian Andreossi.</figcaption>
</figure></div>

<figure class="not-prose my-8">
<div class="flex justify-between text-[11px] uppercase tracking-widest text-muted-foreground mb-1"><span>FIG_7.4</span><span>[ ativação nexus ]</span></div>
<div class="rounded-xl border bg-muted/30 p-4 flex justify-center"><img src="/email/recap-2026/ativacao-nexus.jpg" alt="Time Nexus reunido no estande" class="rounded-lg w-full" style="max-width: 400px" /></div>
<figcaption class="text-sm italic text-muted-foreground mt-2">Ativação do time Nexus: faça uma review do Next e concorra a uma camiseta Hack the Future.</figcaption>
</figure>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">08</p>
<h2 class="text-2xl font-bold mt-0 mb-4">O time</h2>

<div class="not-prose grid grid-cols-2 md:grid-cols-3 gap-4 my-6"><div class="text-center"><img src="/email/recap-2026/p-gabriel.jpg" alt="Gabriel Monteiro" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Gabriel Monteiro</p><p class="text-xs text-muted-foreground">Presidente e Fundador</p></div><div class="text-center"><img src="/email/recap-2026/p-joabe.jpg" alt="Joabe Varjão" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Joabe Varjão</p><p class="text-xs text-muted-foreground">Vice-Presidente e Cofundador</p></div><div class="text-center"><img src="/email/recap-2026/p-nicolas.jpg" alt="Nicolas Greco" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Nicolas Greco</p><p class="text-xs text-muted-foreground">Diretor de Comunidade e Tecnologia</p></div><div class="text-center"><img src="/email/recap-2026/p-bruno.jpg" alt="Bruno Pereira" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Bruno Pereira</p><p class="text-xs text-muted-foreground">Diretor de Tecnologia e Produto</p></div><div class="text-center"><img src="/email/recap-2026/p-pedro-tomaz.jpg" alt="Pedro Tomaz" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Pedro Tomaz</p><p class="text-xs text-muted-foreground">Analista de estratégia</p></div><div class="text-center"><img src="/email/recap-2026/p-mateus.jpg" alt="Mateus Braga" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Mateus Braga</p><p class="text-xs text-muted-foreground">Especialista Front-end</p></div><div class="text-center"><img src="/email/recap-2026/p-igor.jpg" alt="Igor Santos" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Igor Santos</p><p class="text-xs text-muted-foreground">Especialista Back-end</p></div><div class="text-center"><img src="/email/recap-2026/p-rafael.jpg" alt="Rafael Evangelista" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Rafael Evangelista</p><p class="text-xs text-muted-foreground">Engenheiro de Software</p></div><div class="text-center"><img src="/email/recap-2026/p-carlos.jpg" alt="Carlos Alencar" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Carlos Alencar</p><p class="text-xs text-muted-foreground">Engenheiro de Software</p></div><div class="text-center"><img src="/email/recap-2026/p-vitor-facioni.jpg" alt="Vitor Facioni" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Vitor Facioni</p><p class="text-xs text-muted-foreground">Engenheiro de Software</p></div><div class="text-center"><img src="/email/recap-2026/p-renan-zago.jpg" alt="Renan Zago" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Renan Zago</p><p class="text-xs text-muted-foreground">Consultor técnico · Frontend</p></div><div class="text-center"><img src="/email/recap-2026/p-brian.jpg" alt="Brian Andreossi" class="h-20 w-20 rounded-full object-cover mx-auto" /><p class="font-semibold mt-2 text-sm">Brian Andreossi</p><p class="text-xs text-muted-foreground">Consultor técnico · Backend</p></div></div>

<p class="not-prose text-xs font-semibold uppercase tracking-[0.18em] text-primary mt-12 mb-1">09</p>
<h2 class="text-2xl font-bold mt-0 mb-4">Momentos</h2>

<div class="not-prose grid grid-cols-2 gap-4 my-6"><figure><img src="/email/recap-2026/f-camiseta-campanha.jpg" alt="Campanha da camiseta Hack the Future" class="rounded-lg w-full aspect-[4/3] object-cover" /><figcaption class="text-xs italic text-muted-foreground mt-1">Fig. 9.1 — Campanha da camiseta Hack the Future</figcaption></figure><figure><img src="/email/recap-2026/f-camiseta-campus.jpg" alt="A camiseta no campus" class="rounded-lg w-full aspect-[4/3] object-cover" /><figcaption class="text-xs italic text-muted-foreground mt-1">Fig. 9.2 — A camiseta no campus</figcaption></figure><figure><img src="/email/recap-2026/f-aws-summit.jpg" alt="AWS Summit São Paulo" class="rounded-lg w-full aspect-[4/3] object-cover" /><figcaption class="text-xs italic text-muted-foreground mt-1">Fig. 9.3 — AWS Summit São Paulo</figcaption></figure><figure><img src="/email/recap-2026/f-churrasco.jpg" alt="Churrasco de confraternização Nexus" class="rounded-lg w-full aspect-[4/3] object-cover" /><figcaption class="text-xs italic text-muted-foreground mt-1">Fig. 9.4 — Churrasco de confraternização Nexus</figcaption></figure><figure><img src="/email/recap-2026/f-palestra-aws.jpg" alt="Palestra com a AWS" class="rounded-lg w-full aspect-[4/3] object-cover" /><figcaption class="text-xs italic text-muted-foreground mt-1">Fig. 9.5 — Palestra com a AWS</figcaption></figure><figure><img src="/email/recap-2026/f-codando-junto.jpg" alt="Codando junto" class="rounded-lg w-full aspect-[4/3] object-cover" /><figcaption class="text-xs italic text-muted-foreground mt-1">Fig. 9.6 — Codando junto</figcaption></figure><figure><img src="/email/recap-2026/f-cubo-itau.jpg" alt="Visita ao Cubo Itaú" class="rounded-lg w-full aspect-[4/3] object-cover" /><figcaption class="text-xs italic text-muted-foreground mt-1">Fig. 9.7 — Visita ao Cubo Itaú</figcaption></figure><figure><img src="/email/recap-2026/f-estande.jpg" alt="Estande do Nexus" class="rounded-lg w-full aspect-[4/3] object-cover" /><figcaption class="text-xs italic text-muted-foreground mt-1">Fig. 9.8 — Estande do Nexus</figcaption></figure></div>

<div class="not-prose rounded-xl bg-primary text-primary-foreground p-8 my-10 text-center"><p class="text-3xl font-bold tracking-tight">OBRIGADO, TIME.</p><p class="mt-3 opacity-90">2027 será um ano de grandes mudanças e ter cada um de vocês presente no dia é o que faz a diferença.</p></div>
`,
    visible: true,
  },
  "my-server-is-down-what-do-i-do": {
    id: "0",
    title: "Mayday, o next caiu! E agora?",
    excerpt:
      "Um guia completo sobre como diagnosticar e resolver problemas de servidor, desde volumes EBS até gerenciamento de filesystem no Linux.",
    image: "/blog/blog-1/wallpaper/resizing-machines.png",
    authors: [
      {
        name: "Gabriel Monteiro",
        avatar: "/members/active/gabriel.jpeg",
        role: "Fundador & CEO",
        bio: "Gabriel é o Fundador e CEO do Nexus. Com paixão por construir ferramentas que capacitam estudantes, Gabriel lidera o time na criação de soluções inovadoras para a comunidade acadêmica.",
        social: {
          twitter: "https://twitter.com/gabrielmonteiro",
          linkedin: "https://www.linkedin.com/in/gabriel-monteiro-rocha7/",
          github: "https://github.com/brMonteiro-G",
        },
        campus: "UFABC Santo André",
        curso: "Ciência da Computação",
        handle: "@gabrielmonteiro",
      },

      {
        name: "Joabe Silva",
        avatar: "/members/active/joabe.jpeg",
        role: "Cofundador & CTO",
        bio: "Joabe é o Cofundador e CTO do Nexus, construindo soluções robustas e escaláveis no servidor. Adora resolver problemas complexos.",
        social: {
          linkedin: "https://www.linkedin.com/in/joabesv/",
          github: "https://github.com/joabesilva",
        },
        campus: "UFABC Santo André",
        curso: "Ciência da Computação",
        handle: "@joabesilva",
      },
      {
        name: "Nicolas Greco",
        avatar: "/members/active/nicolas.jpeg",
        role: "Diretor de Comunidade e Tecnologia",
        bio: "Nicolas é o Diretor de Tecnologia do Nexus, liderando as iniciativas técnicas e garantindo que nossa infraestrutura funcione de forma suave e confiável. É apaixonado por automação e boas práticas.",
        social: {
          linkedin: "https://www.linkedin.com/in/nicolas-greco-160a5b258/",
          github: "https://github.com/grecoww",
        },
        campus: "UFABC Santo André",
        curso: "Ciência da Computação",
        handle: "@nicolasgreco",
      },
    ],
    date: "21 de Dezembro, 2025",
    readTime: "8 min de leitura",
    categories: ["technology", "next"],
    slug: "my-server-is-down-what-do-i-do",
    tags: ["tecnologia", "servidor", "troubleshooting", "devops", "UFABC Next"],
    content: `
<p class="mb-4">
Sexta-feira, 18hrs. Tudo indicava o fim de uma semana tranquila quando, de repente, chega a mensagem:
<strong>“O Next caiu.”</strong> Geralmente não gostamos de fazer deploy às sextas ou em finais de semana, então, se nada havia sido alterado, o que poderia ter acontecido?
</p>

<p class="mb-4">
Como todo engenheiro de software naturalmente cético, a primeira reação foi: entrar na plataforma e conferir com os próprios olhos.
</p>

<img src="/blog/blog-1/content/bad-gateway.jpg" alt="Erro na plataforma"
     class="rounded-lg shadow-md my-6" />

<p class="mb-6">
De fato, havia um problema. O erro retornado era do <strong>nginx</strong>, que, em analogia, funciona como o porteiro da aplicação. Quando ele começa a reclamar, normalmente significa que, como porteiro, sua função de ligar nos apartamentos e liberar a entrada não está funcionando bem, ou seja, a aplicação que ele deveria encaminhar simplesmente não está respondendo ou não está lá. 
</p>

<p class="mb-6">
O estranho é que não tivemos <strong>nenhum</strong> deploy. Se nada mudou no código, o buraco provavelmente era mais embaixo.
</p>

<p class="mb-6">
Outro sintoma deixou tudo ainda mais curioso: não conseguíamos acessar o servidor que estava em produção. Qualquer tentativa de acesso remoto falhava, tanto usando o AWS SSM, um dos serviços da AWS usado para gerenciamento de servidores, quanto pela própria AWS. Era como ter um servidor ligado, mas sem teclado, sem tela e sem resposta. Estávamos literalmente no escuro.
</p>

<p class="mb-6">
Buscamos então pistas nos logs. Logs são, basicamente, o diário da aplicação e da infraestrutura. Analisamos tanto os registros da aplicação quanto os logs do nosso serviço responsável na AWS, o Amazon CloudWatch, mas não encontramos nada conclusivo.
</p>

<p class="mb-6">
Nesse momento, partimos para a estratégia mais antiga da computação: tirar da tomada e ligar de novo. Tentamos primeiro uma abordagem mais suave, reiniciando a máquina. Não funcionou. Bom, fomos um pouco mais primitivos e pensamos, joga fora e começa de novo! Simplesmente criamos uma nova máquina e adicionamos o código lá dentro.
</p>

<p class="mb-6">
Não voltou. Porém, nem tudo estava perdido. Existem momentos em que falhar é mais útil do que acertar de primeira. Paramos para pensar e, trocar o computador é uma forma de garantir que tudo voltará ao estado incial mas e se nem tudo estivesse sendo mesmo trocado?
</p>

<p class="mb-6">
Na arquitetura de sistemas escolhida, usamos um serviço chamado EC2 para hospedar nossa servidor, que depende de uma série de configurações para que o sistema fique pronto para rodar. Imagine que ao ler esse artigo, o seu dispositivo é quase como um Iceberg, repleto de camadas, ele vai desde a interface com o usuário, sistema operacional e por fim a parte física que faz tudo ser possível. Para o EC2 não é diferente, essas camadas, dependem em algum momento de um hardware para armazenar as informações, chamado <strong>EBS</strong>, que funciona como o HD do computador. Nesse componente, podemos encontrar o sistema operacional, arquivos, logs e afins. No nosso caso, esse “HD”, chamado volume,  era do tipo <strong>gp3</strong>, com <strong>8 GB</strong>, que até parece bastante, até que comece a faltar. </p>


<img src="/blog/blog-1/content/sample-arch.png" alt="Arquitetura"
     class="rounded-lg blog-image-shadow my-6" />

<p class="mb-6">
Recriar a instância, deu um pequeno sinal, finalmente conseguimos conectar na máquina através da linha de comando, o que permitiu um diagnóstico mais detalhado. Percebemos então que, o nossos componentes internos estavam sem comunicação, o porteiro, <strong>nginx</strong> não reconhecia nenhum tipo de contato com o sistema responsável por separar os apartamentos, seguindo a nossa analogia. Esse sistema chamado Docker, veja figura 1.2, é importante para o processo de muitas maneiras que não cabem aqui explicar mas o importante é que assim como os demais programas, por quê não tentar reiniciar? Aqui vimos uma falha importante, ao executar o comando  <code>service docker restart</code> não tivemos sucesso, na verdade, os logs indicavam erros bem estranhos.   
 </p>

<img src="/blog/blog-1/content/server-components.png" alt="componentes"
     class="rounded-lg blog-image-shadow  my-6" />

<p class="mb-6">
Decidimos então verificar algo básico: a saúde da máquina. Rodamos comandos como <code>df -h</code> e <code>df -T</code>, que mostram informações importantes sobre os espaços de memória onde o sistema operacional executa, chamados de FileSystems. Como resultado do comando, a maioria parecia normal, exceto um.
</p>

<p class="font-mono bg-gray-800 text-gray-200 px-3 py-2 rounded mb-6">
/dev/nvme0n1p1
</p>

<p class="mb-6">
Esse espaço mostrava 0% de espaço livre, o que foi o primeiro bingo, se não houver memória, nada funciona como deveria. Confirmamos a suspeita de outra forma: o gráfico do AWS CloudWatch mostrava o disco completamente sobrecarregado. A solução parecia óbvia, aumentar o tamanho dessa memória. Aumentamos o volume EBS, que entrou no estado de <em>optimizing</em>, indicando que o redimensionamento estava em andamento.
</p>

<img src="/blog/blog-1/content/cw-metrics.png"
     alt="CloudWatch Disk 100%"
     class="rounded-lg blog-image-shadow my-6" />

<p class="mb-6">
<strong>Obs:</strong> esse tipo de operação não pode ser feita muitas vezes em sequência. Aprendemos isso ao tomar uma pequena indisponibilidade da própria AWS durante os testes 😅
</p>

<img src="/blog/blog-1/content/quota-aws.png" alt="quotas aws"
     class="rounded-lg blog-image-shadow my-6" />

<p class="mb-6">
Após alguns minutos, a AWS concluiu a operação. E então… <strong>BANG</strong>. Ainda não funcionava. Foi nesse momento, entre o dilema de lidar com a frustração das tentativas e a curiosidade de continuar, entendemos o seguinte: no Linux, aumentar o tamanho do disco não significa automaticamente que o sistema passará a usar esse espaço.
</p>

<p class="mb-6">
É como comprar uma gaveta maior, mas continuar usando as mesmas divisões internas. O espaço existe, mas o sistema ainda não sabe disso. Precisávamos informar ao programa responsável, chamado <strong>LVM (Linux Volume Manager)</strong>, que aqueles novos gigabytes agora estavam disponíveis.
</p>

<p class="mb-6">
O comando <code>lsblk</code> nos mostra como o Linux está interpretando discos e suas partições. Para resolver de vez, foi necessário aumentar a gaveta e reorganizar as divisões internas.
</p>

<pre class="rounded-lg shadow-lg p-4 bg-gray-900 text-gray-200 my-6 text-sm">
# Visualiza discos e partições
df -h
df -T
</pre>

<pre class="rounded-lg shadow-lg p-4 bg-gray-900 text-gray-200 my-6 text-sm">
# Expande a partição física
sudo growpart /dev/nvme0n1 1

# Expande o filesystem XFS
sudo xfs_growfs -d /
</pre>

<p class="mb-6">
Após o ajuste do LVM, rodamos novamente o <code>lsblk</code> e finalmente vimos a partição reconhecendo os <strong>20 GB</strong> disponíveis.
</p>

<pre class="rounded-lg shadow-lg p-4 bg-gray-900 text-gray-200 my-6 text-sm">
nvme0n1       259:0    0  20G  0 disk
└─nvme0n1p1   259:1    0  20G  0 part /
</pre>

<p class="mb-6">
Agora sim, havia espaço suficiente. O Docker voltou a subir, a aplicação respondeu e, depois de algumas horas de troubleshooting, vencemos o bug. Hora dos fogos 🎆
</p>

<p class="mb-4">
No post-mortem, o exercício da engenharia de software para entender quais os fatores levaram ao problema, os pontos:
</p>

<ul class="list-disc ml-6 mb-6">
  <li>É importante monitorar não só a aplicação mas também o que está embaixo, sua infraestrutura</li>
  <li>Manter o controle das versões antigas que estão na máquina</li>
  <li>Criar rotinas de limpeza para garantir que apenas o essencial será mantido é importante para evitar problemas futuros</li>
</ul>

<h2 class="text-2xl font-bold mt-10 mb-4">Bonus Tips: NVMe</h2>

<p class="mb-6">
O volume utilizado era do tipo <strong>NVMe (Non-Volatile Memory Express)</strong>, um protocolo moderno de SSD que permite comunicação direta com a CPU, garantindo alto IOPS e baixa latência. Ideal para aplicações de alto desempenho — desde que você dê espaço suficiente para ele respirar.
</p>

<h3 class="text-xl font-semibold mb-4">Referências</h3>

<ul class="list-disc ml-6">
  <li><a href="https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html" class="text-primary hover:underline hover:text-blue-700 transition-colors">AWS — Expanded Volume (Linux)</a></li>
  <li><a href="https://repost.aws/knowledge-center/create-lv-on-ebs-partition" class="text-primary hover:underline hover:text-blue-700 transition-colors">AWS — Create LV on EBS Partition</a></li>
  <li><a href="https://www.quora.com/Why-are-NVMes-faster-than-SSDs-Where-both-are-non-volatile-memory-What-is-the-key-factor-or-reason" class="text-primary hover:underline hover:text-blue-700 transition-colors">Por que NVMe é mais rápido?</a></li>
</ul>

<div class="mt-12 p-6 bg-gradient-to-br from-blue-50/50 to-slate-100/50 dark:from-blue-900/10 dark:to-blue-800/10 rounded-2xl border-2 border-blue-100 dark:border-blue-900">
  <p class="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
    Se você gostaria de <strong>aprender tecnologia a partir de vivências práticas</strong> e <strong>impactar a comunidade acadêmica da Universidade Federal do ABC</strong> no processo. Esse lugar é para você, venha fazer parte do time, <strong>inscrições em breve</strong>!
  </p>
</div>
`,
    visible: true,
  },
  "extension-ufabc-next": {
    id: "1",
    title: "Quero atualizar meus dados no UFABC Next, como faço?",
    excerpt:
      "Um passo a passo para entender o funcionamento da extensão de atualização automática de dados do UFABC Next.",
    image: "/blog/blog-2/wallpaper/image.png",
    authors: [
      {
        name: "Nicolas Greco",
        avatar: "/members/active/nicolas.jpeg",
        role: "Diretor de Comunidade e Tecnologia",
        bio: "Nicolas é o Diretor de Tecnologia do Nexus, liderando as iniciativas técnicas e garantindo que nossa infraestrutura funcione de forma suave e confiável. É apaixonado por automação e boas práticas.",
        social: {
          linkedin: "https://www.linkedin.com/in/nicolas-greco-160a5b258/",
          github: "https://github.com/grecoww",
        },
        // optional fields for metadata
        campus: "UFABC Santo André",
        curso: "Ciência da Computação",
        handle: "@nicolasgreco",
      },
    ],
    date: "1 de Dezembro, 2025",
    readTime: "6 min de leitura",
    categories: ["technology"],
    slug: "extension-ufabc-next",
    tags: ["ufabc-next", "Tecnologia", "Comunidade"],
    content: `<h2>Um conteúdo incrivel vindo por aí</h2>`,
    visible: false,
  },
};

// Helper function to get all posts for listing
export function getAllPosts(): BlogPost[] {
  return Object.values(blogPostsDatabase);
}

export function getVisiblePosts(): BlogPost[] {
  return Object.values(blogPostsDatabase).filter((post) => post.visible);
}

// Helper function to get a single post by slug
export function getPostBySlug(slug: string): BlogPost | null {
  return blogPostsDatabase[slug] || null;
}

// Helper function to get posts by category
export function getPostsByCategory(category: string): BlogPost[] {
  if (category === "all") {
    return getAllPosts();
  }
  return getAllPosts().filter((post) => post.categories.includes(category));
}
