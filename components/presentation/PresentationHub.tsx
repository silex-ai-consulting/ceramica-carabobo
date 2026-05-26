import Link from "next/link";
import { presentationDesigns } from "@/data/presentation/designs";
import { PreviewFrame } from "@/components/presentation/PreviewFrame";

export function PresentationHub() {
  return (
    <main className="bg-[#efe9e1]">
      <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(148,0,3,0.12),transparent_25%),linear-gradient(180deg,rgba(255,255,255,0.46),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-5xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-carabobo">Sala de presentación</p>
            <h1 className="mt-5 font-heading text-5xl font-semibold leading-[0.94] text-stone-950 md:text-7xl">
              Compara la referencia original, el Diseño V1 y el Diseño V2 desde un mismo escenario.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
              Esta ruta está pensada para una reunión comercial: abre cada experiencia completa, revisa productos, historia, locator y contacto sin hablar de ramas ni estructura técnica.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[34px] bg-[#111111] p-7 text-white shadow-[0_35px_100px_rgba(0,0,0,0.2)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Cómo presentar</p>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div className="rounded-[24px] bg-white/5 p-5">
                  <p className="font-heading text-2xl font-semibold">Abrir V2</p>
                  <p className="mt-2 text-sm leading-7 text-stone-300">Usa `http://localhost:3000/` para mostrar la propuesta vanguardista actual.</p>
                </div>
                <div className="rounded-[24px] bg-white/5 p-5">
                  <p className="font-heading text-2xl font-semibold">Abrir V1</p>
                  <p className="mt-2 text-sm leading-7 text-stone-300">Usa `http://localhost:3000/designs/v1` para comparar la propuesta corporate premium.</p>
                </div>
                <div className="rounded-[24px] bg-white/5 p-5">
                  <p className="font-heading text-2xl font-semibold">Referencia original</p>
                  <p className="mt-2 text-sm leading-7 text-stone-300">Levanta la versión externa en `http://localhost:3001` para mostrar el punto de partida.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[34px] border border-stone-900/10 bg-white p-7 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Acceso rápido</p>
              <div className="mt-5 grid gap-3">
                <Link href="/" className="rounded-[20px] border border-stone-900/10 px-4 py-3 text-sm font-semibold text-stone-800 transition hover:border-carabobo/30 hover:text-carabobo">
                  Abrir V2 Home
                </Link>
                <Link href="/designs/v1" className="rounded-[20px] border border-stone-900/10 px-4 py-3 text-sm font-semibold text-stone-800 transition hover:border-carabobo/30 hover:text-carabobo">
                  Abrir V1 Home
                </Link>
                <a href="http://localhost:3001" target="_blank" rel="noreferrer" className="rounded-[20px] border border-stone-900/10 px-4 py-3 text-sm font-semibold text-stone-800 transition hover:border-carabobo/30 hover:text-carabobo">
                  Abrir referencia original
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-6">
          {presentationDesigns.map((design) => (
            <article key={design.id} className="rounded-[36px] border border-stone-900/10 bg-white p-6 shadow-soft sm:p-7">
              <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                <div>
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

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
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
                </div>

                <PreviewFrame
                  href={design.isExternal ? `${design.baseUrl}/` : design.baseUrl}
                  title={design.name}
                  isExternal={design.isExternal}
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
