import { timeline } from "@/data/catalog/company";

export function V2NosotrosPage() {
  return (
    <main className="bg-[#0a0a0a] text-white">
      <section className="px-4 pb-14 pt-32 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0b7b7]">Nosotros V2</p>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.94] text-balance md:text-7xl">
            De la materia prima al hogar, con una visión industrial que sigue evolucionando.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            El V2 convierte la página institucional en un relato visual más estratégico: origen, proceso, permanencia y ambición de marca.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="font-heading text-3xl font-semibold text-white">1956</p>
              <p className="mt-2 text-sm leading-7 text-stone-300">Inicio de una trayectoria industrial vinculada a superficies cerámicas en Venezuela.</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="font-heading text-3xl font-semibold text-white">Tecnología</p>
              <p className="mt-2 text-sm leading-7 text-stone-300">Evolución productiva y actualización continua para sostener competitividad.</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="font-heading text-3xl font-semibold text-white">Calidad</p>
              <p className="mt-2 text-sm leading-7 text-stone-300">Vocación de permanencia, consistencia y presencia comercial en el mercado.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-[34px] border border-white/10 bg-white/5 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Manifiesto</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Industria venezolana, tecnología, oficio y calidad como lenguaje de confianza.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-300">
              Cerámica Carabobo no se cuenta aquí como una empresa estática, sino como una organización que transformó capacidad productiva, exportó visión y se adaptó con tecnología para seguir vigente.
            </p>
          </article>
          <article className="rounded-[34px] bg-carabobo p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f7d7d7]">De la materia prima al hogar</p>
            <div className="mt-5 grid gap-4">
              {[
                "Selección de superficies y formatos con lectura arquitectónica.",
                "Procesos que buscan consistencia y confianza en obra.",
                "Portafolio pensado para hogar, comercio, fachada y renovación.",
                "Conexión entre planta, distribuidor y decisión de compra."
              ].map((item) => (
                <div key={item} className="rounded-[24px] bg-white/10 p-4 text-sm leading-7 text-white">
                  {item}
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            "Trayectoria industrial con lectura contemporánea y foco comercial.",
            "Del proceso productivo al lenguaje arquitectónico del producto.",
            "Fabricación nacional con altos estándares y visión internacional."
          ].map((item) => (
            <article key={item} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <p className="text-sm leading-7 text-stone-300">{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f3eee7] px-4 py-20 text-stone-950 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-carabobo">Timeline moderno</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Hitos que sostienen la narrativa del V2.
            </h2>
          </div>
          <div className="mt-10 grid gap-4">
            {timeline.map((item) => (
              <article key={`${item.year}-${item.title}`} className="rounded-[30px] border border-stone-900/10 bg-white p-5 shadow-soft">
                <div className="grid gap-3 md:grid-cols-[110px_1fr]">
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
    </main>
  );
}
