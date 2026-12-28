/**
 * EXPANSÃO LOCAL 2026 — 16 serviços × 11 cidades (176 páginas exatas do Word).
 * Catálogo leve (nomes, URLs e títulos): usado por rotas, WhatsApp e SEO.
 * O conteúdo jurídico de cada serviço fica em regional-landing-content.ts.
 */

export const REGIONAL_CITIES = [
  { slug: "divinopolis", name: "Divinópolis" },
  { slug: "itauna", name: "Itaúna" },
  { slug: "para-de-minas", name: "Pará de Minas" },
  { slug: "lagoa-santa", name: "Lagoa Santa" },
  { slug: "vespasiano", name: "Vespasiano" },
  { slug: "pedro-leopoldo", name: "Pedro Leopoldo" },
  { slug: "sete-lagoas", name: "Sete Lagoas" },
  { slug: "brumadinho", name: "Brumadinho" },
  { slug: "itabira", name: "Itabira" },
  { slug: "governador-valadares", name: "Governador Valadares" },
  { slug: "ipatinga", name: "Ipatinga" },
] as const;

export type RegionalCity = (typeof REGIONAL_CITIES)[number];

export const REGIONAL_SERVICES = [
  { id: "divorcio", slug: "divorcio", name: "Divórcio", seoName: "Advogado de Divórcio" },
  { id: "divorcio-extrajudicial", slug: "divorcio-extrajudicial", name: "Divórcio Extrajudicial", seoName: "Divórcio Extrajudicial" },
  { id: "familia", slug: "familia", name: "Família", seoName: "Advogado de Família" },
  { id: "uniao-estavel", slug: "reconhecimento-dissolucao-uniao-estavel", name: "Reconhecimento e Dissolução de União Estável", seoName: "Advogado de União Estável" },
  { id: "contrato-namoro", slug: "contrato-namoro", name: "Contrato de Namoro", seoName: "Contrato de Namoro" },
  { id: "regime-bens", slug: "mudanca-regime-bens-casamento", name: "Mudança de Regime de Bens no Casamento", seoName: "Mudança de Regime de Bens" },
  { id: "pensao", slug: "pensao-alimenticia", name: "Pensão Alimentícia", seoName: "Advogado de Pensão Alimentícia" },
  { id: "fixacao-pensao", slug: "fixacao-pensao", name: "Fixação de Pensão Alimentícia", seoName: "Fixação de Pensão" },
  { id: "revisao-pensao", slug: "revisao-pensao", name: "Revisão de Pensão Alimentícia", seoName: "Revisão de Pensão" },
  { id: "execucao-pensao", slug: "execucao-pensao", name: "Execução de Pensão Alimentícia", seoName: "Execução de Pensão" },
  { id: "exoneracao-pensao", slug: "exoneracao-pensao", name: "Exoneração de Pensão Alimentícia", seoName: "Exoneração de Pensão" },
  { id: "guarda", slug: "guarda", name: "Guarda", seoName: "Advogado de Guarda de Filhos" },
  { id: "guarda-compartilhada", slug: "guarda-compartilhada", name: "Guarda Compartilhada", seoName: "Guarda Compartilhada" },
  { id: "paternidade", slug: "reconhecimento-investigacao-negatoria-paternidade", name: "Reconhecimento, Investigação e Negatória de Paternidade", seoName: "Advogado de Paternidade" },
  { id: "inventario", slug: "inventario", name: "Inventário", seoName: "Advogado de Inventário" },
  { id: "curatela", slug: "curatela", name: "Curatela", seoName: "Advogado de Curatela" },
] as const;

export type RegionalService = (typeof REGIONAL_SERVICES)[number];
export type RegionalServiceId = RegionalService["id"];

export interface RegionalLandingEntry {
  path: string;
  /** H1 exato do Word. */
  title: string;
  /** <title> próprio, com até 60 caracteres. */
  seoTitle: string;
  service: RegionalService;
  city: RegionalCity;
}

const BRAND = " | Braga Bitencourt";

function seoTitleFor(service: RegionalService, city: RegionalCity) {
  const base = `${service.seoName} em ${city.name}`;
  if (base.length + BRAND.length <= 60) return base + BRAND;
  if (base.length <= 60) return base;
  return `${service.seoName.replace(/^Advogado de /, "")} em ${city.name}`;
}

export function regionalPath(service: RegionalService, city: RegionalCity) {
  return `/advogado-${service.slug}-${city.slug}`;
}

// Ordem do Word: cidade por cidade, 16 serviços cada.
export const REGIONAL_LANDINGS: readonly RegionalLandingEntry[] = REGIONAL_CITIES.flatMap((city) =>
  REGIONAL_SERVICES.map((service) => ({
    path: regionalPath(service, city),
    title: `Advogado de ${service.name} em ${city.name}`,
    seoTitle: seoTitleFor(service, city),
    service,
    city,
  })),
);

const BY_PATH = new Map(REGIONAL_LANDINGS.map((entry) => [entry.path, entry]));

export function getRegionalEntry(path: string): RegionalLandingEntry | undefined {
  return BY_PATH.get(path);
}

export function regionalEntryFor(serviceId: RegionalServiceId, citySlug: string): RegionalLandingEntry | undefined {
  return REGIONAL_LANDINGS.find((entry) => entry.service.id === serviceId && entry.city.slug === citySlug);
}

/** Mensagem exata pedida pelo escritório para os botões de contato desta expansão. */
export function regionalContactMessage(title: string) {
  return `Olá! Acessei a página de ${title} – Braga Bitencourt Advogados e gostaria de falar com um especialista.`;
}
