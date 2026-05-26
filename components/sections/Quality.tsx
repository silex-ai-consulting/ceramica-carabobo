import { pillars } from "@/data/siteData";
import { Reveal } from "@/components/ui/Reveal";

export function Quality() {
  return (
    <section className="bg-warm px-4 py-24 text-obsidian sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Tecnología y calidad</p>
          <h2 className="max-w-5xl font-heading text-4xl font-semibold leading-[1.04] text-balance md:text-6xl">
            Hecho en Venezuela con los más altos estándares internacionales.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.07}>
                <article className="rounded-[24px] border border-obsidian/10 bg-white/55 p-7 shadow-[0_18px_60px_rgba(0,0,0,0.08)]">
                  <Icon className="mb-12 h-7 w-7 text-carabobo" />
                  <h3 className="font-heading text-2xl font-semibold">{pillar.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-obsidian/62">{pillar.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-12 grid gap-4 md:grid-cols-3">
          {["Producción nacional", "Distribuidores autorizados", "Formatos para proyectos modernos"].map((stat) => (
            <div key={stat} className="rounded-2xl border border-obsidian/10 p-6">
              <p className="font-heading text-4xl font-semibold">+</p>
              <p className="mt-2 text-sm text-obsidian/62">{stat}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
