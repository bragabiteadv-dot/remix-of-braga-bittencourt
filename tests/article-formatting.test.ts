import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { ARTICLES, type Article } from "../src/lib/articles";
import { ARTICLE_EDITORIAL } from "../src/lib/article-editorial";
import { formatArticle, articleTopics, ARTICLE_SIGNATURE, METHODS_TITLE } from "../src/lib/article-formatting";
import { articleSchemas, articleSeoTitle, articleSeoDescription } from "../src/lib/article-seo";
import baseline from "./fixtures/article-formatting-baseline.json";
const compact = (value: string) => value.replace(/\s/g, "");

// Compare each reviewed source group, not only word counts: a missing or reordered phrase fails.
describe("padronização dos artigos — conteúdo e otimização preservados", () => {
  test("mantém os 33 artigos, sua ordem e todos os arquivos protegidos", () => {
    expect(ARTICLES).toHaveLength(33);
    expect(ARTICLES.map((a) => a.id)).toEqual(baseline.articles.map((a) => a.id));
    for (const [path, hash] of Object.entries(baseline.files)) {
      expect(createHash("sha256").update(readFileSync(path)).digest("hex")).toBe(hash);
    }
  });
  for (const article of ARTICLES) {
    test(`${article.id}: conserva integralmente cada frase, exceto remoções autorizadas`, () => {
      const plan = ARTICLE_EDITORIAL[article.id]!;
      const blocks = formatArticle(article);
      const groups = new Map<string, string>();
      const indices = new Set<number>();
      for (const block of blocks.filter((block) => block.sourceIndices.length > 0).sort((a, b) => Number(a.key.split(".")[0]) - Number(b.key.split(".")[0]) || Number(a.key.split(".")[1] ?? 0) - Number(b.key.split(".")[1] ?? 0))) {
        const key = block.sourceIndices.join(",");
        groups.set(key, (groups.get(key) ?? "") + block.sourceText);
        for (const index of block.sourceIndices) indices.add(index);
      }
      for (const [key, source] of groups) {
        expect(compact(source)).toBe(compact(key.split(",").map(Number).map((index) => article.body[index]).join(" ")));
      }
      article.body.forEach((text, index) => {
        if (!text.trim() || plan.remove?.includes(index) || plan.signatureIndices?.includes(index)) return;
        expect(indices.has(index)).toBe(true);
      });
      for (const block of blocks.filter((block) => block.sourceIndices.length > 0)) {
        let original = block.sourceText.trim();
        if (block.kind === "heading" || block.kind === "subheading") original = original.replace(/^#{1,6}\s+/, "").replace(/^(?:\d+[.\-–)]|\d+(?:\.\d+)+\.?)\s+/, "");
        if (block.kind === "item" || block.kind === "ordered") original = original.replace(/^[*•]\s+/, "");
        expect(compact(block.text)).toBe(compact(original));
      }
      expect(plan.remove ?? []).toEqual(article.id === "17" ? [28] : article.id === "33" ? [25] : []);
      for (const removed of plan.remove ?? []) expect(article.body[removed]).toStartWith("### Extracted images");
      for (const signature of plan.signatureIndices ?? []) expect(article.body[signature]).toStartWith("Artigo escrito");
      const text = blocks.map((block) => block.text).join("\n");
      expect(text).not.toContain("parsed-documents://");
      expect(text).not.toContain("Extracted images");
      expect(text).not.toContain("Fernanda");
      expect(blocks.filter((block) => block.kind === "signature").map((block) => block.text)).toEqual([ARTICLE_SIGNATURE]);
    });
    test(`${article.id}: mantém metadados, imagens e informações de busca`, () => {
      const expected = baseline.articles.find((a) => a.id === article.id)!;
      for (const key of ["id", "slug", "title", "category", "date", "readingTime", "excerpt", "image", "imageAlt"] as const) expect(article[key]).toEqual(expected[key]);
      expect(articleSeoTitle(article)).toBe(expected.seoTitle);
      expect(articleSeoDescription(article)).toBe(expected.seoDescription);
      expect(articleSchemas(article)).toEqual(expected.schemas);
    });
    test(`${article.id}: Sumário e métodos contêm apenas blocos aprovados`, () => {
      const blocks = formatArticle(article);
      const topics = articleTopics(blocks);
      expect(new Set(topics.map((topic) => topic.anchor)).size).toBe(topics.length);
      expect(topics.some((topic) => topic.kind === "signature" || topic.kind === "item" || topic.kind === "paragraph")).toBe(false);
      const methods = blocks.findIndex((block) => block.text === METHODS_TITLE);
      const signature = blocks.findIndex((block) => block.kind === "signature");
      const hasMethods = blocks.some((block) => block.methods && block.sourceIndices.length > 0);
      expect(methods >= 0).toBe(hasMethods);
      if (hasMethods) expect(methods).toBeLessThan(signature);
    });
  }
  test("não confunde dados numéricos com numeração editorial", () => {
    const article = ARTICLES.find((a) => a.id === "32")!;
    expect(formatArticle(article).find((block) => block.key === "22")?.text).toBe("18 Anos de Expertise em Direito de Família");
  });
  test("preserva os ajustes de Passaporte e os fatores de Guarda", () => {
    const passport = formatArticle(ARTICLES.find((a) => a.id === "20")!);
    for (const text of ["Existem, essencialmente, duas frentes de atuação:", "A necessidade surge em três cenários comuns:"]) expect(passport.find((block) => block.text === text)?.kind).toBe("paragraph");
    expect(passport.find((block) => block.key === "6")?.prefix).toBe("Para Emissão de Passaporte:");
    const custody = formatArticle(ARTICLES.find((a) => a.id === "3")!);
    for (const text of ["Equilíbrio", "Possibilidades de cada pai", "Necessidade dos filhos"]) {
      const block = custody.find((block) => block.text === text);
      expect(block?.kind).toBe("item"); expect(block?.prefix).toBeUndefined();
    }
  });
  test("insere títulos editoriais sem transformar o texto original em títulos", () => {
    for (const [id, count] of [["25", 3], ["28", 5]] as const) {
      const article = ARTICLES.find((a) => a.id === id)!;
      const blocks = formatArticle(article);
      const inserted = blocks.filter((block) => block.key.startsWith("editorial-"));
      expect(inserted).toHaveLength(count);
      expect(inserted.every((block) => block.kind === "heading" && block.sourceIndices.length === 0)).toBe(true);
      expect(blocks[0]?.key).toBe("editorial-0");
    }
  });
  test("um artigo alterado exige revisão do mapa em vez de cortar frases silenciosamente", () => {
    const article = ARTICLES[0]!;
    expect(() => formatArticle({ ...article, body: [...article.body, "Novo conteúdo"] } as Article)).toThrow("Revisar mapa editorial");
  });
});
