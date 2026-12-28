import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { REGIONAL_CITIES, REGIONAL_LANDINGS, REGIONAL_SERVICES, getRegionalEntry, regionalContactMessage } from "../src/lib/regional-landing-catalogue";
import { REGIONAL_SERVICE_CONTENT, fillCity } from "../src/lib/regional-landing-content";
import { isIndexableRegionalLanding, robotsFor } from "../src/lib/indexing-policy";
import { whatsappMessage, whatsappPageLink } from "../src/lib/whatsapp";
import { ARTICLES } from "../src/lib/articles";

describe("expansão local aprovada", () => {
  test("mantém as 176 URLs: 16 serviços × 11 cidades", () => {
    expect(REGIONAL_CITIES).toHaveLength(11);
    expect(REGIONAL_SERVICES).toHaveLength(16);
    expect(REGIONAL_LANDINGS).toHaveLength(176);
    expect(new Set(REGIONAL_LANDINGS.map((entry) => entry.path)).size).toBe(176);
    for (const city of REGIONAL_CITIES) expect(REGIONAL_LANDINGS.filter((entry) => entry.city.slug === city.slug)).toHaveLength(16);
    expect(REGIONAL_LANDINGS[0]?.path).toBe("/advogado-divorcio-divinopolis");
    expect(REGIONAL_LANDINGS[175]?.path).toBe("/advogado-curatela-ipatinga");
  });
  test("cada URL tem arquivo de rota individual e H1 completo do Word", () => {
    const files = readdirSync("src/routes");
    for (const entry of REGIONAL_LANDINGS) {
      const file = `_regional-${entry.city.slug}.${entry.path.slice(1)}.tsx`;
      expect(files.includes(file)).toBe(true);
      expect(readFileSync(`src/routes/${file}`, "utf8")).toContain(`regionalLandingRouteOptions("${entry.path}")`);
      expect(entry.title).toBe(`Advogado de ${entry.service.name} em ${entry.city.name}`);
      expect(entry.seoTitle.length).toBeLessThanOrEqual(60);
    }
  });
  test("não aceita cidades ou serviços fora das 176 combinações", () => {
    expect(getRegionalEntry("/advogado-curatela-cidade-inexistente")).toBeUndefined();
    expect(getRegionalEntry("/advogado-inventario-contagem")).toBeUndefined();
    expect(isIndexableRegionalLanding("/advogado-curatela-cidade-inexistente")).toBe(false);
  });
  test("WhatsApp usa a frase exata e o H1 inteiro nas 176 páginas", () => {
    for (const entry of REGIONAL_LANDINGS) {
      const expected = `Olá! Acessei a página de ${entry.title} – Braga Bitencourt Advogados e gostaria de falar com um especialista.`;
      expect(regionalContactMessage(entry.title)).toBe(expected);
      expect(whatsappMessage(entry.path)).toBe(expected);
      expect(whatsappMessage(entry.path + "/")).toBe(expected);
      const url = new URL(whatsappPageLink(entry.path));
      expect(url.searchParams.get("text")).toBe(expected);
      expect(url.pathname).toBe("/5531980260880");
    }
  });
  test("preserva a frase antiga fora da expansão", () => {
    expect(whatsappMessage("/advogado-inventario-contagem")).toBe("Olá! Acessei sua página ADVOGADO DE INVENTÁRIO EM CONTAGEM e gostaria de falar com um especialista!");
    expect(whatsappMessage("/artigos/pensao-alimenticia")).toBe("Olá! Acessei seu artigo de Pensão Alimentícia e gostaria de falar com um especialista!");
  });
  test("as 176 URLs são indexáveis conforme a decisão aprovada", () => {
    for (const entry of REGIONAL_LANDINGS) {
      expect(isIndexableRegionalLanding(entry.path)).toBe(true);
      expect(robotsFor(isIndexableRegionalLanding(entry.path))).toBe("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    }
  });
  test("documentos e situações são distintos para cada serviço; links resolvem", () => {
    const articles = new Set(ARTICLES.map((article) => article.slug));
    for (const service of REGIONAL_SERVICES) {
      const content = REGIONAL_SERVICE_CONTENT[service.id];
      expect(content.documents).toHaveLength(4);
      expect(content.situations).toHaveLength(6);
      expect(content.faq).toHaveLength(6);
      for (const [slug] of content.articles) expect(articles.has(slug)).toBe(true);
      for (const id of content.related) expect(REGIONAL_SERVICES.some((target) => target.id === id)).toBe(true);
      for (const city of REGIONAL_CITIES) expect(fillCity(content.intro, city.name)).toContain(city.name);
    }
    expect(new Set(REGIONAL_SERVICES.map((service) => JSON.stringify(REGIONAL_SERVICE_CONTENT[service.id].documents))).size).toBe(16);
  });
});
