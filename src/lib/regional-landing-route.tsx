import { buildSeoHead } from "@/components/SeoHead";
import { RegionalLegalLanding } from "@/components/landing/RegionalLegalLanding";
import { regionalLandingImageSeo } from "@/lib/image-seo";
import { isIndexableRegionalLanding, robotsFor } from "@/lib/indexing-policy";
import { getRegionalEntry } from "@/lib/regional-landing-catalogue";
import { fillCity, REGIONAL_SERVICE_CONTENT } from "@/lib/regional-landing-content";
import { OG_IMAGE } from "@/lib/site-og";

// Opções compartilhadas das 176 rotas da expansão local (uma rota por arquivo).
export function regionalLandingRouteOptions(path: string) {
  const entry = getRegionalEntry(path);
  if (!entry) throw new Error(`Página local não cadastrada: ${path}`);
  const images = regionalLandingImageSeo({ path, service: entry.service.name, city: entry.city.name });
  const description = fillCity(REGIONAL_SERVICE_CONTENT[entry.service.id].description, entry.city.name);
  return {
    head: () => {
      const head = buildSeoHead({
        title: entry.title,
        description,
        canonicalUrl: path,
        city: entry.city.name,
        service: entry.service.name,
        areaServed: `${entry.city.name}, MG`,
        breadcrumbName: entry.title,
        schemaName: entry.title,
        image: OG_IMAGE,
        images,
        robots: robotsFor(isIndexableRegionalLanding(path)),
      });
      return {
        ...head,
        // Only the Google title is shortened; social titles and H1 stay complete.
        meta: head.meta.map((meta) => "title" in meta ? { title: entry.seoTitle } : meta),
      };
    },
    component: () => <RegionalLegalLanding entry={entry} images={images} />,
  };
}
