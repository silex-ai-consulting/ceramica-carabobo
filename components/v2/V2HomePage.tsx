"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Factory,
  Layers3,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Warehouse
} from "lucide-react";
import { environmentOptions, inspirationGallery } from "@/data/catalog/company";
import { products } from "@/data/catalog/products";
import { buildAssistantShare, buildWhatsAppLink } from "@/lib/commerce";
import {
  assistantPriorities,
  getDesignRecommendations,
  type AssistantPriority
} from "@/lib/design-assistant";
import { withBasePath } from "@/lib/site";
import type { Environment, StylePreference } from "@/data/catalog/types";

const styleOptions: StylePreference[] = [
  "Moderno",
  "Cálido",
  "Lujo",
  "Rústico",
  "Minimalista",
  "Clásico"
];

const benefitCards = [
  {
    title: "Tecnología y consistencia",
    icon: Factory,
    copy: "Procesos orientados a calidad, repetibilidad y confianza comercial en cada proyecto."
  },
  {
    title: "Materialidad contemporánea",
    icon: Layers3,
    copy: "Piedra, madera y superficies neutras reinterpretadas con una lectura más arquitectónica."
  },
  {
    title: "Respaldo de marca",
    icon: ShieldCheck,
    copy: "Historia, fabricación nacional y visión de largo plazo como señal clara de seguridad."
  },
  {
    title: "Cobertura comercial",
    icon: Warehouse,
    copy: "Distribuidores, asesoría y recorridos de compra mejor conectados dentro de la web."
  }
];

export function V2HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"]
  });

  const frameScale = useTransform(scrollYProgress, [0, 0.45, 1], shouldReduceMotion ? [1, 1, 1] : [0.92, 1, 1.03]);
  const frameY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [40, -30]);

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

  const environmentHighlight =
    inspirationGallery.find((item) => item.environment === materialEnvironment) ?? inspirationGallery[0];

  const assistantSelection = assistantProducts
    .map((product) => `${product.name} ${product.format}`)
    .join(", ");

  return (
    <main className="bg-[#0a0a0a] text-white">
      <section className="relative min-h-screen overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="absolute inset-0">
          <Image
            src={withBasePath("/images/hero-cipres.jpg")}
            alt="Showroom arquitectónico Cerámica Carabobo"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(106deg,rgba(6,6,6,0.95)_0%,rgba(6,6,6,0.74)_38%,rgba(6,6,6,0.46)_58%,rgba(6,6,6,0.92)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:92px_92px]" />
          {!shouldReduceMotion ? (
            <>
              <motion.div
                animate={{ x: [0, 30, 0], y: [0, 25, 0] }}
                transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute -left-20 top-12 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(148,0,3,0.48),transparent_70%)] blur-3xl"
              />
              <motion.div
                animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
                transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(214,202,183,0.18),transparent_70%)] blur-3xl"
              />
            </>
          ) : null}
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:min-h-[calc(100vh-9rem)] lg:grid-cols-[1.06fr_0.94fr] lg:items-end">
          <div className="max-w-4xl pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#f0b7b7]">
              Cerámica Carabobo · Vanguard Concept
            </p>
            <h1 className="mt-6 font-heading text-[clamp(3.2rem,8vw,7.2rem)] font-semibold leading-[0.9] text-balance">
              Industria cerámica
              <span className="block text-[#f0b7b7]">como experiencia</span>
              <span className="block">arquitectónica y comercial.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-200">
              Un showroom digital premium para una marca hecha en Venezuela, con narrativa cinematográfica, profundidad material y herramientas comerciales orientadas a ventas.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/productos"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-carabobo px-6 text-sm font-semibold text-white transition hover:bg-[#b40004]"
              >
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
              <Link
                href="/encuentranos"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Encontrar distribuidor
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:pb-8">
            <div className="rounded-[30px] border border-white/10 bg-white/8 p-6 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-300">Fabricación</p>
              <p className="mt-3 font-heading text-4xl font-semibold">1956</p>
              <p className="mt-3 text-sm leading-7 text-stone-300">
                Una trayectoria industrial que respalda permanencia, conocimiento del mercado y confianza de marca.
              </p>
            </div>
            <div className="rounded-[30px] border border-carabobo/25 bg-carabobo/10 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f8d5d5]">Gran formato</p>
              <p className="mt-3 font-heading text-4xl font-semibold">60x120</p>
              <p className="mt-3 text-sm leading-7 text-stone-200">
                Piezas XL y líneas rectificadas para un portafolio que se siente internacional.
              </p>
            </div>
            <div className="rounded-[30px] border border-white/10 bg-[#111111] p-6 sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">Propuesta de valor</p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-[22px] bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">Catálogo inteligente</p>
                  <p className="mt-2 text-sm text-stone-300">Búsqueda, filtros, comparador y cotización por referencia.</p>
                </div>
                <div className="rounded-[22px] bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">Cobertura comercial</p>
                  <p className="mt-2 text-sm text-stone-300">Locator por ciudad, llamada, WhatsApp y rutas a distribuidores.</p>
                </div>
                <div className="rounded-[22px] bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">Asesoría guiada</p>
                  <p className="mt-2 text-sm text-stone-300">Recomendaciones por ambiente, estilo y prioridad del proyecto.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={showcaseRef} className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0b7b7]">
              Explora la plataforma comercial
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Una navegación que muestra producto, asesoría y cobertura con un lenguaje de showroom.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-300">
              Esta sección traduce el catálogo, el locator y la capa comercial en una composición más inmersiva, con movimiento sutil y lectura clara en desktop y mobile.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/productos"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
              >
                Abrir catálogo
              </Link>
              <Link
                href="/presentacion"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Ver diseños
              </Link>
            </div>
          </div>

          <motion.div
            style={{ scale: frameScale, y: frameY }}
            className="rounded-[38px] border border-white/10 bg-[#111111] p-3 shadow-[0_35px_110px_rgba(0,0,0,0.28)]"
          >
            <div className="rounded-[30px] bg-[#0d0d0d] p-4">
              <div className="flex items-center gap-2 pb-4">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <div className="ml-3 rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-stone-400">
                  Catálogo inteligente Cerámica Carabobo
                </div>
              </div>
              <div className="grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
                <div className="relative overflow-hidden rounded-[26px] border border-white/10">
                  <Image
                    src={withBasePath("/images/zeus-cocina.png")}
                    alt="Vista destacada del catálogo Cerámica Carabobo"
                    width={960}
                    height={760}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.26em] text-stone-300">Catálogo V2</p>
                    <h3 className="mt-2 font-heading text-3xl font-semibold text-white">Explora, compara y cotiza</h3>
                  </div>
                </div>
                <div className="grid gap-4">
                  {products.slice(0, 3).map((product) => (
                    <article key={product.id} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f0b7b7]">{product.collection}</p>
                      <h4 className="mt-2 font-heading text-2xl font-semibold text-white">{product.name}</h4>
                      <p className="mt-2 text-sm text-stone-300">{product.format} · {product.style}</p>
                      <p className="mt-3 text-sm leading-6 text-stone-400">{product.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0b7b7]">Explora por ambiente</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Baños, cocinas, salas, fachadas, exteriores y comercios con una lectura de showroom.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-300">
              La exploración por ambientes organiza el portafolio con una lógica más comercial y ayuda a visualizar rápidamente el tipo de superficie adecuado.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {environmentOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMaterialEnvironment(item)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    item === materialEnvironment
                      ? "bg-carabobo text-white"
                      : "border border-white/12 text-stone-300 hover:bg-white/8"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.12fr_0.88fr]">
            <div className="relative overflow-hidden rounded-[34px] border border-white/10">
              <Image
                src={environmentHighlight.image}
                alt={environmentHighlight.name}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-300">
                  {materialEnvironment}
                </p>
                <h3 className="mt-2 font-heading text-3xl font-semibold text-white">
                  {environmentHighlight.name}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-stone-200">
                  {environmentHighlight.description}
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              {materialProducts.map((product) => (
                <article key={product.id} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">
                    {product.collection}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold text-white">{product.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-300">{product.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-carabobo/15 px-3 py-1 text-xs font-semibold text-[#f4cccc]">
                      {product.format}
                    </span>
                    {product.finishes.slice(0, 2).map((finish) => (
                      <span
                        key={finish}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-stone-300"
                      >
                        {finish}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/productos"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#f0b7b7]"
                  >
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
                El gran formato aparece aquí como argumento visual y comercial: menos ruido, más continuidad y mayor protagonismo para la arquitectura.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {benefitCards.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft"
                  >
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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f0b7b7]">
              Asistente de Diseño Cerámico
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Recomendaciones inteligentes para tu proyecto.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-300">
              Selecciona ambiente, estilo y prioridad para recibir una curaduría de superficies alineada con la intención del espacio.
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
                        item === environment
                          ? "bg-carabobo text-white"
                          : "border border-white/12 text-stone-300 hover:bg-white/8"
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
                        item === style
                          ? "bg-white text-stone-950"
                          : "border border-white/12 text-stone-300 hover:bg-white/8"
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
                        item === priority
                          ? "bg-[#f0b7b7] text-stone-950"
                          : "border border-white/12 text-stone-300 hover:bg-white/8"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildAssistantShare(assistantSelection || "Selección sugerida")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
              >
                Enviar selección por WhatsApp
              </a>
              <a
                href={buildWhatsAppLink("Hola, quiero agendar una asesoría de materiales para mi proyecto.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Agenda una asesoría
              </a>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {assistantProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1280px) 24vw, (min-width: 768px) 45vw, 100vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">
                    {product.collection}
                  </p>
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
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-carabobo">
              Contenido técnico e inspiración
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Cerámica Lab para reforzar criterio, inspiración y presencia de marca.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              En lugar de un bloque social genérico, el V2 propone un entorno editorial con video, inspiración y accesos directos a los canales oficiales.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
                <Sparkles className="h-6 w-6 text-carabobo" />
                <h3 className="mt-5 font-heading text-2xl font-semibold">Inspiración técnica</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Ambientes, formatos y combinaciones explicadas desde la venta, la especificación y el desempeño.
                </p>
              </article>
              <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
                <PlayCircle className="h-6 w-6 text-carabobo" />
                <h3 className="mt-5 font-heading text-2xl font-semibold">Academia cerámica</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Una línea de contenido pensada para acompañar lanzamientos, asesoría y presencia digital.
                </p>
                <a
                  href="https://www.youtube.com/watch?v=QjTSYHUnz0w"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-carabobo transition hover:text-[#b40004]"
                >
                  Ver video completo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="overflow-hidden rounded-[30px] border border-stone-900/10 bg-white shadow-soft">
              <div className="aspect-video w-full">
                <iframe
                  title="Video Cerámica Carabobo"
                  src="https://www.youtube.com/embed/QjTSYHUnz0w"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-carabobo">Instagram</p>
                <h3 className="mt-3 font-heading text-2xl font-semibold text-stone-950">Acabados, ambientes y lanzamientos</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Sigue el ritmo visual de la marca y comparte ideas para espacios residenciales y comerciales.
                </p>
                <a
                  href="https://www.instagram.com/ceramicacarabobo/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Abrir Instagram
                </a>
              </article>
              <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-carabobo">TikTok</p>
                <h3 className="mt-3 font-heading text-2xl font-semibold text-stone-950">Contenido ágil para la audiencia actual</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Un punto de contacto útil para conversación, tendencias y visibilidad de la marca.
                </p>
                <a
                  href="https://www.tiktok.com/@ceramicacarabobo.ve?_t=ZM-8wA11fsLO5N&_r=1"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-stone-900/10 px-5 text-sm font-semibold text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
                >
                  Abrir TikTok
                </a>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl rounded-[38px] border border-white/10 bg-[linear-gradient(135deg,#181818_0%,#0b0b0b_72%)] p-8 text-white shadow-[0_40px_110px_rgba(0,0,0,0.28)]">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">
                Red comercial
              </p>
              <h2 className="mt-4 max-w-3xl font-heading text-4xl font-semibold text-balance md:text-5xl">
                Distribuidores, asesoría y proyectos conectados desde una sola experiencia.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-300">
                Cierra la navegación con acciones claras para compra, consulta comercial y desarrollo de red.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/encuentranos"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
              >
                Encuentra un distribuidor
              </Link>
              <a
                href={buildWhatsAppLink("Hola, quiero agendar una asesoría comercial con Cerámica Carabobo.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Agenda una asesoría
              </a>
              <Link
                href="/contacto?intencion=distribuidor"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Quiero ser distribuidor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
