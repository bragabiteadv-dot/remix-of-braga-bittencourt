import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Calendar, Clock, Link2, Share2, ArrowLeft, ImageIcon, Search, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { ARTICLES, getArticleById, getArticleBySlug, type Article } from "@/lib/articles";
import { HistorySection } from "@/components/sections/HistorySection";
import { Testimonials } from "@/components/sections/Testimonials";
import { GlobalReach } from "@/components/sections/GlobalReach";
import { WhatsAppCta, whatsappArticleLink } from "@/components/ui/whatsapp-cta";
import { buildSeo } from "@/lib/seo";
import { articleSchemas, articleSeoDescription, articleSeoTitle } from "@/lib/article-seo";
import { articleImageSeo, pageImagesSchema } from "@/lib/image-seo";
import { OG_IMAGE } from "@/lib/site-og";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/artigos/$slug")({
  component: ArticlePage,
  loader: ({ params }) => {
    const article = getArticleBySlug(params.slug);
    if (!article) {
      const byId = getArticleById(params.slug);
      if (byId) throw redirect({ to: "/artigos/$slug", params: { slug: byId.slug }, statusCode: 301 });
      throw notFound();
    }
    return { article };
  },
  head: ({ loaderData, params }) => {
    const a = loaderData?.article as Article | undefined;
    if (!a) {
      return buildSeo({
        path: `/artigos/${params.slug}`,
        title: "Artigo não encontrado | Braga Bitencourt Advogados",
        description: "O artigo solicitado não está disponível.",
        image: OG_IMAGE,
        noindex: true,
      });
    }
    return buildSeo({
      path: `/artigos/${a.slug}`,
      title: articleSeoTitle(a),
      description: articleSeoDescription(a),
      type: "article",
      image: a.image || OG_IMAGE,
      schema: [
        ...articleSchemas(a),
        pageImagesSchema(articleImageSeo(a), { name: articleSeoTitle(a), description: articleSeoDescription(a) }),
      ],
    });
  },

});

type ArticleSection = {
  id: string;
  index: number;
  title: string;
  level: 2 | 3;
};

const DIVORCE_ARTICLE_ID = "1";
const INVENTORY_ARTICLE_ID = "2";
const GUARDA_ARTICLE_ID = "3";
const PARTILHA_ARTICLE_ID = "4";
const ALIENACAO_ARTICLE_ID = "5";

const DIVORCE_SUBHEADINGS = new Set([
  "O Casamento e o Divórcio",
  "A União Estável e sua Dissolução",
  "Namoro Qualificado não é União Estável",
  "Comunhão Parcial de Bens (A Regra Geral do Brasil)",
  "Separação Total de Bens (Convencional)",
  "Separação Obrigatória de Bens (Imposta por Lei)",
  "Comunhão Universal de Bens",
  "O Divórcio e a Dissolução em Cartório (Extrajudicial)",
  "O Divórcio e a Dissolução na Justiça (Via Judicial)",
  "DIREITO SOCIETÁRIO NO DIVÓRCIO:",
  "Como se Calcula esse Valor? (A Apuração de Haveres)",
  "Blindagem Contra a Ocultação de Bens",
  "Guarda Compartilhada não é Guarda Alternada",
  "Pensão Alimentícia de Alto Padrão",
  "Pensão para o Ex-Cônjuge: Alimentos Compensatórios e Transitórios",
  "Divisão Perfeita de Meação: Sem Impostos",
  "A Divisão Desigual e o Excesso de Meação",
  "Imposto de Renda e o Ganho de Capital",
  "Documentação Pessoal das Partes e dos Filhos",
  "Documentação dos Bens Imóveis",
  "Documentação das Empresas e Negócios",
  "Documentação Financeira e Bens Móveis",
]);

const INVENTORY_SUBHEADINGS = new Set([
  "Diferença Fundamental entre Meação e Herança",
  "3.1. O Inventário Extrajudicial em Cartório de Notas",
  "3.2. O Inventário Judicial",
  "A Ordem Legal de Preferência",
  "Obrigações e Riscos da Inventariança",
  "Espécies Ordinárias de Testamento",
  "A Questão da Doação Inoficiosa e da Colação",
  "6.1. O ITCMD (Imposto sobre Transmissão Causa Mortis e Doação)",
  "6.2. Ganho de Capital no Imposto de Renda (IRPF)",
  "O Status de Sócio e a Liquidação da Quota (Artigo 1.028 do Código Civil)",
  "A Gestão Temporária do Espólio Empresarial",
  "A Pluralidade de Juízos na Sucessão Internacional",
  "A Sucessão de Criptoativos e Chaves Privadas",
  "Documentação da Pessoa Falecida (De Cujus)",
  "Documentação dos Herdeiros e do Cônjuge/Companheiro Sobrevivente",
  "Documentação dos Bens Imóveis",
  "Documentação das Empresas e Participações Societárias",
  "Documentação dos Bens Móveis e Ativos Financeiros",
]);

// Parágrafos que devem permanecer em texto normal, mesmo terminando com dois-pontos.
const PLAIN_BODY_PARAGRAPHS = new Set([
  "Existem, essencialmente, duas frentes de atuação:",
  "A necessidade surge em três cenários comuns:",
]);

function articleHeadingLevel(article: Article, text: string, index: number): 2 | 3 | null {
  if (PLAIN_BODY_PARAGRAPHS.has(text.trim())) return null;
  if (article.headingParagraphs?.includes(text.trim())) return 2;
  if (article.bulletParagraphs?.includes(text.trim())) return null;
  if (article.id === INVENTORY_ARTICLE_ID) {
    const numberedTitle = text.replace(/^\d+\.\s+/, "");
    if (/^\d+\.\s+/.test(text) && numberedTitle === numberedTitle.toLocaleUpperCase("pt-BR")) return 2;
    if (INVENTORY_SUBHEADINGS.has(text) || /^\d+\.\s+.+\?$/.test(text)) return 3;
    return null;
  }
  if (article.id !== DIVORCE_ARTICLE_ID) return isSectionTitle(text, index) ? 2 : null;
  const numberedTitle = text.replace(/^\d+\.\s+/, "");
  if (index === 0 || (/^\d+\.\s+/.test(text) && numberedTitle === numberedTitle.toLocaleUpperCase("pt-BR"))) return 2;
  if (DIVORCE_SUBHEADINGS.has(text) || /^\d+\.\s+.+\?$/.test(text)) return 3;
  return null;
}

function isSectionTitle(text: string, index: number) {
  if (index === 0 || text.length > 110) return false;
  const value = text.trim();
  // Parágrafos vazios ou só com quebra de linha não viram título (nem linha separadora).
  if (!value) return false;
  if (/^\d+[.\-–)]?\s/.test(value)) return true;
  if (value.endsWith("?")) return true;
  if (value.endsWith(":")) return true;
  if (/[.!]$/.test(value)) return false;
  const words = value.split(/\s+/);
  return words.length <= 12;
}

function sectionId(title: string, index: number) {
  const slug = title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `topico-${index + 1}-${slug || "artigo"}`;
}

function ArticlePage() {
  const { article } = Route.useLoaderData() as { article: Article };
  const images = useMemo(() => articleImageSeo(article), [article]);
  const [copied, setCopied] = useState(false);
  const [topicQuery, setTopicQuery] = useState("");
  const [topicsExpanded, setTopicsExpanded] = useState(false);

  const sections = useMemo<ArticleSection[]>(
    () =>
      article.body.flatMap((text, index) =>
        articleHeadingLevel(article, text, index)
          ? [{ id: sectionId(text, index), index, title: text, level: articleHeadingLevel(article, text, index) as 2 | 3 }]
          : [],
      ),
    [article],
  );
  const filteredSections = sections.filter((section) =>
    section.title.toLocaleLowerCase("pt-BR").includes(topicQuery.trim().toLocaleLowerCase("pt-BR")),
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* noop */ }
  };

  const handleShare = async () => {
    const nav = navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
    if (typeof nav !== "undefined" && nav.share) {
      try {
        await nav.share({ title: article.title, text: article.excerpt, url: window.location.href });
      } catch { /* noop */ }
    } else {
      handleCopy();
    }
  };

  const related = ARTICLES.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3);

  return (
    <>
      <div className="pt-28 pb-24 bg-gradient-to-b from-white via-white to-[#f5eee0] min-h-screen">
        <div className="container mx-auto">
          <Link
            to="/artigos"
            className="inline-flex items-center gap-2 text-navy/60 hover:text-navy text-xs font-montserrat uppercase tracking-[0.2em] mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> Voltar para artigos
          </Link>

          <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
            <header className="lg:col-start-2">
              <div className="relative rounded-2xl overflow-hidden aspect-square mb-8 shadow-[0_20px_50px_-25px_rgba(40,54,80,0.35)]">
                {article.image ? (
                  <img src={article.image} alt={images.alt("cover") || article.imageAlt || article.title} width={900} height={900} fetchPriority="high" decoding="async" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#f5eee0] via-[#faf6ed] to-[#e8dcc4] flex flex-col items-center justify-center gap-3">
                    <div className="w-20 h-20 rounded-full bg-white/60 backdrop-blur flex items-center justify-center">
                      <ImageIcon size={32} className="text-gold-light" />
                    </div>
                    <p className="text-navy/70 text-xs uppercase tracking-[0.3em] font-montserrat">Imagem em breve</p>
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-gold-gradient text-navy text-[10px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full font-montserrat">
                  {article.category}
                </div>
              </div>

              <h1 className="text-navy font-cinzel text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 pb-8 border-b border-navy/10">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-navy/10 text-navy/70 text-xs font-montserrat">
                  <Calendar size={14} className="text-gold-light" />
                  Publicado em: {article.date}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-navy/10 text-navy/70 text-xs font-montserrat">
                  <Clock size={14} className="text-gold-light" />
                  {article.readingTime}
                </span>
                <div className="hidden sm:block flex-1" />
                <Button variant="outline" size="sm" onClick={handleCopy} className="rounded-full border-navy/10 text-navy/80 hover:border-gold-light">
                  <Link2 size={14} /> {copied ? "Link copiado" : "Copiar link"}
                </Button>
                <Button variant="outline" size="sm" onClick={handleShare} className="rounded-full border-navy/10 text-navy/80 hover:border-gold-light">
                  <Share2 size={14} /> Compartilhar
                </Button>
              </div>
            </header>

            <aside className="h-full lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-stretch">
              <div className="space-y-5 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)]">
                <div className="bg-white rounded-xl shadow-[0_10px_40px_-15px_rgba(40,54,80,0.15)] border border-navy/10 p-4">
                <div className="flex items-center justify-between gap-3 border-b border-navy/10 pb-2">
                  <h2 className="text-xs font-montserrat font-bold uppercase text-navy">Sumário</h2>
                  <span className="text-[10px] font-montserrat font-semibold text-navy/70">{sections.length} tópicos</span>
                </div>
                <label className="relative mt-3 block">
                  <span className="sr-only">Buscar tópico</span>
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/70" size={15} />
                  <input
                    value={topicQuery}
                    onChange={(event) => setTopicQuery(event.target.value)}
                    placeholder="Buscar tópico..."
                    className="h-10 w-full rounded-lg border border-navy/10 bg-white pl-9 pr-3 text-xs text-navy outline-none transition focus:border-gold-light"
                  />
                </label>
                <nav
                  aria-label="Tópicos do artigo"
                  className={`mt-2 space-y-1.5 overflow-y-auto pr-1 transition-[max-height] ${topicsExpanded ? "max-h-[430px]" : "max-h-52"}`}
                >
                  {filteredSections.length > 0 ? filteredSections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`block rounded-lg border border-navy/10 py-2.5 text-xs leading-snug text-navy/80 transition hover:border-gold-light hover:bg-[#f7f2e7] ${section.level === 3 ? "ml-3 px-3" : "px-3 font-semibold"}`}
                    >
                      {section.title}
                    </a>
                  )) : (
                    <p className="px-2 py-4 text-center text-xs text-navy/70">Nenhum tópico encontrado.</p>
                  )}
                </nav>
                {sections.length > 4 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setTopicsExpanded((current) => !current)}
                    className="mt-2 w-full text-xs text-navy"
                  >
                    {topicsExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    {topicsExpanded ? "Mostrar menos" : "Mostrar mais"}
                  </Button>
                )}
                </div>

                <a
                  href={whatsappArticleLink(article.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl p-4 bg-[#e8dcc4] border border-[#c5a880]/40 hover:brightness-105 transition"
                >
                  <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-[#c5a880]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-navy font-montserrat font-semibold text-sm">Atendimento no WhatsApp</p>
                    <p className="flex items-center gap-1.5 text-navy/70 text-xs font-montserrat mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      Clique e fale com a equipe
                    </p>
                  </div>
                </a>
              </div>
            </aside>

            <article className="min-w-0 lg:col-start-2">
              <div className="text-navy/85 font-montserrat text-[15px] md:text-base leading-relaxed">
                {article.body.map((paragraph, index) => {
                  // Parágrafos só com quebra de linha não renderizam: sem linha nem espaço fantasma.
                  if (!paragraph.trim()) return null;
                  const section = sections.find((item) => item.index === index);
                  if (section) {
                    return section.level === 2 ? (
                      <h2 key={section.id} id={section.id} className={`scroll-mt-28 ${index === 0 && (article.id === DIVORCE_ARTICLE_ID || article.id === GUARDA_ARTICLE_ID || article.id === PARTILHA_ARTICLE_ID || article.id === ALIENACAO_ARTICLE_ID) ? "pt-0" : "border-t border-navy/10 pt-7"} mt-8 mb-3 text-xl md:text-2xl font-montserrat font-bold text-navy first:mt-0`}>
                        {paragraph}
                      </h2>
                    ) : (
                      <h3 key={section.id} id={section.id} className="scroll-mt-28 mt-7 mb-3 text-lg md:text-xl font-montserrat font-bold text-navy">
                        {paragraph}
                      </h3>
                    );
                  }
                  if (article.bulletParagraphs?.includes(paragraph.trim())) {
                    return (
                      <p key={index} className="mb-5 flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                        {paragraph}
                      </p>
                    );
                  }
                  const boldPrefix = article.boldPrefixes?.find((prefix) => paragraph.startsWith(prefix));
                  // Parágrafos listados em ruleAboveParagraphs ganham uma linha separadora logo acima.
                  const ruleAbove = article.ruleAboveParagraphs?.includes(paragraph.trim()) ?? false;
                  return (
                    <p key={index} className={`mb-5 ${ruleAbove ? "border-t border-navy/10 pt-6" : ""}`}>
                      {boldPrefix ? (
                        <>
                          <strong className="font-bold">{boldPrefix}</strong>
                          {paragraph.slice(boldPrefix.length)}
                        </>
                      ) : article.boldParagraphs?.includes(paragraph) ? (
                        <strong className="font-bold">{paragraph}</strong>
                      ) : (
                        paragraph
                      )}
                    </p>
                  );
                })}
              </div>

              {/* Bottom CTA */}
              <div className="mt-16 p-8 md:p-10 rounded-2xl bg-navy text-center">
                <h2 className="text-white font-cinzel text-2xl md:text-3xl mb-3">
                  Precisa de orientação sobre este tema?
                </h2>
                <p className="text-white/80 font-montserrat text-sm md:text-base mb-6 max-w-xl mx-auto">
                  Nossa equipe está pronta para analisar seu caso com sigilo absoluto e propor a melhor estratégia jurídica.
                </p>
                <WhatsAppCta className="inline-flex" href={whatsappArticleLink(article.title)} />
              </div>

              {/* Related */}
              {related.length > 0 && (
                <div className="mt-16">
                  <h2 className="text-navy font-cinzel text-2xl md:text-3xl mb-8">
                    Continue lendo
                  </h2>
                  <div className="grid gap-6 md:grid-cols-2">
                    {related.map((r) => (
                      <Link
                        key={r.id}
                        to="/artigos/$slug"
                        params={{ slug: r.slug }}
                        className="group bg-white rounded-xl overflow-hidden border border-navy/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
                      >
                        <div className="aspect-square overflow-hidden bg-gradient-to-br from-[#f5eee0] to-[#e8dcc4] flex items-center justify-center">
                          {r.image ? (
                            <img src={r.image} alt={r.title} width={600} height={600} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                          ) : (
                            <ImageIcon size={28} className="text-gold-light/70" />
                          )}
                        </div>
                        <div className="p-5">
                          <p className="text-[10px] uppercase tracking-widest text-gold-light font-montserrat font-semibold mb-2">
                            {r.category}
                          </p>
                          <h3 className="text-navy font-cinzel text-base leading-snug line-clamp-3">
                            {r.title}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </div>
        </div>
      </div>

      <HistorySection imageAlt={images.alt("history")} />
      <Testimonials />
      <GlobalReach />
    </>
  );
}
