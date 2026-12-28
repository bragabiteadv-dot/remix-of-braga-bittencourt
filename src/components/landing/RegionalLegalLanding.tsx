import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  Baby, Building2, Calendar, Coins, Facebook, FileSignature, Gem, Globe, Heart, Home, Instagram,
  Landmark, Mail, MapPin, Phone, Scale, Search, Shield, TreeDeciduous, Users,
} from "lucide-react";

import { HeroVideoBackground } from "@/components/sections/HeroVideoBackground";
import { GlobalReach } from "@/components/sections/GlobalReach";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { ActionMoment } from "@/components/sections/ActionMoment";
import { ContactForm } from "@/components/sections/ContactForm";
import { LocalSeoAdditions } from "@/components/landing/LocalSeoAdditions";
import { InstitutionalLandingSupport, RelatedContentNavigation } from "@/components/landing/InstitutionalLandingBlocks";
import { GOOGLE_URL, GoogleIcon, useWhatsAppLink, WhatsAppIcon, WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll";
import { PageAltProvider } from "@/lib/page-alt";
import type { PageImageSeo } from "@/lib/image-seo";
import { regionalContactMessage, regionalEntryFor, type RegionalLandingEntry } from "@/lib/regional-landing-catalogue";
import { fillCity, REGIONAL_SERVICE_CONTENT, type RegionalIcon } from "@/lib/regional-landing-content";

import logoTree from "@/assets/history-tree.webp";
import headerLogo from "@/assets/logo-header-optimized.webp";
import officeBetim from "@/assets/office-betim-new.webp";
import officeBH from "@/assets/foto-escritorio-de-bh-25_11zon.webp";
import sedeBetim1 from "@/assets/sede-betim-1.webp";
import sedeBetim2 from "@/assets/sede-betim-2.webp";
import sedeBetim3 from "@/assets/sede-betim-3.webp";
import sedeBetim4 from "@/assets/sede-betim-4.webp";
import sedeBetim5 from "@/assets/sede-betim-5.webp";

const ICONS: Record<RegionalIcon, ReactNode> = {
  scale: <Scale className="w-7 h-7" />, users: <Users className="w-7 h-7" />, coins: <Coins className="w-7 h-7" />,
  file: <FileSignature className="w-7 h-7" />, building: <Building2 className="w-7 h-7" />, landmark: <Landmark className="w-7 h-7" />,
  heart: <Heart className="w-7 h-7" />, shield: <Shield className="w-7 h-7" />, baby: <Baby className="w-7 h-7" />,
  calendar: <Calendar className="w-7 h-7" />, search: <Search className="w-7 h-7" />, home: <Home className="w-7 h-7" />,
};

const UNITS = [
  {
    id: "sede-bh" as const,
    name: "Belo Horizonte",
    photo: officeBH,
    address: "Braga Bitencourt Advogados Belo Horizonte, Av. Raja Gabaglia, 2000 - sala 614, Bloco 1 - Belo Horizonte - MG, 30494-170",
    mapUrl: "https://www.google.com/maps/place/Braga+Bitencourt+Advogados/@-19.954955,-43.9595168,1022m/data=!3m2!1e3!4b1!4m6!3m5!1s0xa6be0a87eba137:0x5b7a5c4dbe44fd0b!8m2!3d-19.954955!4d-43.9595168!16s%2Fg%2F1x6q2_2p",
    embedUrl: "https://www.google.com/maps?q=Braga+Bitencourt+Advogados,+Av.+Raja+Gab%C3%A1glia,+2000+-+sala+614+-+Alpes,+Belo+Horizonte+-+MG,+30494-170&output=embed",
    short: "Av. Raja Gabaglia 2000, sala 614, Bloco 1 - Belo Horizonte",
  },
  {
    id: "sede-betim" as const,
    name: "Betim",
    photo: officeBetim,
    address: "Braga Bitencourt Advogados Betim, Av. Amazonas, 1446 - 7° andar - salas 706/707 - Brasiléia, Betim - MG, 32600-324",
    mapUrl: "https://www.google.com/maps/place/Braga+Bitencourt+Advogados/@-19.9699976,-44.2045052,1021m/data=!3m2!1e3!4b1!4m6!3m5!1s0xa6c35df7797b19:0xf77bb0f67fe9276a!8m2!3d-19.9699976!4d-44.2045052!16s%2Fg%2F11n0pqcqww",
    embedUrl: "https://www.google.com/maps?q=Braga+Bitencourt+Advogados+Betim,+Av.+Amazonas,+1446+-+salas+706%2F707+-+Brasil%C3%A9ia,+Betim+-+MG,+32600-324&output=embed",
    short: "Av. Amazonas 1446, sala 706/707, Brasiléia - Betim",
  },
];

interface PageProps {
  entry: RegionalLandingEntry;
  images: PageImageSeo;
}

export function RegionalLegalLanding({ entry, images }: PageProps) {
  return (
    <PageAltProvider alt={entry.title} service={entry.service.name} city={entry.city.name} images={images}>
      <div className="bg-[#08152C]" data-regional-landing={entry.path}>
        <LpHeader images={images} />
        <LpHero entry={entry} images={images} />
        <TeamGrid heading={REGIONAL_SERVICE_CONTENT[entry.service.id].teamHeading} semanticMemberNames={false} />
        <LpSituations entry={entry} />
        <ActionMoment />
        <LpOfficeGallery images={images} />
        <GlobalReach />
        <LpServices entry={entry} />
        <LpDifferentials />
        <LpPresence entry={entry} images={images} />
        <LocalSeoAdditions
          faqTitle={fillCity(REGIONAL_SERVICE_CONTENT[entry.service.id].faqTitle, entry.city.name)}
          faq={REGIONAL_SERVICE_CONTENT[entry.service.id].faq.map(([question, answer]) => ({ question: fillCity(question, entry.city.name), answer: fillCity(answer, entry.city.name) }))}
        />
        <ContactForm whatsappIntro={regionalContactMessage(entry.title)} />
        <LpFooter images={images} />
      </div>
    </PageAltProvider>
  );
}

function LpHeader({ images }: { images: PageImageSeo }) {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#08152C]/95 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto flex items-center justify-between gap-4 py-4">
        <img src={headerLogo} alt={images.alt("logo")} width={720} height={240} className="h-12 w-auto shrink-0" loading="eager" fetchPriority="high" decoding="async" />
        <WhatsAppCta className="hidden sm:inline-flex !px-6 !py-3 !text-xs" />
      </div>
    </header>
  );
}

function LpHero({ entry, images }: PageProps) {
  const content = REGIONAL_SERVICE_CONTENT[entry.service.id];
  const long = entry.title.length > 60;
  const stats = [
    { title: "+ 20 anos", subtitle: ["EXPERIENCIA &", "BAGAGEM TÉCNICA"], text: "Duas décadas de especialização e liderança institucional em família, sucessões e internacional privado." },
    { title: "Fale Direto", subtitle: ["ATENDIMENTO IMEDIATO E SIGILOSO"], text: "Contato direto como advogado do caso, assegurando confidencialidade e confiança." },
    { title: "Sedes físicas", subtitle: ["-BELO HORIZONTE", "-BETIM"], text: "Estruturas de excelência para consultas presenciais ou suporte digital integrado." },
    { title: "Raio Global", subtitle: ["BRASIL E EXTERIOR"], text: "Suporte jurídico especializado com ampla atuação no Brasil e no exterior." },
  ];
  return (
    <section className="relative bg-[#08152C] pt-16 pb-24 overflow-hidden">
      <HeroVideoBackground />
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-white/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 z-[1]" />
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="lg:w-[55%] w-full min-w-0">
            <h1 className={`text-white font-cinzel leading-[1.1] mb-6 break-words ${long ? "text-[26px] md:text-[38px] lg:text-[44px]" : "text-[32px] md:text-[44px] lg:text-[55px]"}`}>
              {entry.title}
            </h1>
            <h2 className="text-gold-light font-montserrat font-semibold text-lg md:text-2xl leading-snug mb-8 max-w-[600px]">
              {content.subtitle}
            </h2>
            <p className="text-white text-sm md:text-base font-montserrat leading-relaxed mb-10 max-w-[600px]">
              {fillCity(content.intro, entry.city.name)}
            </p>
            <WhatsAppCta className="w-full sm:w-auto" />
            <p className="text-white text-xs font-montserrat mt-6 tracking-wide">
              Atendimento online e presencial, com agendamento, em Belo Horizonte e Betim.
            </p>
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <img src={officeBetim} alt={images.alt("hero")} width={1600} height={1186} className="w-full h-[320px] object-cover" loading="eager" fetchPriority="high" />
            </div>
          </div>
          <div className="lg:w-[45%] w-full flex justify-center lg:justify-end">
            <div className="w-full max-w-[500px] glass-card rounded-[2rem] p-8 lg:p-10 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className="flex flex-col items-center mb-10">
                <div className="inline-block px-6 py-2 border border-white/20 rounded-full mb-8">
                  <span className="text-white text-sm font-bold">Sobre Nosso Trabalho</span>
                </div>
                <p className="text-white text-center text-sm md:text-base font-montserrat leading-relaxed px-2">
                  Advocacia de excelência focada em segurança jurídica, visão prática e soluções objetivas com total clareza desde o primeiro contato.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.title} className="bg-white/5 rounded-2xl p-6 border border-white/5 flex flex-col items-start min-h-[220px] transition-all duration-500 hover:bg-white/10 hover:scale-[1.02]">
                    <p className="text-white text-[26px] md:text-[30px] font-bold font-montserrat mb-3 leading-tight">{s.title}</p>
                    <div className="mb-4">
                      {s.subtitle.map((line) => (
                        <p key={line} className="text-gold-light text-[10px] font-bold tracking-widest uppercase">{line}</p>
                      ))}
                    </div>
                    <p className="text-white text-[11px] font-medium leading-snug mt-auto">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LpSituations({ entry }: { entry: RegionalLandingEntry }) {
  const waLink = useWhatsAppLink();
  const { ref, isVisible } = useRevealOnScroll();
  const content = REGIONAL_SERVICE_CONTENT[entry.service.id];
  return (
    <section className="py-24 bg-[#F6F3EE]">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-navy text-3xl md:text-4xl font-cinzel uppercase leading-tight mb-6">{content.situationsHeading}</h2>
          <div className="w-24 h-0.5 bg-gold-gradient mx-auto mb-6" />
          <p className="text-navy/70 font-montserrat text-sm md:text-base leading-relaxed">
            Se você se identificou com algum desses cenários, o Braga Bitencourt pode te ajudar — com experiência, clareza e discrição.
          </p>
        </div>
        <div ref={ref} className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14 reveal-stagger ${isVisible ? "visible" : ""}`}>
          {content.situations.map(([icon, title, text]) => (
            <a key={title} href={waLink} target="_blank" rel="noopener noreferrer" className="group bg-white rounded-lg p-8 border border-navy/10 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 flex flex-col">
              <div className="w-14 h-14 rounded-full bg-gold-gradient text-[#283650] flex items-center justify-center mb-6 shrink-0">{ICONS[icon]}</div>
              <h3 className="text-navy font-montserrat font-bold text-base leading-snug mb-3 group-hover:text-[#cd9575] transition-colors">{title}</h3>
              <p className="text-navy/60 font-montserrat text-sm leading-relaxed">{text}</p>
            </a>
          ))}
        </div>
        <div className="flex justify-center">
          <WhatsAppCta className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}

function LpOfficeGallery({ images }: { images: PageImageSeo }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!reduced.matches);
    const onChange = () => setPlaying(!reduced.matches);
    reduced.addEventListener("change", onChange);
    return () => reduced.removeEventListener("change", onChange);
  }, []);
  const photos = [sedeBetim1, sedeBetim2, sedeBetim3, sedeBetim4, sedeBetim5];
  const loop = [...photos, ...photos];
  return (
    <section className="py-24 bg-[#08152C] overflow-hidden">
      <div className="container mx-auto mb-12">
        <h2 className="text-white text-3xl md:text-4xl font-cinzel text-center uppercase tracking-wider">NOSSA SEDE EM BETIM</h2>
        <div className="w-24 h-0.5 bg-gold-gradient mx-auto mt-6" />
      </div>
      <div className="relative w-full">
        <div className="flex w-max gap-6 animate-marquee hover:[animation-play-state:paused]" style={{ animationPlayState: playing ? "running" : "paused" }}>
          {loop.map((src, idx) => (
            <div key={idx} className="w-[300px] md:w-[420px] h-[240px] md:h-[300px] shrink-0 overflow-hidden rounded-xl border border-white/10 shadow-2xl">
              <img src={src} alt={images.galleryAlt(idx)} loading="lazy" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
      <div className="container mx-auto mt-6 text-center">
        <button type="button" onClick={() => setPlaying((value) => !value)} className="rounded-full border border-white/20 px-5 py-3 text-sm text-white transition-colors hover:border-gold-light hover:text-gold-light">
          {playing ? "Pausar galeria" : "Reproduzir galeria"}
        </button>
      </div>
    </section>
  );
}

function LpServices({ entry }: { entry: RegionalLandingEntry }) {
  const { ref, isVisible } = useRevealOnScroll();
  const content = REGIONAL_SERVICE_CONTENT[entry.service.id];
  const services = [
    { icon: <Users className="w-8 h-8" />, title: "Direito de Família", items: ["Divórcio consensual ou litigioso", "Partilha de bens", "Guarda e regulamentação de visitas", "Pensão alimentícia", "Pacto antenupcial", "Tutela e Curatela", "Medidas Protetivas"] },
    { icon: <Landmark className="w-8 h-8" />, title: "Direito das Sucessões", items: ["Inventário judicial e extrajudicial", "Testamentos", "Planejamento sucessório", "Holdings familiares", "Doação e transferência de bens em vida"] },
    { icon: <Globe className="w-8 h-8" />, title: "Privado Internacional", items: ["Homologação de sentenças estrangeiras", "Autorização de viagem para menores", "Divórcios e guardas com partes no exterior", "Transcrições e averbações"] },
  ];
  const related = content.related.flatMap((id) => {
    const target = regionalEntryFor(id, entry.city.slug);
    return target ? [{ path: target.path, title: target.title }] : [];
  });
  const articles = content.articles.map(([slug, title]) => ({ path: `/artigos/${slug}`, title }));
  return (
    <section className="py-24 bg-[#08152C]">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold-light text-xs font-bold uppercase tracking-[0.3em] mb-4 block font-montserrat">Áreas de atuação</span>
          <h2 className="text-white text-3xl md:text-4xl font-cinzel uppercase tracking-wider">O que fazemos por você em {entry.city.name}</h2>
          <div className="w-24 h-0.5 bg-gold-gradient mx-auto mt-6" />
        </div>
        <div ref={ref} className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-14 reveal-stagger ${isVisible ? "visible" : ""}`}>
          {services.map((s) => (
            <article key={s.title} className="bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/10 hover:-translate-y-2 transition-all duration-500">
              <div className="text-gold-light mb-6">{s.icon}</div>
              <h3 className="text-white font-cinzel text-xl mb-6">{s.title}</h3>
              <ul className="space-y-3">
                {s.items.map((i) => (
                  <li key={i} className="text-white/60 font-montserrat text-sm leading-relaxed flex gap-3">
                    <span className="text-gold-light">·</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="flex justify-center">
          <WhatsAppCta className="w-full sm:w-auto" />
        </div>
        <RelatedContentNavigation links={related} articles={articles} />
        <InstitutionalLandingSupport
          content={{ documents: content.documents.map(([, text]) => text), related }}
          documentTitles={content.documents.map(([title]) => title)}
          documentsId="regional-documents-title"
        />
      </div>
    </section>
  );
}

function LpDifferentials() {
  const { ref, isVisible } = useRevealOnScroll();
  const items = [
    { icon: <TreeDeciduous className="w-12 h-12" />, title: "Arquitetura sucessória e legado.", text: "A proteção do patrimônio exige mais do que conhecimento jurídico: exige visão estratégica e compromisso com a preservação dos legados familiares. Com tradição e excelência técnica, conduzimos cada sucessão com segurança, cuidado e planejamento.", highlight: false },
    { icon: <Gem className="w-12 h-12" />, title: "Escuta estratégica e rigor.", text: "Questões familiares demandam sensibilidade e estratégia na mesma medida. Atuamos com escuta qualificada, discrição e segurança jurídica, transformando situações complexas em soluções claras e eficientes.", highlight: true },
    { icon: <Globe className="w-12 h-12" />, title: "Vanguarda em Visual Law e Petições Interativas.", text: "Unimos tradição e tecnologia para oferecer uma advocacia mais moderna e eficiente. Por meio de recursos como Visual Law e Petições Interativas, tornamos a comunicação jurídica mais clara, dinâmica e persuasiva, favorecendo decisões mais rápidas e assertivas.", highlight: false },
  ];
  return (
    <section className="py-24 bg-[#08152C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" aria-hidden="true">
          <pattern id="lp-diamond" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20 0 L40 20 L20 40 L0 20 Z" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#lp-diamond)" />
        </svg>
      </div>
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-light text-xs font-bold uppercase tracking-[0.3em] mb-4 block font-montserrat">Diferenciais</span>
          <h2 className="text-white text-3xl md:text-4xl font-cinzel uppercase tracking-wider mb-6">Por que o Braga Bitencourt é diferente</h2>
          <p className="text-white/60 font-montserrat text-sm md:text-base leading-relaxed">
            Uma atuação pensada para casos familiares sensíveis: técnica, discrição, presença e clareza para que você tome decisões com mais segurança.
          </p>
        </div>
        <div ref={ref} className={`grid grid-cols-1 md:grid-cols-3 gap-8 reveal-stagger ${isVisible ? "visible" : ""}`}>
          {items.map((item) => (
            <div key={item.title} className={`p-10 rounded-sm flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2 shadow-2xl ${item.highlight ? "bg-[#F8D59B] text-navy border-t-4 border-[#F1BE87]" : "bg-white text-navy border-t-4 border-[#cd9575]"}`}>
              <div className="mb-6 text-navy">{item.icon}</div>
              <h3 className="font-cinzel text-lg mb-4 leading-snug">{item.title}</h3>
              <p className="font-montserrat text-sm leading-relaxed text-navy/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LpPresence({ entry, images }: PageProps) {
  return (
    <section className="py-24 bg-[#08152C] relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-white text-3xl md:text-4xl font-cinzel uppercase tracking-wider leading-tight">
            Presença física e atendimento jurídico especializado de alto padrão
          </h2>
          <div className="w-24 h-0.5 bg-gold-gradient mx-auto my-6" />
          <p className="text-white/70 font-montserrat text-sm md:text-base leading-relaxed">
            Atendemos clientes de {entry.city.name} online ou presencialmente, com agendamento, em nossas duas unidades:
            Belo Horizonte e Betim. Entre em contato e agende sua consulta.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {UNITS.map((unit) => (
            <article key={unit.id} className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full">
              <div className="h-56 overflow-hidden shrink-0">
                <img src={unit.photo} alt={images.alt(unit.id)} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <a href={unit.mapUrl} target="_blank" rel="noopener noreferrer" className="block h-56 shrink-0 hover:opacity-95 transition-opacity">
                <iframe src={unit.embedUrl} width="100%" height="100%" style={{ border: 0, pointerEvents: "none" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`Mapa da unidade de ${unit.name}`} />
              </a>
              <div className="p-8 space-y-6 flex-grow flex flex-col justify-between">
                <h3 className="text-navy font-cinzel text-xl">Unidade {unit.name}</h3>
                <a href={unit.mapUrl} target="_blank" rel="noopener noreferrer" className="text-[#c89269] font-montserrat font-semibold text-sm md:text-base leading-relaxed flex gap-3 hover:underline">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{unit.address}</span>
                </a>
                <WhatsAppCta className="w-full !py-4 !text-sm" />
              </div>
            </article>
          ))}
        </div>
        <p className="text-white/60 font-montserrat text-sm leading-relaxed text-center mt-10">
          Atendimento com discrição, clareza e direção estratégica desde o primeiro contato.
        </p>
      </div>
    </section>
  );
}

function LpFooter({ images }: { images: PageImageSeo }) {
  const waLink = useWhatsAppLink();
  const pill = "inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-sm text-white/90 hover:bg-white/5 hover:border-white/30 transition-all";
  const socialIconClass = "w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-gold-light hover:text-navy hover:border-gold-light transition-all duration-300";
  return (
    <footer className="bg-[#08152C] text-white relative">
      <div className="border-b border-white/10">
        <div className="container mx-auto py-4">
          <div className="flex flex-col 2xl:flex-row items-center justify-between gap-4">
            <div className="flex flex-col lg:flex-row items-center gap-3">
              {UNITS.map((unit) => (
                <a key={unit.id} href={unit.mapUrl} target="_blank" rel="noopener noreferrer" className={pill}>
                  <MapPin size={16} className="text-gold-light shrink-0" />
                  <span>{unit.short}</span>
                </a>
              ))}
              <a href={waLink} target="_blank" rel="noopener noreferrer" className={pill}>
                <Phone size={16} className="text-gold-light shrink-0" />
                <span>(31) 98026-0880</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className={`${pill} px-5`}>
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a href="mailto:bragabitencourtadv@gmail.com" className={socialIconClass} aria-label="Email"><Mail size={18} /></a>
              <Link to="/" className={socialIconClass} aria-label="Home"><Home size={18} /></Link>
              <a href="https://www.facebook.com/bragabitencourtadv/" target="_blank" rel="noopener noreferrer" className={socialIconClass} aria-label="Facebook"><Facebook size={18} /></a>
              <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className={socialIconClass} aria-label="Google"><GoogleIcon size={18} /></a>
              <a href="https://www.instagram.com/bragabitencourtadv/" target="_blank" rel="noopener noreferrer" className={socialIconClass} aria-label="Instagram"><Instagram size={18} /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Link to="/" className="shrink-0">
            <img src={logoTree} alt={images.alt("footer")} className="h-16 w-auto object-contain" loading="lazy" decoding="async" />
          </Link>
          <div className="text-center md:text-right space-y-2">
            <p className="text-sm text-white/90 font-medium">Braga Bitencourt Advogados - CNPJ: 10.669.099/0001-72</p>
            <p className="text-xs text-white/50">Todos os direitos reservados. Design focado em privacidade, acolhimento e alta conversão.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
