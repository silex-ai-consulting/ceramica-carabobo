import type { Metadata } from "next";
import { ContactSection } from "@/components/home/ContactSection";
import { DesignAssistant } from "@/components/home/DesignAssistant";
import { DistributorPreview } from "@/components/home/DistributorPreview";
import { FeaturedShowcase } from "@/components/home/FeaturedShowcase";
import { HeroSection } from "@/components/home/HeroSection";
import { HistorySection } from "@/components/home/HistorySection";
import { InspirationSection } from "@/components/home/InspirationSection";
import { PageHero } from "@/components/commerce/PageHero";
import { ProductCatalog } from "@/components/commerce/ProductCatalog";
import { brandPillars, companyProfile, timeline } from "@/data/catalog/company";
import { DistributorDirectory } from "@/components/commerce/DistributorDirectory";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/commerce/ContactForm";

export const v1Metadata: Record<string, Metadata> = {
  home: {
    title: "Diseño V1",
    description: "Diseño V1 preservado dentro de /designs/v1 para presentación."
  },
  products: {
    title: "Diseño V1 Productos",
    description: "Catálogo V1 preservado para presentación."
  },
  about: {
    title: "Diseño V1 Nosotros",
    description: "Página Nosotros del V1 preservada para presentación."
  },
  locator: {
    title: "Diseño V1 Encuéntranos",
    description: "Página Encuéntranos del V1 preservada para presentación."
  },
  contact: {
    title: "Diseño V1 Contacto",
    description: "Página Contacto del V1 preservada para presentación."
  }
};

export function V1HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedShowcase />
      <HistorySection />
      <InspirationSection />
      <DesignAssistant />
      <DistributorPreview />
      <ContactSection />
    </main>
  );
}

export function V1ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Catálogo avanzado"
        title="Explora productos por nombre, acabado, formato y uso recomendado."
        copy="La página de productos V1 opera como herramienta comercial: filtra, compara, calcula consumo y consulta disponibilidad o cotización por referencia."
        chips={["Búsqueda por nombre", "Filtros comerciales", "Comparador simple", "Calculadora de m²"]}
      />
      <ProductCatalog />
    </main>
  );
}

export function V1NosotrosPage() {
  return (
    <main>
      <PageHero
        eyebrow="Nosotros"
        title="Industria, tradición y evolución para una marca venezolana con estándares internacionales."
        copy="La propuesta V1 presenta a Cerámica Carabobo como una compañía con legado productivo, foco en diseño comercial y capacidad de adaptación tecnológica."
        chips={["Desde 1956", "Hecho en Venezuela", "Tecnología", "Liderazgo industrial"]}
      />

      <section className="bg-[#f5f1eb] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {brandPillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article key={pillar.title} className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8e3e3] text-carabobo">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-heading text-2xl font-semibold text-stone-950">{pillar.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{pillar.copy}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-14 rounded-[34px] bg-white p-6 shadow-soft sm:p-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-carabobo">Línea de tiempo</p>
              <h2 className="mt-4 font-heading text-4xl font-semibold text-stone-950 md:text-5xl">
                Hitos que explican por qué la marca sigue siendo relevante.
              </h2>
            </div>
            <div className="mt-10 grid gap-4">
              {timeline.map((item) => (
                <article key={`${item.year}-${item.title}`} className="rounded-[28px] border border-stone-900/10 bg-[#f7f3ee] p-5">
                  <div className="grid gap-3 md:grid-cols-[100px_1fr]">
                    <p className="font-heading text-3xl font-semibold text-carabobo">{item.year}</p>
                    <div>
                      <h3 className="font-heading text-2xl font-semibold text-stone-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-stone-600">{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function V1EncuentranosPage() {
  return (
    <main>
      <PageHero
        eyebrow="Encuéntranos"
        title="Ubica distribuidores por estado, ciudad y punto de atención."
        copy="La experiencia V1 de distribuidores mejora la búsqueda, acelera el contacto y deja la base preparada para futuras integraciones con mapas."
        chips={["Estados", "Ciudades", "Llamada", "Cómo llegar"]}
      />
      <DistributorDirectory />
      <section className="bg-white px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl rounded-[34px] bg-[#111111] p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-300">Expansión comercial</p>
          <h2 className="mt-4 max-w-3xl font-heading text-4xl font-semibold text-balance md:text-5xl">
            ¿Quieres distribuir Cerámica Carabobo en tu zona?
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-300">
            La plataforma ya incluye un flujo claro para captar nuevos distribuidores y redirigirlos al equipo comercial.
          </p>
          <Button href="/designs/v1/contacto?intencion=distribuidor" variant="dark" className="mt-7">
            Quiero ser distribuidor
          </Button>
        </div>
      </section>
    </main>
  );
}

export function V1ContactoPage({
  defaultInterest = "Solicitud comercial"
}: {
  defaultInterest?: string;
}) {
  return (
    <main>
      <PageHero
        eyebrow="Contacto"
        title="Una experiencia comercial más clara para cotizar, consultar y crecer la red."
        copy="La página de contacto V1 funciona como hub comercial y no como un cierre genérico del sitio."
        chips={["Cotización", "Atención comercial", "Distribuidores", "Asesoría"]}
      />
      <section className="bg-[#f5f1eb] px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Dirección</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">{companyProfile.headquarters}</p>
            </article>
            <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Atención</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">{companyProfile.schedule}</p>
            </article>
            <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Canales</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {companyProfile.mainPhone} · {companyProfile.valenciaPhone} · {companyProfile.guacaraPhone}
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-600">{companyProfile.email}</p>
            </article>
          </div>

          <ContactForm defaultInterest={defaultInterest} />
        </div>
      </section>
    </main>
  );
}
