import Image from "next/image";
import { UploadCloud, WandSparkles } from "lucide-react";
import { collections } from "@/data/siteData";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/site";

export function AiVisualizer() {
  return (
    <section className="surface-line bg-obsidian px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-copper">Visualizador IA</p>
          <h2 className="font-heading text-4xl font-semibold leading-[1.03] text-warm text-balance md:text-6xl">
            Visualiza tu espacio antes de renovarlo.
          </h2>
          <p className="mt-6 text-lg leading-8 text-warm/68">
            Imagina subir una foto de tu cocina, baño o fachada y explorar cómo se verían diferentes revestimientos Cerámica Carabobo en segundos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/#visualizador">Probar visualizador</Button>
            <span className="inline-flex items-center rounded-full border border-warm/12 px-4 text-xs text-warm/50">
              Demo conceptual para futura integración de IA.
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div id="visualizador" className="glass overflow-hidden rounded-[28px] p-4">
            <div className="mb-4 flex items-center justify-between rounded-2xl border border-warm/10 bg-warm/[0.04] p-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-carabobo text-warm">
                  <WandSparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-warm">Studio Preview</p>
                  <p className="text-xs text-warm/48">Cocina · Zeus · Luz natural</p>
                </div>
              </div>
              <div className="hidden rounded-full bg-emerald-400/12 px-3 py-1 text-xs text-emerald-200 sm:block">Render listo</div>
            </div>
            <div className="grid gap-4 md:grid-cols-[0.78fr_1.22fr]">
              <div className="rounded-2xl border border-dashed border-warm/18 bg-obsidian/55 p-5">
                <UploadCloud className="mb-4 h-7 w-7 text-copper" />
                <p className="text-sm font-semibold text-warm">Sube una foto</p>
                <p className="mt-2 text-xs leading-5 text-warm/48">Cocina, baño, fachada o sala. El prototipo simula el flujo futuro.</p>
                <div className="mt-6 space-y-2">
                  {collections.map((item) => (
                    <div key={item.name} className="flex items-center justify-between rounded-xl border border-warm/10 bg-warm/[0.035] px-3 py-3">
                      <span className="text-sm text-warm/72">{item.name}</span>
                      <span className="h-3 w-3 rounded-full bg-copper" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative min-h-[360px] overflow-hidden rounded-2xl">
                <Image src={withBasePath("/images/zeus-cocina.png")} alt="Before after visualizador" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
                <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-warm/80">
                  <Image src={withBasePath("/images/aragon-griggio.jpg")} alt="Antes" fill className="object-cover grayscale" sizes="50vw" />
                  <span className="absolute left-4 top-4 rounded-full bg-obsidian/70 px-3 py-1 text-xs text-warm">Antes</span>
                </div>
                <span className="absolute right-4 top-4 rounded-full bg-warm px-3 py-1 text-xs font-semibold text-obsidian">Después</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
