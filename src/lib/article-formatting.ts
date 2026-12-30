import type { Article } from "./articles";
import { ARTICLE_EDITORIAL, type EditorialPlan } from "./article-editorial";

export const ARTICLE_SIGNATURE = "Artigo escrito pelo advogado fundador e especialista Dr. Carlos Javét Braga Bitencourt.";
export const METHODS_TITLE = "Métodos e orientações práticas";
export type ArticleBlockKind = "paragraph" | "heading" | "subheading" | "question" | "item" | "ordered" | "lead" | "signature";
export interface ArticleBlock {
  key: string;
  kind: ArticleBlockKind;
  text: string;
  sourceText: string;
  sourceIndices: number[];
  anchor: string;
  prefix?: string;
  ruleAbove?: boolean;
  opening?: boolean;
  methods?: boolean;
  number?: string;
}

function anchorFor(text: string, index: number) {
  const slug = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `topico-${index + 1}-${slug || "artigo"}`;
}

function kindFor(plan: EditorialPlan, index: number): ArticleBlockKind {
  if (plan.headings.includes(index)) return "heading";
  if (plan.subheadings.includes(index)) return "subheading";
  if (plan.questions?.includes(index)) return "question";
  if (plan.ordered.includes(index)) return "ordered";
  if (plan.items.includes(index)) return "item";
  if (plan.lead?.includes(index)) return "lead";
  return "paragraph";
}

/** Split only at reviewed, verbatim boundaries; every character stays in a source chunk. */
function splitReviewed(text: string, boundaries: [string, string][]) {
  let cursor = 0;
  const positions = boundaries.map(([marker]) => {
    const position = text.indexOf(marker, cursor);
    if (position < 0) throw new Error(`Limite editorial não encontrado: ${marker}`);
    cursor = position + marker.length;
    return position;
  });
  if (positions[0] !== 0) throw new Error("O primeiro limite deve preservar o início do texto");
  return boundaries.map(([, kind], part) => ({
    sourceText: text.slice(positions[part], positions[part + 1] ?? text.length),
    kind: kind as ArticleBlockKind,
  }));
}

function displayText(text: string, kind: ArticleBlockKind) {
  let value = text.trim().replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1");
  if (kind === "heading" || kind === "subheading") value = value.replace(/^#{1,6}\s+/, "").replace(/^(?:\d+[.\-–)]|\d+(?:\.\d+)+\.?)\s+/, "");
  if (kind === "item" || kind === "ordered") value = value.replace(/^[*•]\s+/, "");
  return value;
}

/** The original article catalogue stays unchanged, including all SEO inputs and media. */
export function formatArticle(article: Article): ArticleBlock[] {
  const plan = ARTICLE_EDITORIAL[article.id];
  if (!plan || article.body.length !== plan.length) throw new Error(`Revisar mapa editorial do artigo ${article.id}`);
  const blocks: ArticleBlock[] = [];
  const skipped = new Set<number>();
  for (const range of plan.joins) for (let index = (range[0] ?? 0) + 1; index <= (range[1] ?? -1); index++) skipped.add(index);
  article.body.forEach((paragraph, index) => {
    if (skipped.has(index) || plan.remove?.includes(index) || plan.signatureIndices?.includes(index) || !paragraph.trim()) return;
    const range = plan.joins.find(([start]) => start === index);
    const end = range?.[1] ?? index;
    const indices = Array.from({ length: end - index + 1 }, (_, offset) => index + offset);
    const joined = indices.map((sourceIndex) => article.body[sourceIndex] ?? "").join(" ");
    const boundaries = plan.splits[String(index)];
    const parts = boundaries ? splitReviewed(joined, boundaries) : [{ sourceText: joined, kind: kindFor(plan, index) }];
    parts.forEach(({ sourceText, kind }, part) => {
      const key = boundaries ? `${index}.${part}` : String(index);
      const text = displayText(sourceText, kind);
      const colon = text.indexOf(":");
      const itemPrefix = (kind === "item" || kind === "ordered") && colon > 0 && colon < 80 ? text.slice(0, colon + 1) : undefined;
      const prefix = article.boldPrefixes?.find((candidate) => text.startsWith(candidate)) ?? itemPrefix;
      const inMethods = plan.methods.some(([start, finish]) => index >= (start ?? 0) && index <= (finish ?? -1)) || plan.methodKeys?.includes(key) || false;
      blocks.push({ key, kind, text, sourceText, sourceIndices: indices,
        anchor: anchorFor(sourceText.trim(), index), opening: plan.opening.includes(index), methods: inMethods,
        ...(prefix ? { prefix } : {}),
      });
    });
  });
  const main = blocks.filter((block) => !block.methods && (plan.closingFrom === undefined || (block.sourceIndices[0] ?? 0) < plan.closingFrom));
  const closing = blocks.filter((block) => !block.methods && plan.closingFrom !== undefined && (block.sourceIndices[0] ?? 0) >= plan.closingFrom);
  const methods = blocks.filter((block) => block.methods).map((block) => ({ ...block, kind: block.kind === "heading" ? "subheading" as const : block.kind }));
  if (methods.length > 0) {
    main.push({ key: "methods", kind: "heading", text: METHODS_TITLE, sourceText: "", sourceIndices: [], anchor: "metodos-e-orientacoes-praticas", methods: true });
    main.push(...methods);
  }
  main.push({ key: "signature", kind: "signature", text: ARTICLE_SIGNATURE, sourceText: "", sourceIndices: [], anchor: "autoria", ruleAbove: true });
  if (closing[0]) closing[0].ruleAbove = true;
  const result = [...main, ...closing];
  for (const inserted of [...(plan.insertedHeadings ?? [])].sort((a, b) => b.index - a.index)) {
    const target = result.findIndex((block) => block.sourceIndices[0] === inserted.index);
    if (target < 0) throw new Error(`Título editorial sem parágrafo de referência no artigo ${article.id}`);
    result.splice(target, 0, {
      key: `editorial-${inserted.index}`,
      kind: "heading",
      text: inserted.text,
      sourceText: "",
      sourceIndices: [],
      anchor: anchorFor(inserted.text, inserted.index),
      opening: inserted.opening ?? false,
    });
  }
  let section = 0;
  let subsection = 0;
  result.forEach((block) => {
    if (block.kind === "heading" && !block.opening) { section++; subsection = 0; block.number = `${section}.`; }
    if (block.kind === "subheading") { subsection++; block.number = `${section}.${subsection}`; }
  });
  return result;
}

export function articleTopics(blocks: ArticleBlock[]) {
  return blocks.filter((block) => block.kind === "heading" || block.kind === "subheading" || block.kind === "question");
}
export function blockLabel(block: ArticleBlock) { return block.number ? `${block.number} ${block.text}` : block.text; }
