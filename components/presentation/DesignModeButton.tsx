"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Globe, LayoutTemplate, X } from "lucide-react";
import { presentationDesigns } from "@/data/presentation/designs";

export function DesignModeButton() {
  const [open, setOpen] = useState(false);
  const designs = useMemo(() => presentationDesigns, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-1/2 z-50 inline-flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-white/12 bg-[#111111]/88 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur transition hover:border-white/20 hover:bg-[#171717] sm:bottom-5 sm:left-5 sm:max-w-none sm:translate-x-0"
      >
        <LayoutTemplate className="h-4 w-4 text-[#f0b7b7]" />
        Ver disenos
      </button>

      {open ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/55 px-4 py-4 sm:items-center sm:py-8">
          <div className="max-h-[min(92vh,920px)] w-full max-w-6xl overflow-auto rounded-[34px] bg-[#f4efe8] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.35)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-carabobo">Modo presentacion</p>
                <h2 className="mt-3 font-heading text-4xl font-semibold text-stone-950">Navega entre los disenos disponibles</h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
                  Abre la referencia oficial, el Diseno Original, el V1 preservado, el V2 actual y el nuevo V3 sin salir de la demo.
                  Tambien puedes usar <Link href="/presentacion" className="font-semibold text-carabobo">/presentacion</Link> como sala principal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar selector de disenos"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-900/10 text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 grid gap-5 xl:grid-cols-2">
              {designs.map((design) => (
                <article key={design.id} className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">{design.version}</p>
                      <h3 className="mt-2 font-heading text-2xl font-semibold text-stone-950">{design.name}</h3>
                    </div>
                    <span className="rounded-full bg-[#f8e3e3] px-3 py-1 text-xs font-semibold text-carabobo">
                      {design.badge}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-stone-800">{design.concept}</p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{design.description}</p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-stone-950/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600">
                    {design.isExternal ? <Globe className="h-3.5 w-3.5" /> : <LayoutTemplate className="h-3.5 w-3.5" />}
                    {design.status}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {design.routes.map((route) =>
                      design.isExternal ? (
                        <a
                          key={route.path}
                          href={`${design.baseUrl}${route.path}`}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-stone-900/10 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:border-carabobo/30 hover:text-carabobo"
                        >
                          {route.label}
                        </a>
                      ) : (
                        <Link
                          key={route.path}
                          href={route.path}
                          onClick={() => setOpen(false)}
                          className="rounded-full border border-stone-900/10 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:border-carabobo/30 hover:text-carabobo"
                        >
                          {route.label}
                        </Link>
                      )
                    )}
                  </div>
                  <div className="mt-5 space-y-2 text-sm text-stone-600">
                    {design.notes.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </div>
                  {design.isExternal ? (
                    <a
                      href={`${design.baseUrl}/`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                    >
                      Abrir diseno completo
                    </a>
                  ) : (
                    <Link
                      href={design.baseUrl}
                      onClick={() => setOpen(false)}
                      className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                    >
                      Abrir diseno completo
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
