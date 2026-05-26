import Image from "next/image";
import { inspirationGallery } from "@/data/catalog/company";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function InspirationSection() {
  return (
    <section className="bg-[#f5f1eb] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Inspiración por ambiente"
          title="Baños, cocinas, salas, exteriores, fachadas y comercios con una lectura premium y comercial."
          copy="Esta galería funciona como vitrina de inspiración y base para una futura integración con más ambientes, campañas y lanzamientos."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {inspirationGallery.map((item) => (
            <article key={item.name} className="group overflow-hidden rounded-[30px] border border-stone-900/10 bg-white shadow-soft">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={item.image} alt={item.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-200">{item.environment}</p>
                  <h3 className="mt-2 font-heading text-3xl font-semibold text-white">{item.name}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-stone-600">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
