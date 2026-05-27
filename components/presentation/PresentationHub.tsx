import Link from "next/link";
import { Globe, Layers3, LayoutTemplate, MonitorPlay, PanelsTopLeft } from "lucide-react";
import { PreviewFrame } from "@/components/presentation/PreviewFrame";
import { presentationDesigns } from "@/data/presentation/designs";

const quickAccess = [
  {
    label: "Diseno Original",
    href: "/designs/original",
    copy: "Abre la primera propuesta integrada en esta misma app."
  },
  {
    label: "Diseno V1",
    href: "/designs/v1",
    copy: "Compara el concepto corporate premium preservado."
  },
  {
    label: "Diseno V2",
    href: "/",
    copy: "Presenta la propuesta vanguardista actual."
  },
  {
    label: "Diseno V3",
    href: "/designs/v3",
    copy: "Muestra la nueva propuesta aniversario, clara, comercial y premium."
  }
] as const;

const presentationSteps = [
  {
    title: "Abrir V3",
    copy: "La nueva propuesta aniversario vive en /designs/v3 con home, productos, nosotros, encuentranos y contacto."
  },
  {
    title: "Abrir V2",
    copy: "La propuesta principal actual vive en la raiz del proyecto y tambien estara publica en GitHub Pages."
  },
  {
    title: "Abrir V1 y Original",
    copy: "Ambas versiones preservadas siguen disponibles para comparar el recorrido visual del proyecto."
  },
  {
    title: "Referencia oficial",
    copy: "La web real se abre en una nueva pestana desde ceramica-carabobo.com como contraste institucional."
  }
] as const;

export function PresentationHub() {
  return (
    <main className="bg-[#efe9e1]">
      <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(148,0,3,0.12),transparent_25%),linear-gradient(180deg,rgba(255,255,255,0.46),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-5xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-carabobo">Sala de presentacion</p>
            <h1 className="mt-5 font-heading text-5xl font-semibold leading-[0.94] text-stone-950 md:text-7xl">
              Compara la web real, el Diseno Original, el Diseno V1, el Diseno V2 y el nuevo Diseno V3 desde un mismo escenario.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
              Esta ruta esta pensada para reuniones comerciales: abre cada experiencia completa, navega producto, historia,
              distribuidores y contacto sin depender de ramas ni de un entorno local especifico.
            </p>
          </div>

          <div className="mt-10 grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="rounded-[34px] bg-[#111111] p-7 text-white shadow-[0_35px_100px_rgba(0,0,0,0.2)]">
              <div className="flex items-center gap-3">
                <MonitorPlay className="h-5 w-5 text-[#f0b7b7]" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Como presentar</p>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {presentationSteps.map((step) => (
                  <div key={step.title} className="rounded-[24px] bg-white/5 p-5">
                    <p className="font-heading text-2xl font-semibold">{step.title}</p>
                    <p className="mt-2 text-sm leading-7 text-stone-300">{step.copy}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-[24px] border border-white/10 bg-white/5 p-5 text-sm leading-7 text-stone-300">
                V2, V1, Diseno Original y V3 se ven desde la misma URL publica de GitHub Pages.
                La referencia externa real se abre desde <span className="font-semibold text-white">ceramica-carabobo.com</span>.
                Si quieres comparar una instancia vieja local, tambien puedes levantarla aparte en el puerto <span className="font-semibold text-white">3001</span>.
              </div>
            </div>

            <div className="rounded-[34px] border border-stone-900/10 bg-white p-7 shadow-soft">
              <div className="flex items-center gap-3">
                <PanelsTopLeft className="h-5 w-5 text-carabobo" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Acceso rapido</p>
              </div>
              <div className="mt-5 grid gap-3">
                {quickAccess.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-[22px] border border-stone-900/10 px-4 py-4 transition hover:border-carabobo/30 hover:bg-[#fcfaf7]"
                  >
                    <p className="text-sm font-semibold text-stone-900">{item.label}</p>
                    <p className="mt-1 text-sm leading-6 text-stone-600">{item.copy}</p>
                  </Link>
                ))}
                <a
                  href="https://ceramica-carabobo.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[22px] border border-stone-900/10 px-4 py-4 transition hover:border-carabobo/30 hover:bg-[#fcfaf7]"
                >
                  <p className="text-sm font-semibold text-stone-900">Web real de referencia</p>
                  <p className="mt-1 text-sm leading-6 text-stone-600">Abre el sitio oficial para contrastar contenido e identidad actual.</p>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-3">
            <div className="rounded-[28px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <LayoutTemplate className="h-5 w-5 text-carabobo" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Como ver todos los disenos</p>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-7 text-stone-600">
                <p>
                  <span className="font-semibold text-stone-900">V2:</span> en la raiz de la app y en la URL publica de GitHub Pages.
                </p>
                <p>
                  <span className="font-semibold text-stone-900">V1:</span> disponible en <span className="font-mono text-xs">/designs/v1</span>.
                </p>
                <p>
                  <span className="font-semibold text-stone-900">Original:</span> disponible en <span className="font-mono text-xs">/designs/original</span>.
                </p>
                <p>
                  <span className="font-semibold text-stone-900">V3:</span> disponible en <span className="font-mono text-xs">/designs/v3</span>.
                </p>
              </div>
            </div>

            <div className="rounded-[28px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <Layers3 className="h-5 w-5 text-carabobo" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">GitHub Pages</p>
              </div>
              <p className="mt-5 text-sm leading-7 text-stone-600">
                Esta demo queda preparada para export estatico con rutas publicas unificadas bajo
                <span className="ml-1 font-mono text-xs text-stone-900">/ceramica-carabobo</span>.
              </p>
            </div>

            <div className="rounded-[28px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-carabobo" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Referencia local opcional</p>
              </div>
              <p className="mt-5 text-sm leading-7 text-stone-600">
                Si durante la reunion quieres mostrar una instancia vieja local, puedes levantarla en el puerto
                <span className="mx-1 font-mono text-xs text-stone-900">3001</span>, pero la demo publica ya no depende de localhost.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-6">
          {presentationDesigns.map((design) => (
            <article key={design.id} className="rounded-[36px] border border-stone-900/10 bg-white p-6 shadow-soft sm:p-7">
              <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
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
                      Abrir diseno completo
                    </a>
                  ) : (
                    <Link
                      href={design.baseUrl}
                      className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                    >
                      Abrir diseno completo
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
