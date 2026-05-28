import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Mail, MapPin, Phone, PlayCircle } from "lucide-react";
import { Manifesto } from "@/components/sections/Manifesto";
import { Quality } from "@/components/sections/Quality";
import { Social } from "@/components/sections/Social";
import { Spaces } from "@/components/sections/Spaces";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { companyProfile, timeline } from "@/data/catalog/company";
import { distributors } from "@/data/catalog/distributors";
import { products } from "@/data/catalog/products";
import { buildMailtoLink, buildWhatsAppLink } from "@/lib/commerce";
import { withBasePath } from "@/lib/site";

const originalBase = "/designs/original";

const originalTimeline = timeline.slice(0, 6);
const featuredDistributors = distributors.slice(0, 6);
const highlightedProducts = products.filter((product) => product.featured).slice(0, 3);

export const originalMetadata: Record<string, Metadata> = {
  home: {
    title: "Diseño Original",
    description: "Primera propuesta cargada, preservada dentro de /designs/original."
  },
  products: {
    title: "Diseño Original Productos",
    description: "Catálogo del diseño original preservado para presentación."
  },
  about: {
    title: "Diseño Original Nosotros",
    description: "Página Nosotros adaptada con la estética del diseño original."
  },
  locator: {
    title: "Diseño Original Encuéntranos",
    description: "Página Encuéntranos adaptada con la estética del diseño original."
  },
  contact: {
    title: "Diseño Original Contacto",
    description: "Página Contacto adaptada con la estética del diseño original."
  }
};

function OriginalPageIntro({
  eyebrow,
  title,
  copy,
  actions
}: {
  eyebrow: string;
  title: string;
  copy: string;
  actions: React.ReactNode;
}) {
  return (
    <section className="noise relative overflow-hidden bg-obsidian px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-40">
      <div className="absolute inset-0 surface-line opacity-35" />
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_right,rgba(148,0,3,0.28),transparent_35%)]" />
      <div className="mx-auto max-w-7xl">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-travertine">{eyebrow}</p>
        <h1 className="max-w-5xl font-heading text-[clamp(2.6rem,8vw,4.9rem)] font-semibold leading-[0.96] text-warm">
          {title}
        </h1>
        <p className="mt-7 max-w-3xl text-base leading-8 text-warm/70 md:text-xl">{copy}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">{actions}</div>
      </div>
    </section>
  );
}

function OriginalHero() {
  return (
    <section className="noise relative min-h-screen overflow-hidden bg-obsidian">
      <div className="absolute inset-0">
        <Image
          src={withBasePath("/images/hero-cipres.jpg")}
          alt="Ambiente con revestimientos Cerámica Carabobo"
          fill
          priority
          className="scale-105 object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/55 via-obsidian/52 to-obsidian" />
      <div className="absolute inset-0 surface-line opacity-40" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-24">
        <div className="max-w-5xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-travertine">
            Primera propuesta digital
          </p>
          <h1 className="font-heading text-[clamp(2.45rem,10vw,4.8rem)] font-semibold leading-[0.95] text-warm text-balance sm:text-7xl lg:text-8xl">
            Hecho en Venezuela.
            <span className="block text-warm/78">Diseñado para espacios extraordinarios.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-warm/72 md:text-xl">
            La propuesta original abrió el proyecto con una estética oscura, atmosférica y contemporánea para presentar
            la marca desde el lenguaje del diseño arquitectónico.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={`${originalBase}/productos`}>Explorar colecciones</Button>
            <Button href={`${originalBase}/encuentranos`} variant="dark">
              Encontrar distribuidores
            </Button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:max-w-2xl sm:grid-cols-4">
          {["Diseño", "Textura", "Precisión", "Venezuela"].map((chip) => (
            <div key={chip} className="glass rounded-2xl px-4 py-4 text-sm font-medium text-warm/82">
              {chip}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OriginalProductSpotlight() {
  return (
    <section className="bg-[#0d0c0a] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Selección destacada"
          title="Colecciones con una lectura material más cálida, sobria y visual."
          copy="La primera propuesta trabajó la marca como una editorial de producto: imágenes grandes, descripciones cortas y CTAs directos."
          inverse
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {highlightedProducts.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-[28px] border border-warm/10 bg-warm/[0.035]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/18 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-travertine">{product.tone}</p>
                  <h3 className="mt-2 font-heading text-4xl font-semibold text-warm">{product.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-6 text-warm/66">{product.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {product.finishes.map((finish) => (
                    <span key={finish} className="rounded-full border border-warm/10 px-3 py-1 text-xs text-warm/55">
                      {finish}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button href={buildWhatsAppLink(`Hola, quiero consultar ${product.name} en el Diseño Original.`)} external>
                    Consultar
                  </Button>
                  <Button href={`${originalBase}/contacto?producto=${product.slug}`} variant="dark">
                    Solicitar información
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OriginalFeaturedCollections() {
  return (
    <section id="productos" className="bg-[#0d0c0a] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Colecciones destacadas"
          title="Texturas con presencia para proyectos modernos."
          copy="Zeus, Nogal e Hydra resumen la dirección visual inicial: materialidad, escala y una lectura más editorial del producto."
          inverse
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {highlightedProducts.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-[28px] border border-warm/10 bg-warm/[0.035]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={item.image} alt={item.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/18 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-travertine">{item.tone}</p>
                  <h3 className="mt-2 font-heading text-4xl font-semibold text-warm">{item.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-6 text-warm/66">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.finishes.map((finish) => (
                    <span key={finish} className="rounded-full border border-warm/10 px-3 py-1 text-xs text-warm/55">
                      {finish}
                    </span>
                  ))}
                </div>
                <Link
                  href={`${originalBase}/productos#${item.slug}`}
                  className="mt-6 inline-flex text-sm font-semibold text-warm transition hover:text-copper"
                >
                  Ver colección
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OriginalAiPanel() {
  return (
    <section className="surface-line bg-obsidian px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-copper">Visualizador conceptual</p>
          <h2 className="font-heading text-4xl font-semibold leading-[1.03] text-warm text-balance md:text-6xl">
            Visualiza tu espacio antes de renovarlo.
          </h2>
          <p className="mt-6 text-lg leading-8 text-warm/68">
            Esta primera propuesta planteaba un flujo aspiracional para comparar ambientes, materiales y atmósferas antes de pasar al catálogo comercial.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`${originalBase}/productos`}>Explorar catálogo</Button>
            <Button href={`${originalBase}/contacto`} variant="dark">
              Solicitar asesoría
            </Button>
          </div>
        </div>

        <div className="glass overflow-hidden rounded-[28px] p-4">
          <div className="mb-4 flex items-center justify-between rounded-2xl border border-warm/10 bg-warm/[0.04] p-3">
            <div>
              <p className="text-sm font-semibold text-warm">Studio Preview</p>
              <p className="text-xs text-warm/48">Cocina · Zeus · Luz natural</p>
            </div>
            <div className="hidden rounded-full bg-white/10 px-3 py-1 text-xs text-warm/80 sm:block">Selección activa</div>
          </div>
          <div className="grid gap-4 md:grid-cols-[0.78fr_1.22fr]">
            <div className="rounded-2xl border border-dashed border-warm/18 bg-obsidian/55 p-5">
              <p className="text-sm font-semibold text-warm">Colecciones sugeridas</p>
              <p className="mt-2 text-xs leading-5 text-warm/48">Una vista curada para presentar combinaciones y atmósferas de proyecto.</p>
              <div className="mt-6 space-y-2">
                {highlightedProducts.map((item) => (
                  <div key={item.name} className="flex items-center justify-between rounded-xl border border-warm/10 bg-warm/[0.035] px-3 py-3">
                    <span className="text-sm text-warm/72">{item.name}</span>
                    <span className="h-3 w-3 rounded-full bg-copper" />
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-[360px] overflow-hidden rounded-2xl">
              <Image src={withBasePath("/images/zeus-cocina.png")} alt="Visualización de ambiente cerámico" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
              <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-warm/80">
                <Image src={withBasePath("/images/aragon-griggio.jpg")} alt="Ambiente base" fill className="object-cover grayscale" sizes="50vw" />
                <span className="absolute left-4 top-4 rounded-full bg-obsidian/70 px-3 py-1 text-xs text-warm">Base</span>
              </div>
              <span className="absolute right-4 top-4 rounded-full bg-warm px-3 py-1 text-xs font-semibold text-obsidian">Selección</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OriginalStoryGrid() {
  return (
    <section className="bg-warm px-4 py-24 text-obsidian sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Trayectoria"
          title="Una lectura narrativa de la marca antes del giro comercial posterior."
          copy="La propuesta original apostaba por una experiencia más contemplativa, con bloques amplios, tonos minerales y una secuencia editorial."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-[28px] border border-obsidian/10 bg-white/70 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-carabobo">Desde 1956</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight">
              Tradición industrial con vocación de diseño contemporáneo.
            </h2>
            <p className="mt-5 text-sm leading-7 text-obsidian/66">
              Cerámica Carabobo se presenta aquí como una casa de producto venezolana con visión arquitectónica, apoyada
              en historia manufacturera, desarrollo tecnológico y una identidad visual más inmersiva.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {[
                "Ambientes con lectura editorial",
                "Grandes imágenes para producto",
                "Narrativa de diseño y calidad",
                "Base lista para crecer a catálogo completo"
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-obsidian/10 bg-white px-4 py-4 text-sm text-obsidian/70">
                  {item}
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[28px] bg-obsidian p-8 text-warm shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-travertine">Línea de tiempo</p>
            <div className="mt-6 space-y-4">
              {originalTimeline.map((event) => (
                <div key={`${event.year}-${event.title}`} className="rounded-2xl border border-warm/10 bg-white/5 p-4">
                  <p className="font-heading text-2xl font-semibold text-copper">{event.year}</p>
                  <h3 className="mt-2 font-semibold text-warm">{event.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-warm/62">{event.description}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function OriginalLocatorGrid() {
  return (
    <section className="bg-obsidian px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Distribuidores"
          title="Cobertura nacional en una experiencia visual más simple y directa."
          copy="La primera versión original acercaba los puntos de venta con una lectura sobria; aquí queda preservada y organizada para presentación."
          inverse
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredDistributors.map((distributor) => (
            <article key={distributor.id} className="rounded-[26px] border border-warm/10 bg-warm/[0.04] p-6 text-warm">
              <p className="text-xs uppercase tracking-[0.22em] text-copper">
                {distributor.city}, {distributor.state}
              </p>
              <h3 className="mt-3 font-heading text-3xl font-semibold">{distributor.name}</h3>
              <p className="mt-4 text-sm leading-6 text-warm/62">{distributor.address}</p>
              <p className="mt-3 text-sm font-semibold text-warm/78">{distributor.phone}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`tel:${distributor.phone.split("/")[0].replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-warm/12 px-4 py-2 text-xs font-semibold text-warm transition hover:bg-white/5"
                >
                  <Phone className="h-4 w-4" />
                  Llamar
                </a>
                <a
                  href={buildWhatsAppLink(`Hola, quiero información del distribuidor ${distributor.name} en ${distributor.city}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-carabobo px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#b40004]"
                >
                  <Building2 className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OriginalContactPanel() {
  const reserveVisitMail = buildMailtoLink({
    subject: "Reserva de visita - Diseño Original",
    body:
      "Hola, quiero reservar una visita y conocer más sobre Cerámica Carabobo desde la propuesta original."
  });

  return (
    <section className="bg-warm px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        <article className="rounded-[30px] bg-obsidian p-7 text-warm shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-travertine">Contacto comercial</p>
          <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight">
            Una salida clara para continuar la conversación.
          </h2>
          <p className="mt-4 text-sm leading-7 text-warm/62">
            El diseño original resuelve contacto con una estructura breve y directa, lista para activar cotización, visita o
            conversación comercial.
          </p>
          <div className="mt-8 space-y-4 text-sm leading-7 text-warm/70">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-copper" />
              {companyProfile.headquarters}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-copper" />
              {companyProfile.mainPhone} · {companyProfile.valenciaPhone}
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-copper" />
              {companyProfile.email}
            </p>
          </div>
        </article>

        <article className="rounded-[30px] border border-obsidian/10 bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Acciones</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a
              href={buildWhatsAppLink("Hola, quiero solicitar una cotización en Cerámica Carabobo.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-[22px] border border-obsidian/10 px-5 py-5 text-left transition hover:border-carabobo/25 hover:bg-[#f9f4ef]"
            >
              <p className="text-sm font-semibold text-obsidian">Solicitar cotización</p>
              <p className="mt-2 text-sm leading-6 text-obsidian/62">Abre WhatsApp con un mensaje listo para iniciar atención comercial.</p>
            </a>
            <a
              href={reserveVisitMail}
              className="rounded-[22px] border border-obsidian/10 px-5 py-5 text-left transition hover:border-carabobo/25 hover:bg-[#f9f4ef]"
            >
              <p className="text-sm font-semibold text-obsidian">Reservar visita</p>
              <p className="mt-2 text-sm leading-6 text-obsidian/62">Prepara un correo para agenda comercial o visita a planta.</p>
            </a>
            <Link
              href={`${originalBase}/encuentranos`}
              className="rounded-[22px] border border-obsidian/10 px-5 py-5 text-left transition hover:border-carabobo/25 hover:bg-[#f9f4ef]"
            >
              <p className="text-sm font-semibold text-obsidian">Encontrar distribuidor</p>
              <p className="mt-2 text-sm leading-6 text-obsidian/62">Consulta la red de distribuidores y puntos de atención preservados.</p>
            </Link>
            <a
              href="https://www.youtube.com/watch?v=QjTSYHUnz0w"
              target="_blank"
              rel="noreferrer"
              className="rounded-[22px] border border-obsidian/10 px-5 py-5 text-left transition hover:border-carabobo/25 hover:bg-[#f9f4ef]"
            >
              <p className="text-sm font-semibold text-obsidian">Ver video</p>
              <p className="mt-2 text-sm leading-6 text-obsidian/62">Abre el contenido oficial como apoyo para la presentación.</p>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

export function OriginalHomePage() {
  return (
    <main>
      <OriginalHero />
      <Manifesto />
      <OriginalFeaturedCollections />
      <Spaces />
      <Quality />
      <OriginalAiPanel />
      <OriginalLocatorGrid />
      <Social />
    </main>
  );
}

export function OriginalProductsPage() {
  return (
    <main>
      <OriginalPageIntro
        eyebrow="Productos"
        title="Galería de colecciones en la primera dirección visual del proyecto."
        copy="El diseño original prioriza imagen, ambiente y lectura material. Aquí se preserva con rutas internas reales para navegar el concepto completo."
        actions={
          <>
            <Button href={buildWhatsAppLink("Hola, quiero recibir información del catálogo del Diseño Original.")} external>
              Solicitar catálogo
            </Button>
            <Button href={`${originalBase}/contacto`} variant="dark">
              Contactar al equipo
            </Button>
          </>
        }
      />
      <OriginalProductSpotlight />
      <OriginalContactPanel />
    </main>
  );
}

export function OriginalNosotrosPage() {
  return (
    <main>
      <OriginalPageIntro
        eyebrow="Nosotros"
        title="Innovación y tradición en cada pieza."
        copy="Esta adaptación conserva el tono de la propuesta original y organiza la historia de la marca como una experiencia editorial coherente."
        actions={
          <>
            <Button href={`${originalBase}/productos`}>Ver colecciones</Button>
            <Button href="https://www.youtube.com/watch?v=QjTSYHUnz0w" variant="dark" external>
              Ver video
            </Button>
          </>
        }
      />
      <OriginalStoryGrid />
      <section className="bg-[#0d0c0a] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Pasado y presente"
            title="Una industria venezolana que sigue escribiendo historia."
            copy="La narrativa del diseño original se apoya en hitos, presencia visual y el vínculo entre manufactura, diseño y proyección comercial."
            inverse
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="rounded-[28px] border border-warm/10 bg-warm/[0.04] p-7">
              <p className="text-sm leading-7 text-warm/64">
                Cerámica Carabobo ha combinado capacidad productiva, alianzas tecnológicas, evolución de formatos y lectura de mercado para mantenerse vigente.
              </p>
              <div className="mt-8 grid gap-3">
                {[
                  "Laboratorio central y sofisticación técnica",
                  "Expansión industrial y exportación",
                  "Tecnología Inkjet y automatización",
                  "Evolución hacia grandes formatos y rectificado"
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-warm/10 bg-black/20 px-4 py-4 text-sm text-warm/72">
                    {item}
                  </div>
                ))}
              </div>
            </article>
            <article className="relative min-h-[420px] overflow-hidden rounded-[28px]">
              <Image src={withBasePath("/images/hero-cipres.jpg")} alt="Cerámica Carabobo tradición industrial" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-warm">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-travertine">Experiencia Cerámica Carabobo</p>
                <p className="mt-3 max-w-xl text-sm leading-7 text-warm/70">
                  Una marca que conecta industria, diseño y permanencia en el imaginario venezolano.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

export function OriginalEncuentranosPage() {
  return (
    <main>
      <OriginalPageIntro
        eyebrow="Encuéntranos"
        title="Tenemos distribuidores en todo el país."
        copy="La adaptación del diseño original conserva la sobriedad visual y organiza la cobertura comercial en una experiencia lista para presentación pública."
        actions={
          <>
            <Button href={buildWhatsAppLink("Hola, quiero ubicar un distribuidor de Cerámica Carabobo.")} external>
              Hablar por WhatsApp
            </Button>
            <Button href={`${originalBase}/contacto`} variant="dark">
              Quiero ser distribuidor
            </Button>
          </>
        }
      />
      <OriginalLocatorGrid />
      <section className="bg-warm px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.78fr_1.22fr]">
          <article className="rounded-[28px] border border-obsidian/10 bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Cobertura</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-obsidian">Nuestros productos cada vez más cerca de ti.</h2>
            <p className="mt-4 text-sm leading-7 text-obsidian/62">
              Revisa ciudades clave, toma el contacto comercial y abre la ruta de atención adecuada para distribuidores o compradores.
            </p>
            <Button href={`${originalBase}/contacto?intencion=distribuidor`} className="mt-7">
              Quiero ser distribuidor
            </Button>
          </article>
          <article className="rounded-[28px] bg-obsidian p-6 text-warm shadow-soft">
            <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-warm/10 surface-line">
              <div className="absolute left-[18%] top-[24%] h-28 w-28 rounded-full border border-copper/30 bg-copper/10 blur-xl" />
              <div className="absolute right-[20%] top-[38%] h-32 w-32 rounded-full border border-carabobo/30 bg-carabobo/15 blur-xl" />
              <div className="absolute inset-6 rounded-2xl border border-warm/10" />
              <div className="absolute left-8 top-8 rounded-2xl border border-warm/10 bg-obsidian/85 p-4">
                <MapPin className="mb-3 h-5 w-5 text-copper" />
                <p className="text-sm font-semibold text-warm">Red nacional</p>
                <p className="mt-1 max-w-[220px] text-xs leading-5 text-warm/50">Carabobo, Falcón, Distrito Capital, Táchira, Lara, Miranda y Bolívar.</p>
              </div>
              <div className="absolute bottom-8 right-8 grid gap-3 sm:w-72">
                {["Distribuidores autorizados", "Atención comercial", "Cobertura por estado"].map((label) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-warm/10 bg-warm/8 p-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-copper" />
                    <span className="text-sm text-warm/76">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export function OriginalContactoPage() {
  return (
    <main>
      <OriginalPageIntro
        eyebrow="Contacto"
        title="Crecemos juntos, distribuimos excelencia."
        copy="La ruta de contacto del diseño original queda preservada con acciones claras para cotización, visita y seguimiento comercial."
        actions={
          <>
            <Button href={buildWhatsAppLink("Hola, quiero reservar una visita con Cerámica Carabobo.")} external>
              Reservar visita
            </Button>
            <Button href={`${originalBase}/encuentranos`} variant="dark">
              Encontrar distribuidor
            </Button>
          </>
        }
      />
      <OriginalContactPanel />
      <section className="bg-[#0d0c0a] px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Atención"
            title="Canales listos para seguir la conversación."
            copy="Nada queda huérfano: cada CTA de esta versión abre WhatsApp, correo, teléfono o una ruta interna real."
            inverse
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Correo",
                copy: companyProfile.email,
                href: `mailto:${companyProfile.email}`,
                icon: Mail
              },
              {
                title: "Teléfono",
                copy: companyProfile.mainPhone,
                href: `tel:${companyProfile.mainPhone.replace(/\D/g, "")}`,
                icon: Phone
              },
              {
                title: "Video oficial",
                copy: "Abrir referencia audiovisual",
                href: "https://www.youtube.com/watch?v=QjTSYHUnz0w",
                icon: PlayCircle
              },
              {
                title: "Productos",
                copy: "Explorar catálogo preservado",
                href: `${originalBase}/productos`,
                icon: ArrowUpRight
              }
            ].map((item) => {
              const Icon = item.icon;
              const external = item.href.startsWith("http") || item.href.startsWith("mailto:") || item.href.startsWith("tel:");

              const content = (
                <>
                  <Icon className="mb-10 h-6 w-6 text-copper" />
                  <h3 className="font-heading text-2xl font-semibold text-warm">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-warm/58">{item.copy}</p>
                </>
              );

              return external ? (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="block rounded-[24px] border border-warm/10 bg-warm/[0.04] p-7 transition hover:-translate-y-1 hover:border-copper/35"
                >
                  {content}
                </a>
              ) : (
                <Link
                  key={item.title}
                  href={item.href}
                  className="block rounded-[24px] border border-warm/10 bg-warm/[0.04] p-7 transition hover:-translate-y-1 hover:border-copper/35"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
