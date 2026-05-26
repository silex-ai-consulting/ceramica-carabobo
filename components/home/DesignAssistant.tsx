"use client";

import { useState } from "react";
import Image from "next/image";
import { assistantRules, styleOptions } from "@/data/catalog/assistant";
import { environmentOptions } from "@/data/catalog/company";
import { products } from "@/data/catalog/products";
import { buildAssistantShare } from "@/lib/commerce";
import type { Environment, StylePreference } from "@/data/catalog/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DesignAssistant() {
  const [environment, setEnvironment] = useState<Environment>("Baño");
  const [style, setStyle] = useState<StylePreference>("Moderno");

  const recommendation =
    assistantRules.find((item) => item.environment === environment && item.style === style) ??
    assistantRules.find((item) => item.environment === environment) ??
    assistantRules[0];

  const suggestedProducts = products.filter((product) => recommendation.productSlugs.includes(product.slug));
  const selectionLabel = suggestedProducts.map((product) => `${product.name} ${product.format}`).join(", ");

  return (
    <section className="bg-[#111111] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Asistente de Diseño Cerámico"
          title="Primera versión de un asistente inteligente local, lista para evolucionar a una integración real con IA."
          copy="Hoy recomienda por ambiente y estilo usando lógica local estructurada. Mañana puede conectarse a un backend o a una API especializada sin rehacer la interfaz."
          inverse
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-semibold text-stone-200">1. Elige el ambiente</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {environmentOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setEnvironment(item)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    item === environment ? "bg-carabobo text-white" : "border border-white/10 text-stone-300 hover:border-white/25"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <p className="mt-8 text-sm font-semibold text-stone-200">2. Define el estilo</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {styleOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setStyle(item)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    item === style ? "bg-white text-stone-950" : "border border-white/10 text-stone-300 hover:border-white/25"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-[28px] bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">Recomendación</p>
              <p className="mt-3 text-sm leading-7 text-stone-300">{recommendation.intro}</p>
              <a
                href={buildAssistantShare(selectionLabel)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
              >
                Enviar selección por WhatsApp
              </a>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {suggestedProducts.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5">
                <div className="relative aspect-[4/3]">
                  <Image src={product.image} alt={`${product.name} de Cerámica Carabobo`} fill className="object-cover" sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 100vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">{product.collection}</p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold text-white">{product.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-300">{product.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
