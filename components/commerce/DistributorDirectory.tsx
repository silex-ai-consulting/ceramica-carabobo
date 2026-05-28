"use client";

import { useDeferredValue, useState } from "react";
import { MapPin, PhoneCall, Search } from "lucide-react";
import { distributorStates, distributors } from "@/data/catalog/distributors";
import { buildWhatsAppLink } from "@/lib/commerce";

export function DistributorDirectory() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("Todos");
  const deferredQuery = useDeferredValue(query);

  const visible = distributors.filter((item) => {
    const matchesState = state === "Todos" || item.state === state;
    const haystack = `${item.name} ${item.city} ${item.state} ${item.address}`.toLowerCase();
    const matchesQuery = !deferredQuery.trim() || haystack.includes(deferredQuery.trim().toLowerCase());

    return matchesState && matchesQuery;
  });

  return (
    <section className="bg-[#f5f1eb] px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-4 rounded-[30px] border border-stone-900/10 bg-white p-5 shadow-soft md:grid-cols-[1.15fr_0.85fr] md:p-6">
          <label className="flex items-center gap-3 rounded-[22px] border border-stone-900/10 bg-[#f6f2ed] px-4 py-3">
            <Search className="h-4 w-4 text-stone-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400"
              placeholder="Buscar por ciudad, estado o distribuidor"
            />
          </label>
          <select
            value={state}
            onChange={(event) => setState(event.target.value)}
            className="rounded-[22px] border border-stone-900/10 bg-[#f6f2ed] px-4 py-3 text-sm text-stone-900 outline-none"
          >
            <option>Todos</option>
            {distributorStates.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <article key={item.id} className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">
                    {item.city}, {item.state}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold text-stone-950">{item.name}</h3>
                </div>
                <span className="rounded-full bg-[#f8e3e3] px-3 py-1 text-xs font-semibold text-carabobo">
                  {item.source === "real-site" ? "Web real" : "Ejemplo"}
                </span>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-6 text-stone-600">
                <p className="flex gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-carabobo" />
                  {item.address}
                </p>
                <p className="flex gap-3">
                  <PhoneCall className="mt-1 h-4 w-4 shrink-0 text-carabobo" />
                  {item.phone}
                </p>
              </div>
              {item.note ? <p className="mt-3 text-sm text-stone-500">{item.note}</p> : null}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name} ${item.address}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-center rounded-full bg-stone-950 px-4 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Cómo llegar
                </a>
                <a
                  href={`tel:${item.phone.split("/")[0].trim().replace(/\s/g, "")}`}
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-stone-900/10 px-4 text-sm font-semibold text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
                >
                  Llamar
                </a>
                <a
                  href={buildWhatsAppLink(`Hola, quiero información de ${item.name} en ${item.city}, ${item.state}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-stone-900/10 px-4 text-sm font-semibold text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
                >
                  WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>

        {!visible.length ? (
          <div className="mt-8 rounded-[28px] border border-dashed border-stone-900/15 bg-white p-8 text-center text-stone-600">
            No encontramos distribuidores con ese criterio. Prueba otro estado o una ciudad distinta.
          </div>
        ) : null}
      </div>
    </section>
  );
}
