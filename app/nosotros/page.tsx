import type { Metadata } from "next";
import { brandPillars, timeline } from "@/data/catalog/company";
import { PageHero } from "@/components/commerce/PageHero";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Historia, evolución industrial, estándares y propuesta de valor de Cerámica Carabobo desde 1956."
};

export default function NosotrosPage() {
  return (
    <main>
      <PageHero
        eyebrow="Nosotros"
        title="Industria, tradición y evolución para una marca venezolana con estándares internacionales."
        copy="La nueva propuesta presenta a Cerámica Carabobo como una compañía con legado productivo, foco en diseño comercial y capacidad de adaptación tecnológica."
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
