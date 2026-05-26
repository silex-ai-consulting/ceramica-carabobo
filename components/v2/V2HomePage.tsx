"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Factory, Layers3, PlayCircle, ShieldCheck, Sparkles, Warehouse } from "lucide-react";
import { environmentOptions, inspirationGallery } from "@/data/catalog/company";
import { products } from "@/data/catalog/products";
import { buildAssistantShare, buildWhatsAppLink } from "@/lib/commerce";
import { assistantPriorities, getDesignRecommendations, type AssistantPriority } from "@/lib/design-assistant";
import type { Environment, StylePreference } from "@/data/catalog/types";

const styleOptions: StylePreference[] = ["Moderno", "Cálido", "Lujo", "Rústico", "Minimalista", "Clásico"];

export function V2HomePage() {
  const [environment, setEnvironment] = useState<Environment>("Baño");
  const [style, setStyle] = useState<StylePreference>("Moderno");
  const [priority, setPriority] = useState<AssistantPriority>("Gran formato");
  const [materialEnvironment, setMaterialEnvironment] = useState<Environment>("Cocina");

  const assistantProducts = useMemo(
    () => getDesignRecommendations({ environment, style, priority }),
    [environment, style, priority]
  );

  const materialProducts = useMemo(
    () => products.filter((product) => product.environments.includes(materialEnvironment)).slice(0, 3),
    [materialEnvironment]
  );

  const assistantSelection = assistantProducts.map((product) => `${product.name} ${product.format}`).join(", ");

  return (
    <main className="bg-[#0a0a0a] text-white">
      <section className="relative min-h-screen overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="absolute inset-0">
          <Image src="/images/hero-cipres.jpg" alt="Showroom arquitectónico Cerámica Carabobo" fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(6,6,6,0.94)_0%,rgba(6,6,6,0.7)_38%,rgba(6,6,6,0.45)_55%,rgba(6,6,6,0.92)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(148,0,3,0.4),transparent_24%),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:auto,96px_96px,96px_96px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:min-h-[calc(100vh-9rem)] lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <div className="max-w-4xl pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#f0b7b7]">Diseño V2 · Vanguard Concept</p>
            <h1 className="mt-6 font-heading text-[clamp(3.2rem,8vw,7.2rem)] font-semibold leading-[0.9] text-balance">
              Industria cerámica
              <span className="block text-[#f0b7b7]">como experiencia</span>
              <span className="block">arquitectónica y comercial.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-200">
              Un showroom digital premium para una marca hecha en Venezuela, con narrativa cinematográfica, profundidad material y herramientas reales para vender mejor.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/productos" className="inline-flex min-h-12 items-center justify-center rounded-full bg-carabobo px-6 text-sm font-semibold text-white transition hover:bg-[#b40004]">
                Ver catálogo
              </Link>
              <a
                href={buildWhatsAppLink("Hola, quiero hablar con un asesor comercial de Cerámica Carabobo.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Hablar con asesor
              </a>
              <Link href="/encuentranos" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 px-6 text-sm font-semibold text-white transition hover:bg-white/10">
                Encontrar distribuidor
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:pb-8">
            <div className="rounded-[30px] border border-white/10 bg-white/8 p-6 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-300">Fabricación</p>
              <p className="mt-3 font-heading text-4xl font-semibold">1956</p>
              <p className="mt-3 text-sm leading-7 text-stone-300">Una trayectoria industrial que respalda permanencia, escala y conocimiento del mercado.</p>
            </div>
            <div className="rounded-[30px] border border-carabobo/25 bg-carabobo/10 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f8d5d5]">Gran formato</p>
              <p className="mt-3 font-heading text-4xl font-semibold">60x120</p>
              <p className="mt-3 text-sm leading-7 text-stone-200">Piezas XL y líneas rectificadas para un portafolio que se siente internacional.</p>
            </div>
            <div className="rounded-[30px] border border-white/10 bg-[#111111] p-6 sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">Ritmo comercial</p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-[22px] bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">Catálogo navegable</p>
                  <p className="mt-2 text-sm text-stone-300">Búsqueda, filtros, comparador y cotización por referencia.</p>
                </div>
                <div className="rounded-[22px] bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">Distribuidores</p>
                  <p className="mt-2 text-sm text-stone-300">Filtro por ciudad y enlaces directos a llamada, WhatsApp y ruta.</p>
                </div>
                <div className="rounded-[22px] bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">Asistente local</p>
                  <p className="mt-2 text-sm text-stone-300">Listo para evolucionar a una IA comercial real cuando se conecte backend.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0b7b7]">Material Explorer</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Explora por ambiente con una interfaz de showroom.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-300">
              Baños, cocinas, salas, fachadas, exteriores y comercios con una lectura visual más inmersiva que la del V1.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {environmentOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMaterialEnvironment(item)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    item === materialEnvironment ? "bg-carabobo text-white" : "border border-white/12 text-stone-300 hover:bg-white/8"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative overflow-hidden rounded-[34px] border border-white/10">
              <Image
                src={inspirationGallery.find((item) => item.environment === materialEnvironment)?.image ?? "/images/hero-cipres.jpg"}
                alt={`Inspiración para ${materialEnvironment}`}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-300">{materialEnvironment}</p>
                <h3 className="mt-2 font-heading text-3xl font-semibold text-white">
                  {inspirationGallery.find((item) => item.environment === materialEnvironment)?.name}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-stone-200">
                  {inspirationGallery.find((item) => item.environment === materialEnvironment)?.description}
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              {materialProducts.map((product) => (
                <article key={product.id} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">{product.collection}</p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold text-white">{product.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-300">{product.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-carabobo/15 px-3 py-1 text-xs font-semibold text-[#f4cccc]">
                      {product.format}
                    </span>
                    {product.finishes.slice(0, 2).map((finish) => (
                      <span key={finish} className="rounded-full border border-white/10 px-3 py-1 text-xs text-stone-300">
                        {finish}
                      </span>
                    ))}
                  </div>
                  <Link href="/productos" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#f0b7b7]">
                    Ver en catálogo
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f3eee7] px-4 py-20 text-stone-950 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[34px] bg-[#111111] p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Grandes formatos</p>
              <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
                Piezas XL para una lectura más limpia, precisa y global.
              </h2>
              <p className="mt-5 text-sm leading-7 text-stone-300">
                La propuesta V2 coloca el gran formato como argumento visual y comercial: menos ruido, más continuidad y más protagonismo para la arquitectura.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {[
                { title: "Tecnología y consistencia", icon: Factory, copy: "Procesos pensados para sostener calidad, repetibilidad y confianza comercial." },
                { title: "Materialidad contemporánea", icon: Layers3, copy: "Piedra, madera y superficies neutras reinterpretadas desde una estética más internacional." },
                { title: "Respaldo de marca", icon: ShieldCheck, copy: "Historia, fabricación nacional y vocación de largo plazo como señal de seguridad para el comprador." },
                { title: "Cobertura comercial", icon: Warehouse, copy: "Distribuidores, atención directa y recorridos de compra claros dentro de la web." }
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <article key={item.title} className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8e3e3] text-carabobo">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-heading text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-stone-600">{item.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[0.82fr_1.18fr]">
          <div className="rounded-[34px] border border-white/10 bg-white/5 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f0b7b7]">Asistente de Diseño Cerámico</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Un recomendador demo con lógica local y lenguaje premium.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-300">
              Esta capa está preparada para conectarse más adelante con una IA real, CRM o inventario. Hoy funciona como demo comercial elegante.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <p className="mb-2 text-sm font-semibold text-white">Ambiente</p>
                <div className="flex flex-wrap gap-2">
                  {environmentOptions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setEnvironment(item)}
                      className={`rounded-full px-4 py-2 text-sm transition ${
                        item === environment ? "bg-carabobo text-white" : "border border-white/12 text-stone-300 hover:bg-white/8"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-white">Estilo</p>
                <div className="flex flex-wrap gap-2">
                  {styleOptions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setStyle(item)}
                      className={`rounded-full px-4 py-2 text-sm transition ${
                        item === style ? "bg-white text-stone-950" : "border border-white/12 text-stone-300 hover:bg-white/8"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-white">Prioridad</p>
                <div className="flex flex-wrap gap-2">
                  {assistantPriorities.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPriority(item)}
                      className={`rounded-full px-4 py-2 text-sm transition ${
                        item === priority ? "bg-[#f0b7b7] text-stone-950" : "border border-white/12 text-stone-300 hover:bg-white/8"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <a
              href={buildAssistantShare(assistantSelection || "Selección por definir")}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
            >
              Enviar selección por WhatsApp
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {assistantProducts.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5">
                <div className="relative aspect-[4/3]">
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 1280px) 24vw, (min-width: 768px) 45vw, 100vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">{product.collection}</p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold text-white">{product.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-300">{product.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-carabobo/15 px-3 py-1 text-xs font-semibold text-[#f4cccc]">
                      {product.format}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-stone-300">
                      {product.style}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3eee7] px-4 py-20 text-stone-950 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-carabobo">Cerámica Lab</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Contenido técnico, redes y aprendizaje como activo de marca.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              En lugar de repetir una sección tradicional de redes, el V2 propone una capa editorial y de inspiración para reforzar autoridad.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://www.instagram.com/ceramicacarabobo/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800">Instagram</a>
              <a href="https://www.youtube.com/@ceramicacarabobove" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-stone-900/10 px-5 text-sm font-semibold text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo">YouTube</a>
              <a href="https://www.tiktok.com/@ceramicacarabobo.ve?_t=ZM-8wA11fsLO5N&_r=1" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-stone-900/10 px-5 text-sm font-semibold text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo">TikTok</a>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <Sparkles className="h-6 w-6 text-carabobo" />
              <h3 className="mt-5 font-heading text-2xl font-semibold">Inspiración técnica</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">Espacios, formatos y combinaciones explicados desde la venta y la especificación.</p>
            </article>
            <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <PlayCircle className="h-6 w-6 text-carabobo" />
              <h3 className="mt-5 font-heading text-2xl font-semibold">Academia cerámica</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">Una narrativa pensada para integrarse luego con video, tutoriales o activaciones de producto.</p>
              <a href="https://www.youtube.com/watch?v=QjTSYHUnz0w" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-carabobo transition hover:text-[#b40004]">
                Ver video de referencia
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl rounded-[38px] border border-white/10 bg-[linear-gradient(135deg,#1a1a1a_0%,#0b0b0b_70%)] p-8 text-white shadow-[0_40px_110px_rgba(0,0,0,0.28)]">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Red comercial</p>
              <h2 className="mt-4 max-w-3xl font-heading text-4xl font-semibold text-balance md:text-5xl">
                Distribuidores, asesoría y reserva de visitas sin botones muertos.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-300">
                El V2 cierra con acciones claras: encontrar distribuidor, preparar una visita o iniciar una relación comercial como distribuidor.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link href="/encuentranos" className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]">
                Encontrar distribuidor
              </Link>
              <Link href="/contacto?intencion=distribuidor" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10">
                Quiero ser distribuidor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
