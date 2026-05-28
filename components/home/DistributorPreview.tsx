import { distributors } from "@/data/catalog/distributors";
import { distributorHighlights } from "@/data/catalog/company";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DistributorPreview() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <SectionHeading
              eyebrow="Encuéntranos"
              title="Directorio comercial preparado para ayudar al usuario a comprar, llamar o ubicarse más rápido."
              copy="La experiencia de distribuidores deja de ser una lista plana y se convierte en una herramienta comercial escalable."
            />
            <ul className="mt-6 space-y-3 text-sm leading-7 text-stone-600">
              {distributorHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/designs/v1/encuentranos">Buscar distribuidor</Button>
              <Button href="/designs/v1/contacto?intencion=distribuidor" variant="secondary">
                Quiero ser distribuidor
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {distributors.slice(0, 4).map((item) => (
              <article key={item.id} className="rounded-[28px] border border-stone-900/10 bg-[#f7f3ee] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">
                  {item.city}, {item.state}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-stone-950">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{item.address}</p>
                <p className="mt-2 text-sm font-semibold text-stone-800">{item.phone}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
