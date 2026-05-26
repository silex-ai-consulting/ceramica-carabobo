import Image from "next/image";
import { spaces } from "@/data/siteData";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Spaces() {
  return (
    <section id="espacios" className="bg-warm px-4 py-24 text-obsidian sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Experiencia por espacio"
            title="Renovar no empieza con una pieza. Empieza con una atmósfera."
            copy="Cada ambiente pide una lectura distinta de luz, textura y continuidad visual."
          />
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {spaces.map((space, index) => {
            const Icon = space.icon;
            return (
              <Reveal key={space.name} delay={index * 0.05}>
                <article className="group relative min-h-[360px] overflow-hidden rounded-[24px] bg-obsidian text-warm">
                  <Image src={space.image} alt={space.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <Icon className="mb-5 h-6 w-6 text-travertine" />
                    <h3 className="font-heading text-3xl font-semibold">{space.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-warm/72">{space.copy}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
