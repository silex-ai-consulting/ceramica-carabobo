import { timeline } from "@/data/catalog/company";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HistorySection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Desde 1956"
            title="Tradición industrial, evolución tecnológica y visión de largo plazo."
            copy="La historia de la marca no se cuenta como nostalgia, sino como prueba de permanencia, capacidad y adaptación."
          />
          <Button href="/designs/v1/nosotros" className="mt-8">
            Conocer la trayectoria
          </Button>
        </div>

        <div className="grid gap-4">
          {timeline.slice(0, 5).map((item) => (
            <article key={item.year} className="rounded-[28px] border border-stone-900/10 bg-[#f7f3ee] p-5">
              <div className="grid gap-3 md:grid-cols-[90px_1fr]">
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
    </section>
  );
}
