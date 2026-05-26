import Link from "next/link";
import { presentationDesigns } from "@/data/presentation/designs";

export function PresentationHub() {
  return (
    <section className="bg-[#f3efe8] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-carabobo">Presentación</p>
          <h1 className="mt-5 font-heading text-5xl font-semibold leading-[0.95] text-stone-950 md:text-7xl">
            Un dashboard para abrir cada concepto sin hablar de ramas ni carpetas.
          </h1>
          <p className="mt-6 text-lg leading-8 text-stone-600">
            Esta página permite saltar entre la referencia externa, el Diseño V1 preservado y el Diseño V2 en desarrollo usando rutas reales y enlaces configurables.
          </p>
        </div>

        <div className="mt-12 grid gap-5 xl:grid-cols-3">
          {presentationDesigns.map((design) => (
            <article key={design.id} className="rounded-[32px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">{design.version}</p>
                  <h2 className="mt-2 font-heading text-3xl font-semibold text-stone-950">{design.name}</h2>
                </div>
                <span className="rounded-full bg-[#f8e3e3] px-3 py-1 text-xs font-semibold text-carabobo">
                  {design.badge}
                </span>
              </div>
              <p className="mt-4 text-sm font-semibold text-stone-800">{design.concept}</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">{design.description}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">{design.status}</p>

              <div className="mt-6 grid gap-3">
                {design.routes.map((route) =>
                  design.isExternal ? (
                    <a
                      key={route.path}
                      href={`${design.baseUrl}${route.path}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[20px] border border-stone-900/10 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:border-carabobo/30 hover:text-carabobo"
                    >
                      Abrir {route.label}
                    </a>
                  ) : (
                    <Link
                      key={route.path}
                      href={route.path}
                      className="rounded-[20px] border border-stone-900/10 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:border-carabobo/30 hover:text-carabobo"
                    >
                      Abrir {route.label}
                    </Link>
                  )
                )}
              </div>

              <div className="mt-6 space-y-2 text-sm text-stone-600">
                {design.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>

              {design.isExternal ? (
                <a
                  href={`${design.baseUrl}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Abrir diseño completo
                </a>
              ) : (
                <Link
                  href={design.baseUrl}
                  className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Abrir diseño completo
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
