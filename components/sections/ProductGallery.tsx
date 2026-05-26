"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { collections, productFilters } from "@/data/siteData";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function ProductGallery() {
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(collections[0]);

  const visible = useMemo(
    () => (filter === "Todos" ? collections : collections.filter((item) => item.spaces.includes(filter))),
    [filter]
  );

  return (
    <section className="bg-obsidian px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pb-32 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-copper">Productos</p>
            <h1 className="font-heading text-5xl font-semibold leading-[0.98] text-warm text-balance md:text-7xl">
              Galería de colecciones para renovar espacios exigentes.
            </h1>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-warm/65">
            Explora Zeus, Nogal e Hydra con filtros visuales por aplicación. Esta página queda lista para integrarse con catálogo real, fichas técnicas y CMS.
          </p>
        </div>

        <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
          {productFilters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm transition",
                filter === item
                  ? "border-warm bg-warm text-obsidian"
                  : "border-warm/12 bg-warm/[0.04] text-warm/62 hover:border-warm/30 hover:text-warm"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((item) => (
                <motion.button
                  layout
                  key={item.slug}
                  id={item.slug}
                  onClick={() => setSelected(item)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="group overflow-hidden rounded-[26px] border border-warm/10 bg-warm/[0.04] text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-copper">{item.tone}</p>
                    <h2 className="mt-2 font-heading text-3xl font-semibold text-warm">{item.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-warm/58">{item.description}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          <aside className="sticky top-28 h-fit rounded-[28px] border border-warm/10 bg-warm/[0.04] p-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={selected.image} alt={selected.name} fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 to-transparent" />
              <h3 className="absolute bottom-5 left-5 font-heading text-5xl font-semibold text-warm">{selected.name}</h3>
            </div>
            <div className="p-2 pt-6">
              <p className="text-sm leading-7 text-warm/68">{selected.description}</p>
              <div className="mt-6 grid gap-3">
                {selected.specs.map((spec) => (
                  <div key={spec} className="flex items-center justify-between rounded-2xl border border-warm/10 bg-obsidian/40 px-4 py-3">
                    <span className="text-sm text-warm/66">{spec}</span>
                    <span className="h-2 w-2 rounded-full bg-copper" />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-warm/10 px-3 py-1 text-xs text-warm/52">{tag}</span>
                ))}
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/#contacto">Solicitar información</Button>
                <Button href="/#distribuidores" variant="secondary">Dónde comprar</Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
