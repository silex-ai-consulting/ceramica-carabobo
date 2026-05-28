import Image from "next/image";
import { commercialBenefits, largeFormats } from "@/data/catalog/company";
import { products } from "@/data/catalog/products";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedShowcase() {
  const featured = products.filter((product) => product.featured);

  return (
    <section className="bg-[#f5f1eb] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Home comercial"
          title="Productos destacados, argumentos de venta y un lenguaje visual a la altura del liderazgo de marca."
          copy="La propuesta deja de ser una simple landing para convertirse en una plataforma preparada para catálogo, cotización, distribuidores y crecimiento comercial."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {featured.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-[32px] border border-stone-900/10 bg-white shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image src={product.image} alt={`${product.name} de Cerámica Carabobo`} fill className="object-cover" sizes="(min-width: 1024px) 30vw, 100vw" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-carabobo">{product.collection}</p>
                <h3 className="mt-2 font-heading text-3xl font-semibold text-stone-950">{product.name}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{product.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#f7ebe9] px-3 py-1 text-xs font-semibold text-carabobo">
                    {product.format}
                  </span>
                  {product.finishes.map((item) => (
                    <span key={item} className="rounded-full border border-stone-900/10 px-3 py-1 text-xs text-stone-600">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] bg-[#111111] p-7 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-300">Grandes formatos</p>
            <h3 className="mt-3 font-heading text-4xl font-semibold leading-tight">
              60x120 y líneas rectificadas para una lectura más internacional.
            </h3>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-stone-300">
              {largeFormats.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Button href="/designs/v1/productos" variant="dark" className="mt-7">
              Explorar formatos
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {commercialBenefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article key={benefit.title} className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8e3e3] text-carabobo">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-semibold text-stone-950">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{benefit.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
