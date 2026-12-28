import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { REGIONAL_CITIES, REGIONAL_LANDINGS } from "@/lib/regional-landing-catalogue";

/** Acesso organizado às 176 páginas locais, sem duplicar o blog. */
export function RegionalServiceDirectory() {
  return (
    <section className="bg-navy py-20 font-montserrat" aria-labelledby="regional-directory-title">
      <div className="container mx-auto">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 id="regional-directory-title" className="mb-6 font-cinzel text-3xl uppercase leading-tight text-white md:text-4xl">Atendimento jurídico por cidade</h2>
          <p className="text-sm leading-relaxed text-white/70 md:text-base">Encontre orientações sobre o serviço de que precisa na sua cidade. Atendimento online ou presencial, com agendamento, nas unidades de Belo Horizonte e Betim.</p>
        </div>
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REGIONAL_CITIES.map((city) => (
            <details key={city.slug} className="rounded-xl border border-white/15 bg-white/5">
              <summary className="cursor-pointer px-6 py-5 font-cinzel text-lg text-gold-light">{city.name}</summary>
              <nav aria-label={`Serviços jurídicos em ${city.name}`} className="px-6 pb-6">
                <ul className="space-y-3">
                  {REGIONAL_LANDINGS.filter((entry) => entry.city.slug === city.slug).map((entry) => (
                    <li key={entry.path}>
                      <Link to={entry.path} className="flex min-h-11 items-center justify-between gap-4 border-b border-white/10 py-3 text-sm leading-relaxed text-white/80 transition-colors hover:text-gold-light">
                        <span>{entry.title}</span>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-light" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
