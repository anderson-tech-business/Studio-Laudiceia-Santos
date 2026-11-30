import Image from "next/image";
import Link from "next/link";
import { FloatingIcons } from "@/components/FloatingIcons";
import { HeroScrub } from "@/components/HeroScrub";
import { MobileCta } from "@/components/MobileCta";
import { MotionProvider } from "@/components/motion";
import { SceneDirector } from "@/components/scroll/SceneDirector";
import { SmoothScroll } from "@/components/scroll/SmoothScroll";
import {
  CtaVideoScene,
  ExperienceScene,
  HorizontalServices,
  ManifestoScene,
  StickySteps,
  TestimonialDeck,
} from "@/components/scroll/scenes";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ReminderPhone } from "@/components/ReminderPhone";
import { business, faq, featuredProfessional, hoursLabel, media, professionals, services, testimonials } from "@/data/demo";
import { brl } from "@/lib/time";
import type { Category } from "@/lib/types";

/*
 * Landing imersiva: cada seção ocupa no mínimo a tela inteira e tem uma
 * transição própria. Mapa das transições:
 *  1. Topo .............. vídeo controlado pela rolagem (3 atos)
 *  2. O studio .......... texto acende palavra por palavra (presa)
 *  3. Para quem ......... feminino / masculino / infantil / beleza; fica presa e escurece (cortina)
 *  4. Experiência ....... passa por cima; vídeo cresce até a tela cheia (presa)
 *  5. Serviços .......... rolagem horizontal (presa)
 *  6. Como funciona ..... passos trocando com a seção presa (sticky)
 *  7. Lembrete .......... entra como cartão e cresce até a tela cheia (celular de exemplo)
 *  8. Quem atende ....... blocos entram pelas laterais
 *  9. Depoimentos ....... baralho de cartões (presa)
 * 10. Dúvidas ........... títulos com máscara; fica presa (cortina)
 * 11. Chamada ........... vídeo de fundo cresce até a tela cheia
 * 12. Localização ....... foto com parallax; blocos entram pelas laterais
 */

const categorias: { id: Category; title: string; text: string }[] = [
  { id: "feminino", title: "Feminino", text: "Corte, escova, hidratação, coloração, retoque e progressiva." },
  { id: "masculino", title: "Masculino", text: "Corte social ou degradê, barba e o combo corte + barba." },
  { id: "infantil", title: "Infantil", text: "Corte para crianças até 12 anos, com calma e paciência." },
  { id: "beleza", title: "Beleza em geral", text: "Manicure, pedicure, sobrancelha e maquiagem." },
];

const passos = [
  { n: "01", title: "Escolha pelo link", text: "Serviço, profissional e um horário livre de verdade. Sem esperar alguém responder mensagem." },
  { n: "02", title: "Salve no celular", text: "Um toque e o horário entra no calendário do seu iPhone ou Android, com lembretes 1 dia e 3 horas antes." },
  { n: "03", title: "Remarque sozinha", text: "Imprevisto? O próprio evento no calendário traz o link para remarcar ou cancelar. O lembrete se atualiza." },
];

const manifesto =
  "Cabelo bonito é o que combina com você e com a sua rotina. Aqui cada cliente — mulher, homem ou criança — tem horário marcado, atenção de verdade e sai com o visual que pediu.";

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "HairSalon"],
    name: business.name,
    url: business.site,
    telephone: business.phoneE164,
    hasMap: business.mapsUrl,
    openingHours: "Tu-Sa 10:00-19:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      addressLocality: business.city,
      addressRegion: business.state,
      postalCode: business.zip,
      addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    areaServed: ["Vila Carmosina", "Itaquera", "Parque do Carmo", "Zona Leste de São Paulo"],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function Home() {
  const destaques = ["corte-feminino", "coloracao", "escova", "corte-masculino", "corte-infantil", "manicure", "maquiagem"].map(
    (id) => services.find((x) => x.id === id)!,
  );
  const pro = professionals.find((p) => p.id === featuredProfessional.professionalId)!;
  const fromPrice = (cat: Category) => Math.min(...services.filter((x) => x.category === cat).map((x) => x.price));

  return (
    <SmoothScroll>
      <JsonLd />
      <SiteHeader />
      <MotionProvider>
        <SceneDirector>
          <main id="conteudo" tabIndex={-1} className="focus:outline-none">
            {/* 1. Topo */}
            <HeroScrub
              src={media.videos.hero.src}
              mobileSrc={media.videos.hero.mobileSrc}
              poster={media.videos.hero.poster}
              badge="Terça a sábado · 10h às 19h · Vila Carmosina"
            />

            {/* 2. O studio */}
            <ManifestoScene
              text={manifesto}
              stats={[
                { value: "3", label: "públicos: feminino, masculino e infantil" },
                { value: String(services.length), label: "serviços para agendar online" },
                { value: "1 min", label: "para marcar pelo celular" },
                { value: "0", label: "mensagens: o lembrete é no calendário" },
              ]}
            />

            {/* 3. Para quem — cortina */}
            <section id="servicos" data-stack className="relative min-h-[100svh] overflow-hidden bg-bg" aria-labelledby="t-cat">
              <div data-stack-inner className="grid min-h-[100svh] origin-top lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative h-[42svh] overflow-hidden lg:h-auto">
                  <div data-parallax="10" className="absolute inset-0">
                    <Image src={media.destaque.src} alt={media.destaque.alt} fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                  </div>
                  <span className="chip absolute bottom-3 left-3 bg-white/85 text-2xs text-muted backdrop-blur">Imagem ilustrativa</span>
                </div>
                <div className="flex flex-col justify-center px-4 py-12 sm:px-10 xl:px-16">
                  <p className="eyebrow text-primary-dark">Para a família toda</p>
                  <h2 id="t-cat" data-split className="h-section mt-2">
                    Cortes e beleza em geral
                  </h2>
                  <p className="mt-3 max-w-xl text-muted">
                    Escolha a categoria e veja os horários livres. Valores a partir de, combinados antes de começar.
                  </p>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {categorias.map((c, i) => (
                      <Link
                        key={c.id}
                        href={`/agendar?categoria=${c.id}`}
                        data-slide={i % 2 ? "right" : "left"}
                        className="card group flex flex-col p-5 transition-colors hover:border-primary-dark"
                      >
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-serif text-2xl font-semibold text-ink">{c.title}</span>
                          <span aria-hidden="true" className="text-xl text-primary-dark transition-transform group-hover:translate-x-1">→</span>
                        </span>
                        <span className="mt-2 flex-1 text-sm text-muted">{c.text}</span>
                        <span className="mt-4 text-sm font-medium text-primary-dark">a partir de {brl(fromPrice(c.id))}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <div data-stack-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-night opacity-0" />
            </section>

            {/* 4. Experiência */}
            <ExperienceScene
              video={media.videos.cuidado.src}
              poster={media.videos.cuidado.poster}
              label={media.videos.cuidado.label}
              detail={media.detalhe}
            />

            {/* 5. Serviços — rolagem horizontal */}
            <HorizontalServices
              eyebrow="Mais procurados"
              title="Serviços do studio"
              intro="Toque em agendar e o serviço já vem escolhido. Duração e valor aparecem antes de confirmar."
              items={destaques.map((x) => ({
                id: x.id,
                name: x.name,
                description: x.description,
                meta: `${x.durationMin} min · a partir de ${brl(x.price)}`,
                image: media.services[x.id],
              }))}
            />

            {/* 6. Como funciona — sticky */}
            <StickySteps steps={passos} background={media.backgrounds.sala} />

            {/* 7. Lembrete no celular — cresce até a tela cheia */}
            <section id="lembrete" className="relative z-10 bg-night" aria-labelledby="t-lembrete">
              <div data-zoom-in className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-bg">
                <FloatingIcons
                  icons={[
                    { name: "sparkle", top: "14%", left: "86%", size: 30, depth: 1.4, rotate: 45 },
                    { name: "scissors", top: "76%", left: "6%", size: 38, depth: 1.2, rotate: 20 },
                    { name: "heart", top: "18%", left: "6%", size: 26, depth: 2, rotate: -15 },
                  ]}
                />
                <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-[1fr_auto]">
                  <div data-slide="left">
                    <p className="eyebrow text-primary-dark">Lembrete sem mensagens</p>
                    <h2 id="t-lembrete" data-split className="h-section mt-2">
                      Quem te lembra é o seu celular
                    </h2>
                    <p className="mt-4 max-w-xl text-lg text-muted">
                      Ao confirmar, o horário vai para o Calendário do iPhone ou para a agenda do Android. O aviso aparece na
                      tela como qualquer compromisso seu — mesmo sem internet e sem depender de WhatsApp.
                    </p>
                    <ul className="mt-6 grid gap-3 text-ink sm:grid-cols-2">
                      {[
                        ["Você escolhe quando", "1 dia, 3 h, 1 h ou 30 min antes"],
                        ["Com endereço e mapa", "um toque abre a rota até o studio"],
                        ["Remarcou? Atualiza", "o mesmo evento muda de horário"],
                        ["Funciona em qualquer celular", "iPhone, Android e computador"],
                      ].map(([t, d]) => (
                        <li key={t} className="flex gap-3">
                          <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs text-primary-dark">✓</span>
                          <span>
                            <span className="block font-semibold">{t}</span>
                            <span className="block text-sm text-muted">{d}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/agendar" data-magnetic className="btn-primary mt-8">
                      Agendar e testar o lembrete
                    </Link>
                  </div>
                  <div data-slide="right" className="mx-auto">
                    <ReminderPhone
                      service="Corte feminino"
                      when="Amanhã, 14:00"
                      note="Exemplo do aviso na tela do celular"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 8. Quem atende */}
            <section className="relative z-10 bg-surface" aria-labelledby="t-quem">
              <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-24 md:grid-cols-[auto_1fr]">
                <div
                  role="img"
                  aria-label="Foto da profissional (a definir)"
                  data-slide="left"
                  className="flex h-56 w-56 items-center justify-center rounded-full bg-gradient-to-br from-primary-soft to-blush font-serif text-6xl italic text-primary-dark shadow-float sm:h-72 sm:w-72"
                >
                  {pro.name.split(" ").map((w) => w[0]).join("")}
                </div>
                <div data-slide="right">
                  <p className="eyebrow text-primary-dark">Quem atende</p>
                  <h2 id="t-quem" className="h-section mt-2">
                    {pro.name}
                  </h2>
                  <p className="mt-2 text-lg text-primary-dark">{pro.role}</p>
                  <p className="mt-4 max-w-xl text-lg text-muted">{pro.bio}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Equipe">
                    {professionals.map((p) => (
                      <li key={p.id} className="chip bg-primary-soft px-3 py-1 text-sm text-primary-dark">
                        {p.name} · {p.role.split(" · ")[0]}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-muted">Equipe ilustrativa — confirmar com o studio.</p>
                </div>
              </div>
            </section>

            {/* 9. Depoimentos — baralho */}
            <TestimonialDeck items={testimonials} background={media.backgrounds.espelho} mapsUrl={business.mapsUrl} />

            {/* 10. Dúvidas — cortina */}
            <section id="duvidas" data-stack className="relative min-h-[100svh] overflow-hidden bg-bg" aria-labelledby="t-faq">
              <div data-stack-inner className="relative isolate flex min-h-[100svh] origin-top items-center">
                <FloatingIcons
                  icons={[
                    { name: "comb", top: "12%", left: "8%", size: 40, depth: 1.2, rotate: -25 },
                    { name: "mirror", top: "60%", left: "88%", size: 48, depth: 1.5, rotate: 35 },
                    { name: "bubble", top: "82%", left: "14%", size: 24, depth: 2, rotate: 0 },
                    { name: "sparkle", top: "28%", left: "90%", size: 22, depth: 1.8, rotate: -40 },
                  ]}
                />
                <div className="mx-auto w-full max-w-3xl px-4 py-20">
                  <p className="eyebrow text-primary-dark">Dúvidas</p>
                  <h2 id="t-faq" data-split className="h-section mt-2">
                    Perguntas frequentes
                  </h2>
                  <div className="mt-8 divide-y divide-line rounded-card border border-line bg-surface">
                    {faq.map((f) => (
                      <details key={f.q} className="group px-5 py-1">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                          {f.q}
                          <span aria-hidden="true" className="text-xl text-primary-dark transition-transform group-open:rotate-45">+</span>
                        </summary>
                        <p className="pb-4 text-muted">{f.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
              <div data-stack-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-night opacity-0" />
            </section>

            {/* 11. Chamada */}
            <CtaVideoScene video={media.videos.chamada.src} poster={media.videos.chamada.poster} label={media.videos.chamada.label} />

            {/* 12. Localização */}
            <section id="localizacao" className="relative isolate z-10 flex min-h-[100svh] items-center overflow-hidden bg-night py-16" aria-labelledby="t-loc">
              <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
                <div data-parallax="8" className="absolute inset-0">
                  <Image src={media.backgrounds.recepcao} alt="" fill placeholder="blur" sizes="100vw" className="object-cover" />
                </div>
              </div>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/55" />
              <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 md:grid-cols-[1fr_1.4fr]">
                <div data-slide="left" className="card p-6 sm:p-8">
                  <p className="eyebrow text-primary-dark">Onde estamos</p>
                  <h2 id="t-loc" className="h-section mt-2">Localização</h2>
                  <address className="mt-6 not-italic text-ink">{business.fullAddress}</address>
                  <p className="mt-2 text-sm text-muted">Telefone: {business.phone}</p>
                  <h3 className="mt-6 font-semibold">Horário de atendimento</h3>
                  <dl className="mt-2 space-y-1 text-sm">
                    {hoursLabel.map((h) => (
                      <div key={h.days} className="flex justify-between gap-4 border-b border-line py-1.5">
                        <dt className="text-muted">{h.days}</dt>
                        <dd className="font-medium">{h.hours}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 text-xs text-muted">Imagem de fundo ilustrativa.</p>
                  <Link href="/agendar" data-magnetic className="btn-primary mt-6">
                    Agendar horário
                  </Link>
                </div>
                <div data-slide="right" className="relative min-h-[320px] overflow-hidden rounded-card border border-white/40 bg-primary-soft shadow-2xl md:min-h-[460px]">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.fullAddress)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline btn-sm absolute bottom-3 right-3 z-10 min-h-11 bg-white"
                  >
                    Abrir no Google Maps
                  </a>
                  <iframe
                    title={`Mapa: ${business.fullAddress}`}
                    src={business.mapsEmbedUrl}
                    className="absolute inset-0 h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </section>
          </main>
        </SceneDirector>
      </MotionProvider>
      <div className="relative z-10 bg-surface">
        <SiteFooter />
      </div>
      <MobileCta />
    </SmoothScroll>
  );
}
