"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { MapPin, PhoneCall, Search } from "lucide-react";
import { distributors, distributorStates } from "@/data/catalog/distributors";
import { buildWhatsAppLink } from "@/lib/commerce";

export function V2LocatorPage() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("Todos");
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(
    () =>
      distributors.filter((item) => {
        const matchesState = state === "Todos" || item.state === state;
        const haystack = `${item.name} ${item.state} ${item.city} ${item.address}`.toLowerCase();
        const matchesQuery = !deferredQuery.trim() || haystack.includes(deferredQuery.trim().toLowerCase());
        return matchesState && matchesQuery;
      }),
    [deferredQuery, state]
  );

  return (
    <main className="bg-[#0a0a0a] text-white">
      <section className="px-4 pb-12 pt-32 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0b7b7]">Locator V2</p>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.94] text-balance md:text-7xl">
            Encuentra distribuidores con una experiencia tipo locator, no con una lista plana.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            Una experiencia de búsqueda y contacto diseñada para ubicar distribuidores de forma clara, rápida y comercial.
          </p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="rounded-[34px] border border-white/10 bg-[linear-gradient(135deg,#181818_0%,#0d0d0d_75%)] p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Cobertura comercial</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Una vista premium de la red de atención y distribución.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-300">
              Filtra por estado y ciudad, abre la ruta en Google Maps y conecta al usuario con el punto de venta o con el equipo comercial.
            </p>
            <div className="mt-8 grid gap-3">
              {["Carabobo", "Distrito Capital", "Lara", "Miranda", "Táchira", "Bolívar"].map((item) => (
                <div key={item} className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-stone-200">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid gap-4 rounded-[32px] border border-white/10 bg-white/5 p-5 lg:grid-cols-[1.1fr_0.9fr]">
              <label className="flex items-center gap-3 rounded-[22px] border border-white/10 bg-black/20 px-4 py-3">
                <Search className="h-4 w-4 text-stone-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-stone-500"
                  placeholder="Buscar por estado, ciudad o distribuidor"
                />
              </label>
              <select
                value={state}
                onChange={(event) => setState(event.target.value)}
                className="rounded-[22px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none"
              >
                <option>Todos</option>
                {distributorStates.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {visible.map((item) => (
                <article key={item.id} className="rounded-[30px] border border-white/10 bg-white/5 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">
                    {item.city}, {item.state}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold text-white">{item.name}</h3>
                  <div className="mt-4 space-y-3 text-sm leading-7 text-stone-300">
                    <p className="flex gap-3">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-carabobo" />
                      {item.address}
                    </p>
                    <p className="flex gap-3">
                      <PhoneCall className="mt-1 h-4 w-4 shrink-0 text-carabobo" />
                      {item.phone}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name} ${item.address}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center justify-center rounded-full bg-carabobo px-4 text-sm font-semibold text-white transition hover:bg-[#b40004]"
                    >
                      Cómo llegar
                    </a>
                    <a
                      href={`tel:${item.phone.split("/")[0].trim().replace(/\s/g, "")}`}
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Llamar
                    </a>
                    <a
                      href={buildWhatsAppLink(`Hola, quiero información del distribuidor ${item.name} en ${item.city}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      WhatsApp
                    </a>
                    <Link
                      href="/contacto?intencion=distribuidor"
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Quiero ser distribuidor
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {!visible.length ? (
              <div className="mt-5 rounded-[28px] border border-dashed border-white/15 bg-white/5 p-8 text-center">
                <p className="font-heading text-3xl font-semibold text-white">Sin resultados</p>
                <p className="mt-3 text-sm leading-7 text-stone-400">Prueba otra ciudad o vuelve a ver todos los estados.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setState("Todos");
                  }}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
                >
                  Limpiar búsqueda
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
