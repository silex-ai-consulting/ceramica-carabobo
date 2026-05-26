"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LayoutTemplate, X } from "lucide-react";
import { presentationDesigns } from "@/data/presentation/designs";

export function DesignModeButton() {
  const [open, setOpen] = useState(false);
  const designs = useMemo(() => presentationDesigns, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-white/95 px-4 py-3 text-sm font-semibold text-stone-900 shadow-soft backdrop-blur transition hover:border-carabobo/30 hover:text-carabobo"
      >
        <LayoutTemplate className="h-4 w-4" />
        Ver diseños
      </button>

      {open ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 px-4 py-8">
          <div className="max-h-full w-full max-w-6xl overflow-auto rounded-[34px] bg-[#f5f1eb] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.35)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-carabobo">Modo presentación</p>
                <h2 className="mt-3 font-heading text-4xl font-semibold text-stone-950">
                  Navega entre los diseños disponibles
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
                  Usa este panel o abre <Link href="/presentacion" className="font-semibold text-carabobo">/presentacion</Link> para comparar conceptos y saltar entre versiones completas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar selector de diseños"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-900/10 text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 grid gap-5 xl:grid-cols-3">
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
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">{design.status}</p>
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
                      Abrir diseño completo
                    </a>
                  ) : (
                    <Link
                      href={design.baseUrl}
                      onClick={() => setOpen(false)}
                      className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                    >
                      Abrir diseño completo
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
