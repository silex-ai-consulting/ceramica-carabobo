import { Reveal } from "@/components/ui/Reveal";

export function Manifesto() {
  return (
    <section id="nosotros" className="relative bg-obsidian px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-copper">Manifiesto</p>
          <h2 className="max-w-5xl font-heading text-4xl font-semibold leading-[1.04] text-warm text-balance md:text-6xl">
            No fabricamos solamente cerámica. Creamos superficies que transforman la forma en que se viven los espacios.
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-10 grid gap-6 border-t border-warm/10 pt-10 md:grid-cols-[0.75fr_1fr]">
          <p className="text-sm uppercase tracking-[0.24em] text-warm/45">Empresa líder en el mercado venezolano</p>
          <p className="max-w-3xl text-lg leading-8 text-warm/70">
            Cerámica Carabobo combina trayectoria industrial, diseño contemporáneo y calidad venezolana para ofrecer productos que elevan hogares, comercios y proyectos arquitectónicos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
