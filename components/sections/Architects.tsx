import { architectTools } from "@/data/siteData";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Architects() {
  return (
    <section id="arquitectos" className="bg-[#11100e] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Arquitectos y diseñadores"
            title="Un portal técnico para decidir con claridad."
            copy="Catálogos, texturas, formatos, asesoría y muestras en una experiencia pensada para especificadores."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {architectTools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Reveal key={tool.label} delay={index * 0.04}>
                <div className="rounded-2xl border border-warm/10 bg-warm/[0.04] p-6 transition hover:-translate-y-1 hover:bg-warm/[0.065]">
                  <Icon className="mb-7 h-6 w-6 text-copper" />
                  <p className="font-heading text-xl font-semibold text-warm">{tool.label}</p>
                  <div className="mt-6 h-2 rounded-full bg-warm/10">
                    <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-copper to-travertine" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-10">
          <Button href="/#contacto">Solicitar información técnica</Button>
        </Reveal>
      </div>
    </section>
  );
}
