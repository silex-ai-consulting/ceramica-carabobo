import Link from "next/link";
import { Globe, Layers3, LayoutTemplate, MonitorPlay, PanelsTopLeft } from "lucide-react";
import { PreviewFrame } from "@/components/presentation/PreviewFrame";
import { presentationDesigns } from "@/data/presentation/designs";

const quickAccess = [
  {
    label: "Diseño Original",
    href: "/designs/original",
    copy: "Primera propuesta integrada para comparar el punto de partida visual."
  },
  {
    label: "Diseño V1",
    href: "/designs/v1",
    copy: "Concepto corporativo premium con estética clara y comercial."
  },
  {
    label: "Diseño V2",
    href: "/",
    copy: "Propuesta vanguardista, oscura y cinematográfica."
  },
  {
    label: "Diseño V3",
    href: "/designs/v3",
    copy: "Propuesta conmemorativa 70 aniversario, clara, cálida y comercial."
  }
] as const;

const presentationSteps = [
  {
    title: "Comenzar por V3",
    copy: "La propuesta conmemorativa y comercial enfocada en 70 aniversario, catálogo por series y experiencia para distribuidores."
  },
  {
    title: "Comparar con V2",
    copy: "Una visión más cinematográfica y vanguardista para contrastar estilos de dirección visual."
  },
  {
    title: "Revisar V1 y Original",
    copy: "Versiones preservadas para comparar la evolución del concepto y la estructura inicial."
  },
  {
    title: "Contrastar con la web actual",
    copy: "Referencia externa para revisar el punto de partida institucional."
  }
] as const;

function getRouteAction(label: string) {
  if (label === "Inicio") {
    return "Abrir inicio";
  }

  if (label === "Productos") {
    return "Ver productos";
  }

  if (label === "Nosotros") {
    return "Ver nosotros";
  }

  if (label === "Encuéntranos") {
    return "Ver encuéntranos";
  }

  return "Ver contacto";
}

export function PresentationHub() {
  return (
    <main className="bg-[#efe9e1]">
      <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(148,0,3,0.12),transparent_25%),linear-gradient(180deg,rgba(255,255,255,0.46),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-5xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-carabobo">Presentación comercial</p>
            <h1 className="mt-5 font-heading text-5xl font-semibold leading-[0.94] text-stone-950 md:text-7xl">
              Compara la evolución del proyecto desde una sola presentación.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
              Aquí se reúnen la web actual, las versiones preservadas y la propuesta V3 para revisar dirección visual, navegación, catálogo, distribuidores, historia y contacto comercial.
            </p>
          </div>

          <div className="mt-10 grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="rounded-[34px] bg-[#111111] p-7 text-white shadow-[0_35px_100px_rgba(0,0,0,0.2)]">
              <div className="flex items-center gap-3">
                <MonitorPlay className="h-5 w-5 text-[#f0b7b7]" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Recorrido recomendado</p>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {presentationSteps.map((step) => (
                  <div key={step.title} className="rounded-[24px] bg-white/5 p-5">
                    <p className="font-heading text-2xl font-semibold">{step.title}</p>
                    <p className="mt-2 text-sm leading-7 text-stone-300">{step.copy}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[34px] border border-stone-900/10 bg-white p-7 shadow-soft">
              <div className="flex items-center gap-3">
                <PanelsTopLeft className="h-5 w-5 text-carabobo" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Versiones disponibles</p>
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
                  <p className="mt-1 text-sm leading-6 text-stone-600">Sitio oficial actual para contrastar contenido, estructura e identidad.</p>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-3">
            <div className="rounded-[28px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <LayoutTemplate className="h-5 w-5 text-carabobo" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Qué puede revisar el cliente</p>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-7 text-stone-600">
                <p>Todas las propuestas están reunidas en esta presentación para comparar dirección visual, navegación, catálogo, contacto y experiencia comercial.</p>
                <p>Cada versión conserva sus páginas internas: inicio, productos, nosotros, encuéntranos y contacto.</p>
                <p>La referencia oficial se abre en una pestaña externa para comparar con la web actual.</p>
              </div>
            </div>

            <div className="rounded-[28px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <Layers3 className="h-5 w-5 text-carabobo" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Versiones comparables</p>
              </div>
              <p className="mt-5 text-sm leading-7 text-stone-600">
                Cada propuesta se puede abrir completa para revisar ritmo visual, jerarquía comercial, catálogo, historia de marca y rutas de conversión.
              </p>
            </div>

            <div className="rounded-[28px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-carabobo" />
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Referencia oficial</p>
              </div>
              <p className="mt-5 text-sm leading-7 text-stone-600">
                El sitio actual de Cerámica Carabobo se mantiene como punto de comparación externo.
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
                          {getRouteAction(route.label)}
                        </a>
                      ) : (
                        <Link
                          key={route.path}
                          href={route.path}
                          className="rounded-[20px] border border-stone-900/10 px-4 py-3 text-sm font-semibold text-stone-700 transition hover:border-carabobo/30 hover:text-carabobo"
                        >
                          {getRouteAction(route.label)}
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
                      Abrir versión completa
                    </a>
                  ) : (
                    <Link
                      href={design.baseUrl}
                      className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                    >
                      Abrir versión completa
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
