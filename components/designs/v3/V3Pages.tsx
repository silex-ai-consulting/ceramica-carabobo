"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import {
  Building2,
  Calculator,
  Check,
  Clock3,
  Factory,
  Mail,
  MapPin,
  PhoneCall,
  PlayCircle,
  Search,
  ShieldCheck,
  Star,
  X
} from "lucide-react";
import { companyProfile, timeline } from "@/data/catalog/company";
import { distributors } from "@/data/catalog/distributors";
import { productFinishes, productFormats, productUses } from "@/data/catalog/products";
import {
  v3AnniversaryHighlights,
  v3CatalogProducts,
  v3CategoryOptions,
  v3CommercialBenefits,
  v3ContactMotives,
  v3CreatorMotives,
  v3GrandFormatProducts,
  v3PlantHighlights,
  v3SerieVenezuelaProducts,
  v3SeriesOptions,
  v3VideoLinks,
  type V3CatalogProduct,
  type V3ProductCategory,
  type V3ProductSeries
} from "@/data/catalog/v3";
import { buildMailtoLink, buildProductInquiry, buildWhatsAppLink, estimateCoverage } from "@/lib/commerce";

type ContactMotive = (typeof v3ContactMotives)[number];

export const v3Metadata = {
  home: {
    title: "Diseño V3",
    description: "Diseño V3 Anniversary Commercial Concept con paleta clara, enfoque comercial y alcance visible."
  },
  products: {
    title: "Diseño V3 Productos",
    description: "Catalogo V3 con series, categorias, formatos, fichas de producto y Serie Venezuela."
  },
  about: {
    title: "Diseño V3 Nosotros",
    description: "Nosotros V3 con timeline, video institucional y narrativa de 70 aniversario."
  },
  locator: {
    title: "Diseño V3 Encuéntranos",
    description: "Encuentranos V3 con buscador, filtros, locator visual y acciones comerciales."
  },
  contact: {
    title: "Diseño V3 Contacto",
    description: "Contacto V3 con formulario comercial, motivos claros y acciones de conversion."
  }
} as const;

const surface =
  "rounded-[30px] border border-[#d8d1c7] bg-[#fffdf8] shadow-[0_24px_60px_rgba(34,28,22,0.08)]";

const sectionTitle =
  "mt-4 font-heading text-4xl font-semibold leading-[1] text-[#0e0e0e] md:text-5xl";

const proposalScopeCards = [
  "Home renovado con video y 70 aniversario",
  "Catalogo por series, categorias y formatos",
  "Ficha individual por producto",
  "Serie Venezuela visible",
  "Encuentranos optimizado",
  "Nosotros con linea de tiempo",
  "Contacto comercial actualizado",
  "Creadores y comunidad"
] as const;

const pendingInputs = [
  "Fichas tecnicas finales",
  "Renders oficiales por producto",
  "Caras y disenos por referencia",
  "Listado actualizado de distribuidores",
  "Logotema oficial Serie Venezuela"
] as const;

const navigationHighlights = [
  {
    title: "Series protagonistas",
    copy: "Serie Venezuela, grandes formatos y familias comerciales ordenadas desde el primer scroll."
  },
  {
    title: "Categorias claras",
    copy: "Pisos, paredes, marmoles, maderas y revestimientos explicados con lenguaje comercial."
  },
  {
    title: "Formatos visibles",
    copy: "20x60, 30x60, 60x60 y 60x120 como argumento de venta y navegacion."
  },
  {
    title: "Distribuidores accionables",
    copy: "Busqueda, filtros, llamada, WhatsApp y maps para resolver compra y ubicacion."
  }
] as const;

const productStoryHighlights = [
  "Render referencial preparado para material oficial.",
  "Caras del producto mostradas como espacios premium listos para carga.",
  "Ficha tecnica basica visible con nota honesta cuando faltan insumos."
] as const;

export function V3HomePage() {
  return (
    <main className="bg-[#f4efe7] text-stone-950">
      <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(176,0,0,0.22),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(122,0,0,0.12),transparent_24%),linear-gradient(180deg,rgba(255,253,248,0.98),rgba(244,239,231,0.92))]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#b00000]/20 bg-[#fff4ef] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#b00000] shadow-[0_12px_30px_rgba(176,0,0,0.08)]">
                <Star className="h-3.5 w-3.5" />
                Diseño V3 · Anniversary Commercial Concept
              </div>
              <h1 className="mt-6 max-w-5xl font-heading text-[clamp(3rem,7vw,6.2rem)] font-semibold leading-[0.9] text-balance text-[#0e0e0e]">
                70 anos construyendo hogares, industria y diseno ceramico desde Venezuela.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
                Una propuesta mas clara, elegante y comercial para presentar catalogo, trayectoria,
                distribuidores y contacto con un lenguaje editorial calido, premium y listo para cliente.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/designs/v3/productos"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#b00000] px-6 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(176,0,0,0.24)] transition hover:bg-[#7a0000]"
                >
                  Ver catalogo
                </Link>
                <Link
                  href="/designs/v3/productos?serie=Serie%20Venezuela"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#b00000]/15 bg-[#fffdf8] px-6 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/40 hover:text-[#b00000]"
                >
                  Explorar Serie Venezuela
                </Link>
                <Link
                  href="/designs/v3/encuentranos"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d8d1c7] bg-[#fffdf8] px-6 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Encontrar distribuidor
                </Link>
                <a
                  href={buildWhatsAppLink("Hola, quiero hablar con un asesor sobre la propuesta aniversario de Ceramica Carabobo.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#7a0000] px-6 text-sm font-semibold text-white transition hover:bg-[#540000]"
                >
                  Contactar asesor
                </a>
              </div>
            </div>

            <div className={`${surface} overflow-hidden border-[#c9a24a]/30 p-3`}>
              <div className="grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
                <div className="overflow-hidden rounded-[26px] border border-[#d8d1c7] bg-[#efe6db]">
                  <div className="aspect-video w-full">
                    <iframe
                      title="Video aniversario Ceramica Carabobo"
                      src="https://www.youtube.com/embed/QjTSYHUnz0w"
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
                <div className="grid gap-4">
                  <div className="rounded-[26px] border border-[#d8d1c7] bg-[#fff8f1] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b00000]">Hero con video</p>
                    <h2 className="mt-3 font-heading text-3xl font-semibold text-stone-950">Video introductorio visible desde el hero</h2>
                    <p className="mt-3 text-sm leading-7 text-stone-600">
                      El alcance cotizado aparece de forma inmediata: aniversario, video, CTA de catalogo y nueva navegacion comercial.
                    </p>
                  </div>
                  <div className="rounded-[26px] bg-[linear-gradient(135deg,#c00000_0%,#7a0000_86%)] p-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f6ddd5]">Sello institucional</p>
                    <p className="mt-3 font-heading text-4xl font-semibold">70 aniversario</p>
                    <p className="mt-2 text-sm leading-7 text-stone-200">
                      Aniversario como capa narrativa visible en home, nosotros, catalogo, Serie Venezuela y contacto.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {v3AnniversaryHighlights.map((item) => (
              <article key={item.label} className={`${surface} border-t-4 border-t-[#b00000] p-6`}>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b00000]">{item.label}</p>
                <h2 className="mt-3 font-heading text-4xl font-semibold text-[#7a0000]">{item.value}</h2>
                <p className="mt-3 text-sm leading-7 text-stone-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b00000]">Que incluye esta propuesta</p>
          <h2 className={sectionTitle}>Una experiencia de catalogo comercial premium con navegacion clara.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {v3CommercialBenefits.map((item) => (
              <article key={item.title} className={`${surface} border-t-4 border-t-[#c00000] p-6`}>
                <p className="text-lg font-semibold text-[#0e0e0e]">{item.title}</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[34px] bg-[linear-gradient(135deg,#b00000_0%,#7a0000_88%)] p-8 text-white shadow-[0_28px_70px_rgba(122,0,0,0.22)]">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f7dcd8]">Nueva navegacion comercial</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Series, categorias, formatos, productos y distribuidores ordenados para vender mejor.
            </h2>
            <p className="mt-4 text-sm leading-7 text-stone-200">
              Esta seccion traduce el alcance cotizado a una promesa concreta: navegar mejor, explicar mejor y cerrar mas rapido desde el catalogo hasta el contacto comercial.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {navigationHighlights.map((item) => (
              <article key={item.title} className={`${surface} p-6`}>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#b00000]">{item.title}</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl rounded-[36px] border border-[#d8d1c7] bg-[#fff8f1] p-7 shadow-[0_28px_80px_rgba(34,28,22,0.06)] sm:p-8">
          <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b00000]">Alcance de la propuesta</p>
              <h2 className={sectionTitle}>El alcance cotizado se vuelve una presentacion comercial visible.</h2>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                En lugar de esconder el alcance en texto secundario, V3 lo muestra como parte del valor de la propuesta:
                aniversario, catalogo, fichas, distribuidores, timeline, contacto y comunidad.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {proposalScopeCards.map((item) => (
                <div key={item} className="rounded-[24px] border border-[#d8d1c7] bg-[#fffdf8] px-4 py-4 text-sm font-medium text-stone-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-[28px] border border-dashed border-[#c9a24a]/40 bg-white px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7a0000]">Insumos pendientes para siguiente iteracion</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              {pendingInputs.map((item) => (
                <div key={item} className="rounded-[20px] bg-[#f4efe7] px-4 py-3 text-sm text-stone-600">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="serie-venezuela" className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[0.92fr_1.08fr]">
          <div className={`${surface} bg-[linear-gradient(135deg,#fff9f5_0%,#f4ebe1_100%)] p-7`}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b00000]">Serie Venezuela</p>
            <h2 className={sectionTitle}>Una curaduria visible para el aniversario con logotipo textual temporal.</h2>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              Mientras llega el asset editable definitivo, V3 integra una identidad temporal clara para Serie Venezuela:
              tipografia premium, fondos claros y foco comercial sobre formatos y tonos de facil especificacion.
            </p>
            <div className="mt-6 inline-flex rounded-[24px] border border-[#b00000]/15 bg-[#fffdf8] px-5 py-4 shadow-[0_16px_34px_rgba(176,0,0,0.08)]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#b00000]">Serie Venezuela</p>
                <p className="mt-2 font-heading text-3xl font-semibold text-stone-950">Hecho en Venezuela</p>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-stone-500">Identidad temporal preparada para logotema oficial</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/designs/v3/productos?serie=Serie%20Venezuela"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
              >
                Explorar Serie Venezuela
              </Link>
              <Link
                href="/designs/v3/contacto?intencion=producto"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
              >
                Consultar disponibilidad
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {v3SerieVenezuelaProducts.slice(0, 3).map((product) => (
              <article key={product.id} className={`${surface} overflow-hidden`}>
                <div className="relative aspect-[4/3]">
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 768px) 30vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">{product.series}</p>
                    <p className="mt-1 font-heading text-3xl font-semibold text-white">{product.name}</p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#fff0ec] px-3 py-1 text-xs font-semibold text-[#b00000]">{product.format}</span>
                    <span className="rounded-full border border-[#d8d1c7] px-3 py-1 text-xs text-stone-600">{product.category}</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-stone-600">{product.storyNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[1.06fr_0.94fr]">
          <div className={`${surface} p-7`}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b00000]">Grandes formatos</p>
            <h2 className={sectionTitle}>Formato XL como argumento comercial y visual.</h2>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              V3 baja el dramatismo oscuro del V2 y presenta los grandes formatos como una promesa mas clara, institucional y vendible para retail, salas, fachadas y proyectos contemporaneos.
            </p>
            <div className="mt-6 grid gap-3">
              {[
                "Lectura continua para espacios amplios y premium.",
                "Presentacion clara de formato, acabado y uso recomendado.",
                "Relacion directa entre catalogo, cotizacion y asesoria comercial."
              ].map((item) => (
                <div key={item} className="rounded-[22px] bg-[#fbf6ef] px-4 py-4 text-sm leading-7 text-stone-600">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {v3GrandFormatProducts.slice(0, 2).map((product) => (
              <article key={product.id} className={`${surface} overflow-hidden`}>
                <div className="relative aspect-[4/3]">
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 768px) 25vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">{product.collection}</p>
                    <p className="mt-1 font-heading text-3xl font-semibold text-white">{product.name}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm leading-7 text-stone-600">{product.recommendedUse}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <CreatorLeadForm />
          <div className="grid gap-5">
            <article className={`${surface} p-7`}>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b00000]">Video, redes y comunidad</p>
              <h2 className="mt-4 font-heading text-4xl font-semibold text-stone-950 md:text-5xl">
                Una capa de contenido preparada para aniversario, comunidad y marca.
              </h2>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                El home cierra con una mirada mas comercial al video, redes y activaciones de contenido para creadores, showroom y lanzamientos.
              </p>
            </article>
            <div className="grid gap-5 md:grid-cols-3">
              {v3VideoLinks.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${surface} p-6 transition hover:-translate-y-0.5`}
                >
                  <PlayCircle className="h-5 w-5 text-[#b00000]" />
                  <h3 className="mt-4 text-lg font-semibold text-stone-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{item.copy}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pb-32 lg:pt-16">
        <div className="mx-auto max-w-7xl rounded-[36px] bg-[linear-gradient(135deg,#b00000_0%,#7a0000_48%,#111111_100%)] p-8 text-white shadow-[0_36px_90px_rgba(0,0,0,0.18)]">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f5c1c2]">Cierre comercial</p>
              <h2 className="mt-4 max-w-3xl font-heading text-4xl font-semibold text-balance md:text-5xl">
                Una propuesta lista para presentar a cliente, con narrativa institucional y acciones reales.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-200">
                Desde el home se conectan catalogo, Serie Venezuela, distribuidores, videos, comunidad y contacto para que la experiencia se sienta completa, aterrizada y premium.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/designs/v3/contacto"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#fffdf8] px-5 text-sm font-semibold text-[#7a0000] transition hover:bg-white"
              >
                Contactar asesor
              </Link>
              <Link
                href="/designs/v3/encuentranos"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Ver distribuidores
              </Link>
              <Link
                href="/designs/v3/productos"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Abrir catalogo completo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function V3ProductsPage({ initialSeries = "Todos" }: { initialSeries?: string }) {
  const [query, setQuery] = useState("");
  const [series, setSeries] = useState<"Todos" | V3ProductSeries>(
    v3SeriesOptions.includes(initialSeries as V3ProductSeries) ? (initialSeries as V3ProductSeries) : "Todos"
  );
  const [category, setCategory] = useState<"Todos" | V3ProductCategory>("Todos");
  const [finish, setFinish] = useState<"Todos" | (typeof productFinishes)[number]>("Todos");
  const [format, setFormat] = useState<"Todos" | (typeof productFormats)[number]>("Todos");
  const [use, setUse] = useState<"Todos" | (typeof productUses)[number]>("Todos");
  const [selected, setSelected] = useState<V3CatalogProduct | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [calculatorProductId, setCalculatorProductId] = useState(v3CatalogProducts[0]?.id ?? "");
  const [area, setArea] = useState("42");
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(
    () =>
      v3CatalogProducts.filter((product) => {
        const haystack = [
          product.name,
          product.collection,
          product.description,
          product.series,
          product.category,
          product.recommendedUse
        ]
          .join(" ")
          .toLowerCase();
        const matchesQuery = !deferredQuery.trim() || haystack.includes(deferredQuery.trim().toLowerCase());
        const matchesSeries = series === "Todos" || product.series === series;
        const matchesCategory = category === "Todos" || product.category === category;
        const matchesFinish = finish === "Todos" || product.finishes.includes(finish);
        const matchesFormat = format === "Todos" || product.format === format;
        const matchesUse = use === "Todos" || product.uses.includes(use);

        return matchesQuery && matchesSeries && matchesCategory && matchesFinish && matchesFormat && matchesUse;
      }),
    [category, deferredQuery, finish, format, series, use]
  );

  const compareProducts = useMemo(
    () => v3CatalogProducts.filter((product) => compareIds.includes(product.id)),
    [compareIds]
  );

  const calculatorProduct = useMemo(
    () => v3CatalogProducts.find((product) => product.id === calculatorProductId) ?? v3CatalogProducts[0],
    [calculatorProductId]
  );

  const numericArea = Number(area);
  const coverage =
    calculatorProduct && Number.isFinite(numericArea) && numericArea > 0
      ? estimateCoverage(numericArea, calculatorProduct)
      : null;

  function clearFilters() {
    setQuery("");
    setSeries("Todos");
    setCategory("Todos");
    setFinish("Todos");
    setFormat("Todos");
    setUse("Todos");
  }

  function toggleCompare(productId: string) {
    setCompareIds((current) => {
      if (current.includes(productId)) {
        return current.filter((item) => item !== productId);
      }

      if (current.length >= 3) {
        return current;
      }

      return [...current, productId];
    });
  }

  return (
    <main className="bg-[#f4efe7] text-stone-950">
      <section className="px-4 pb-12 pt-28 sm:px-6 lg:px-8 lg:pb-16 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#b00000]">Catalogo V3</p>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.92] text-balance md:text-7xl">
            Series, categorias, formatos y fichas de producto con una lectura mas comercial.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            V3 reorganiza el catalogo con filtro protagonista por serie, una linea visible para Serie Venezuela y modal de producto preparado para render, caras, ficha tecnica y conversion comercial.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className={`${surface} border-t-4 border-t-[#b00000] p-5`}>
              <p className="text-sm font-semibold text-stone-950">Series visibles</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">Serie Venezuela, grandes formatos y lineas comerciales como eje de navegacion.</p>
            </div>
            <div className={`${surface} border-t-4 border-t-[#c00000] p-5`}>
              <p className="text-sm font-semibold text-stone-950">Fichas individuales</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">Cada producto abre su ficha con render referencial, caras y nota honesta de insumos pendientes.</p>
            </div>
            <div className={`${surface} border-t-4 border-t-[#7a0000] p-5`}>
              <p className="text-sm font-semibold text-stone-950">Acciones reales</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">Cotizar, consultar disponibilidad, limpiar filtros y comparar referencias sin botones muertos.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 xl:grid-cols-[1.18fr_0.82fr]">
            <div className={`${surface} p-5 sm:p-6`}>
              <div className="rounded-[26px] bg-[linear-gradient(135deg,#b00000_0%,#7a0000_100%)] p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f7dcd8]">Filtro protagonista</p>
                <h2 className="mt-3 font-heading text-3xl font-semibold">Serie Venezuela y catalogo por series</h2>
                <p className="mt-3 text-sm leading-7 text-stone-200">
                  La primera lectura del catalogo deja claro el alcance: series, categorias, formatos, fichas, placeholders premium y soporte comercial.
                </p>
              </div>

              <label className="mt-5 flex items-center gap-3 rounded-[22px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3">
                <Search className="h-4 w-4 text-stone-500" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400"
                  placeholder="Buscar por producto, serie, categoria o uso"
                />
              </label>

              <div className="mt-5 grid gap-5 lg:grid-cols-2">
                <FilterCluster
                  label="Serie"
                  value={series}
                  options={["Todos", ...v3SeriesOptions]}
                  onChange={(value) => setSeries(value as "Todos" | V3ProductSeries)}
                />
                <FilterCluster
                  label="Categoria"
                  value={category}
                  options={["Todos", ...v3CategoryOptions]}
                  onChange={(value) => setCategory(value as "Todos" | V3ProductCategory)}
                />
                <FilterCluster
                  label="Formato"
                  value={format}
                  options={["Todos", ...productFormats]}
                  onChange={(value) => setFormat(value as "Todos" | (typeof productFormats)[number])}
                />
                <FilterCluster
                  label="Acabado"
                  value={finish}
                  options={["Todos", ...productFinishes]}
                  onChange={(value) => setFinish(value as "Todos" | (typeof productFinishes)[number])}
                />
                <FilterCluster
                  label="Uso"
                  value={use}
                  options={["Todos", ...productUses]}
                  onChange={(value) => setUse(value as "Todos" | (typeof productUses)[number])}
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Limpiar filtros
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setCompareIds([]);
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Volver a ver todo
                </button>
              </div>
            </div>

            <div className="grid gap-5">
              <div className={`${surface} bg-[linear-gradient(135deg,#fff8f4_0%,#f2e7da_100%)] p-6`}>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b00000]">Serie Venezuela</p>
                <h2 className="mt-3 font-heading text-3xl font-semibold text-stone-950">Identidad temporal preparada para logotema oficial</h2>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Se integra como linea destacada y filtro directo con tratamiento tipografico premium, tono aniversario y productos asociados listos para presentacion.
                </p>
                <Link
                  href="/designs/v3/productos?serie=Serie%20Venezuela"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
                >
                  Filtrar por Serie Venezuela
                </Link>
              </div>

              <div className={`${surface} bg-[#111111] p-6 text-white`}>
                <div className="flex items-center gap-2 text-sm text-stone-300">
                  <Calculator className="h-4 w-4" />
                  Calculadora de m²
                </div>
                <div className="mt-4 grid gap-3">
                  <select
                    value={calculatorProductId}
                    onChange={(event) => setCalculatorProductId(event.target.value)}
                    className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
                  >
                    {v3CatalogProducts.map((product) => (
                      <option key={product.id} value={product.id} className="text-stone-950">
                        {product.name} · {product.format}
                      </option>
                    ))}
                  </select>
                  <input
                    value={area}
                    onChange={(event) => setArea(event.target.value)}
                    className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-400"
                    placeholder="Area en m²"
                  />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[20px] bg-white/5 p-4">
                    <p className="text-2xl font-semibold text-white">{coverage ? `${coverage.adjustedArea} m²` : "--"}</p>
                    <p className="mt-1 text-xs text-stone-400">incluye 10% de merma</p>
                  </div>
                  <div className="rounded-[20px] bg-white/5 p-4">
                    <p className="text-2xl font-semibold text-white">{coverage ? coverage.boxes : "--"}</p>
                    <p className="mt-1 text-xs text-stone-400">cajas aproximadas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-3">
            <p className="text-sm text-stone-600">{visible.length} productos visibles · comparador hasta 3 referencias.</p>
            {compareIds.length ? (
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="text-sm font-semibold text-[#b00000] transition hover:text-[#7a0000]"
              >
                Limpiar comparador
              </button>
            ) : null}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((product) => {
              const compared = compareIds.includes(product.id);

              return (
                <article key={product.id} className={`${surface} overflow-hidden`}>
                  <div className="relative aspect-[4/3]">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-3">
                      <span className="rounded-full bg-[#fff4ef] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b00000]">
                        {product.series}
                      </span>
                      {product.seriesBadge ? (
                        <span className="rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                          {product.seriesBadge}
                        </span>
                      ) : null}
                    </div>
                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">{product.category}</p>
                      <h2 className="mt-1 font-heading text-3xl font-semibold text-white">{product.name}</h2>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#fff0ec] px-3 py-1 text-xs font-semibold text-[#b00000]">{product.format}</span>
                      {product.finishes.slice(0, 2).map((item) => (
                        <span key={item} className="rounded-full border border-[#d8d1c7] px-3 py-1 text-xs text-stone-600">
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-7 text-stone-600">{product.recommendedUse}</p>
                    <div className="mt-4 grid gap-2">
                      {productStoryHighlights.map((item) => (
                        <div key={`${product.id}-${item}`} className="rounded-[18px] bg-[#f8f2ea] px-3 py-3 text-xs leading-6 text-stone-600">
                          {item}
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSelected(product)}
                        className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0e0e0e] px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
                      >
                        Ver especificacion
                      </button>
                      <a
                        href={buildProductInquiry(product)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                      >
                        Cotizar por WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleCompare(product.id)}
                        className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition ${
                          compared
                            ? "bg-[#fff0ec] text-[#b00000]"
                            : "border border-[#d8d1c7] text-stone-900 hover:border-[#b00000]/30 hover:text-[#b00000]"
                        }`}
                      >
                        {compared ? (
                          <>
                            <Check className="mr-2 h-4 w-4" />
                            Comparando
                          </>
                        ) : (
                          "Comparar"
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {!visible.length ? (
            <div className={`${surface} mt-8 p-8 text-center`}>
              <p className="font-heading text-3xl font-semibold text-stone-950">Sin coincidencias</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                No encontramos productos con ese criterio. Puedes limpiar filtros o volver a ver todo el catalogo.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
              >
                Limpiar filtros
              </button>
            </div>
          ) : null}

          {compareProducts.length ? (
            <section className={`${surface} mt-12 p-6`}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b00000]">Comparador</p>
                  <h3 className="mt-2 font-heading text-3xl font-semibold text-stone-950">Comparacion rapida</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="text-sm font-semibold text-[#b00000] transition hover:text-[#7a0000]"
                >
                  Reiniciar
                </button>
              </div>
              <div className="mt-6 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#d8d1c7] text-stone-500">
                      <th className="pb-3 pr-6 font-medium">Producto</th>
                      <th className="pb-3 pr-6 font-medium">Serie</th>
                      <th className="pb-3 pr-6 font-medium">Categoria</th>
                      <th className="pb-3 pr-6 font-medium">Formato</th>
                      <th className="pb-3 pr-6 font-medium">Acabado</th>
                      <th className="pb-3 font-medium">Uso</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compareProducts.map((product) => (
                      <tr key={product.id} className="border-b border-stone-900/5 align-top">
                        <td className="py-4 pr-6 font-semibold text-stone-950">{product.name}</td>
                        <td className="py-4 pr-6 text-stone-600">{product.series}</td>
                        <td className="py-4 pr-6 text-stone-600">{product.category}</td>
                        <td className="py-4 pr-6 text-stone-600">{product.format}</td>
                        <td className="py-4 pr-6 text-stone-600">{product.finishes.join(", ")}</td>
                        <td className="py-4 text-stone-600">{product.recommendedUse}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}
        </div>
      </section>

      {selected ? <V3ProductModal product={selected} onClose={() => setSelected(null)} /> : null}
    </main>
  );
}

export function V3NosotrosPage() {
  return (
    <main className="bg-[#f4efe7] text-stone-950">
      <section className="px-4 pb-12 pt-28 sm:px-6 lg:px-8 lg:pb-16 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#b00000]">Nosotros V3</p>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.92] text-balance md:text-7xl">
            Historia, fabricacion venezolana, liderazgo y calidad con una lectura editorial mas visible.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            La propuesta V3 convierte la pagina institucional en una experiencia premium, calida y moderna para presentar trayectoria, video, proceso y valor industrial sin la oscuridad del V2.
          </p>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-[34px] bg-[linear-gradient(135deg,#b00000_0%,#7a0000_88%)] p-7 text-white shadow-[0_28px_70px_rgba(122,0,0,0.22)]">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f7dcd8]">70 aniversario</p>
            <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
              Una narrativa que conecta industria, producto y hogar desde 1956.
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-200">
              V3 integra el aniversario como un eje institucional: historia, manufactura venezolana, calidad y liderazgo mostrados con una estructura mas comercial y visualmente actualizada.
            </p>
            <div className="mt-6 grid gap-3">
              {v3PlantHighlights.map((item) => (
                <div key={item} className="rounded-[22px] bg-white/10 px-4 py-4 text-sm leading-7 text-white">
                  {item}
                </div>
              ))}
            </div>
          </article>

          <div className="grid gap-5">
            <div className={`${surface} overflow-hidden p-3`}>
              <div className="aspect-video overflow-hidden rounded-[24px] border border-[#d8d1c7] bg-[#efe6db]">
                <iframe
                  title="Video institucional Ceramica Carabobo"
                  src="https://www.youtube.com/embed/QjTSYHUnz0w"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                { title: "Liderazgo venezolano", icon: Building2, copy: "Trayectoria y capacidad industrial como señal de respaldo para proyectos y distribuidores." },
                { title: "Calidad y tecnologia", icon: ShieldCheck, copy: "Proceso productivo, evolucion tecnologica y consistencia comercial como eje de confianza." },
                { title: "De la materia prima al hogar", icon: Factory, copy: "Un relato mas visual para conectar planta, producto, showroom y decision de compra." }
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <article key={item.title} className={`${surface} p-6`}>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff0ec] text-[#b00000]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-stone-950">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-stone-600">{item.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {[
            "Origen industrial con vocacion de permanencia.",
            "Adaptacion tecnologica y evolucion del portafolio.",
            "Fabricacion nacional orientada a calidad, especificacion y venta."
          ].map((item) => (
            <article key={item} className={`${surface} border-t-4 border-t-[#b00000] p-6`}>
              <p className="text-sm leading-7 text-stone-600">{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b00000]">Hitos y trayectoria</p>
              <h2 className={sectionTitle}>Timeline visible desde 1956.</h2>
            </div>
          </div>
          <div className="mt-10 grid gap-4">
            {timeline.map((item) => (
              <article key={`${item.year}-${item.title}`} className={`${surface} overflow-hidden`}>
                <div className="grid gap-0 md:grid-cols-[120px_1fr]">
                  <div className="bg-[linear-gradient(180deg,#b00000_0%,#7a0000_100%)] px-5 py-6 text-white">
                    <p className="font-heading text-3xl font-semibold">{item.year}</p>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-2xl font-semibold text-stone-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-stone-600">{item.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pb-32 lg:pt-16">
        <div className="mx-auto max-w-7xl rounded-[36px] border border-[#d8d1c7] bg-[#fff8f1] p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b00000]">Contenido institucional</p>
              <h2 className="mt-4 max-w-3xl font-heading text-4xl font-semibold text-balance md:text-5xl">
                Video, timeline y proceso productivo como cierre de confianza.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600">
                La pagina Nosotros V3 combina storytelling, timeline, video y modulos visuales para que la marca se sienta moderna, estable y comercialmente convincente.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={v3VideoLinks[0]?.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
              >
                Ver video institucional
              </a>
              <Link
                href="/designs/v3/contacto?intencion=visita"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
              >
                Reservar visita
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function V3EncuentranosPage() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("Todos");
  const [city, setCity] = useState("Todas");
  const deferredQuery = useDeferredValue(query);

  const states = useMemo(() => Array.from(new Set(distributors.map((item) => item.state))).sort(), []);
  const cities = useMemo(() => Array.from(new Set(distributors.map((item) => item.city))).sort(), []);

  const visible = useMemo(
    () =>
      distributors.filter((item) => {
        const haystack = `${item.name} ${item.state} ${item.city} ${item.address}`.toLowerCase();
        const matchesQuery = !deferredQuery.trim() || haystack.includes(deferredQuery.trim().toLowerCase());
        const matchesState = state === "Todos" || item.state === state;
        const matchesCity = city === "Todas" || item.city === city;

        return matchesQuery && matchesState && matchesCity;
      }),
    [city, deferredQuery, state]
  );

  return (
    <main className="bg-[#f4efe7] text-stone-950">
      <section className="px-4 pb-12 pt-28 sm:px-6 lg:px-8 lg:pb-16 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#b00000]">Encuentranos V3</p>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.92] text-balance md:text-7xl">
            Encuentra distribuidores mas rapido con una experiencia clara, premium y accionable.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            La experiencia de distribuidores mejora la navegacion con buscador visible, filtros por estado y ciudad, locator visual y acciones comerciales para compra y ubicacion.
          </p>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-5">
            <article className="rounded-[34px] bg-[linear-gradient(135deg,#b00000_0%,#7a0000_88%)] p-7 text-white shadow-[0_28px_70px_rgba(122,0,0,0.22)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f7dcd8]">Encuentra distribuidores mas rapido</p>
              <h2 className="mt-4 font-heading text-4xl font-semibold text-balance md:text-5xl">
                Busqueda clara, acciones directas y una lectura comercial inmediata.
              </h2>
              <p className="mt-4 text-sm leading-7 text-stone-200">
                V3 deja evidente que esta seccion resuelve compra, contacto y ubicacion, no solo un listado estatico.
              </p>
              <Link
                href="/designs/v3/contacto?intencion=distribuidor"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#fffdf8] px-5 text-sm font-semibold text-[#7a0000] transition hover:bg-white"
              >
                Quiero ser distribuidor
              </Link>
            </article>

            <article className={`${surface} p-6`}>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b00000]">Locator visual premium</p>
              <div className="mt-4 rounded-[26px] border border-dashed border-[#c9a24a]/40 bg-[#f8f2ea] p-5">
                <p className="text-sm leading-7 text-stone-600">
                  Planta, showroom y red de distribuidores presentados como un mapa comercial preparado para crecer con datos mas detallados y nuevas ciudades.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyProfile.headquarters)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Como llegar a planta
                </a>
                <Link
                  href="/designs/v3/contacto?intencion=visita"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Reservar visita
                </Link>
              </div>
            </article>
          </div>

          <div>
            <div className={`${surface} grid gap-4 p-5 lg:grid-cols-[1.1fr_0.9fr_0.9fr]`}>
              <label className="flex items-center gap-3 rounded-[22px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3">
                <Search className="h-4 w-4 text-stone-500" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400"
                  placeholder="Buscar por distribuidor, ciudad o estado"
                />
              </label>
              <select
                value={state}
                onChange={(event) => setState(event.target.value)}
                className="rounded-[22px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3 text-sm text-stone-900 outline-none"
              >
                <option>Todos</option>
                {states.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <select
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="rounded-[22px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3 text-sm text-stone-900 outline-none"
              >
                <option>Todas</option>
                {cities.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {visible.map((item) => (
                <article key={item.id} className={`${surface} p-6`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#b00000]">
                        {item.city}, {item.state}
                      </p>
                      <h3 className="mt-2 font-heading text-2xl font-semibold text-stone-950">{item.name}</h3>
                    </div>
                    <span className="rounded-full bg-[#fff0ec] px-3 py-1 text-xs font-semibold text-[#b00000]">
                      Web real
                    </span>
                  </div>
                  <div className="mt-5 space-y-4 text-sm leading-7 text-stone-600">
                    <p className="flex gap-3">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#b00000]" />
                      {item.address}
                    </p>
                    <p className="flex gap-3">
                      <PhoneCall className="mt-1 h-4 w-4 shrink-0 text-[#b00000]" />
                      {item.phone}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name} ${item.address}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#0e0e0e] px-4 text-sm font-semibold text-white transition hover:bg-stone-800"
                    >
                      Como llegar
                    </a>
                    <a
                      href={`tel:${item.phone.split("/")[0].trim().replace(/\s/g, "")}`}
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d8d1c7] px-4 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                    >
                      Llamar
                    </a>
                    <a
                      href={buildWhatsAppLink(`Hola, quiero informacion del distribuidor ${item.name} en ${item.city}, ${item.state}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d8d1c7] px-4 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                    >
                      WhatsApp
                    </a>
                    <Link
                      href="/designs/v3/contacto?intencion=distribuidor"
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d8d1c7] px-4 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                    >
                      Quiero ser distribuidor
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {!visible.length ? (
              <div className={`${surface} mt-5 p-8 text-center`}>
                <p className="font-heading text-3xl font-semibold text-stone-950">Sin resultados</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  No encontramos distribuidores con ese criterio. Prueba otra ciudad, otro estado o limpia la busqueda.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setState("Todos");
                    setCity("Todas");
                  }}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
                >
                  Limpiar busqueda
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}

export function V3ContactPage({ defaultMotive = "Cotizacion" }: { defaultMotive?: ContactMotive }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [motive, setMotive] = useState<ContactMotive>(
    v3ContactMotives.includes(defaultMotive) ? defaultMotive : "Cotizacion"
  );
  const [message, setMessage] = useState(getInitialContactMessage(defaultMotive));
  const [prepared, setPrepared] = useState(false);

  const summary = useMemo(
    () =>
      [
        `Nombre: ${name || "Por definir"}`,
        `Empresa o proyecto: ${company || "Por definir"}`,
        `Telefono: ${phone || "Por definir"}`,
        `Correo: ${email || "Por definir"}`,
        `Motivo: ${motive}`,
        "",
        message
      ].join("\n"),
    [company, email, message, motive, name, phone]
  );

  const mailtoHref = buildMailtoLink({
    subject: `Ceramica Carabobo | ${motive}`,
    body: summary
  });

  const whatsappHref = buildWhatsAppLink(summary);

  return (
    <main className="bg-[#f4efe7] text-stone-950">
      <section className="px-4 pb-12 pt-28 sm:px-6 lg:px-8 lg:pb-16 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#b00000]">Contacto V3</p>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.92] text-balance md:text-7xl">
            Una pagina clara y comercial para cotizar, coordinar visitas y abrir nuevas oportunidades.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
            V3 mantiene la claridad funcional de la pagina actual, pero la actualiza con una identidad premium, calida y alineada con el alcance cotizado.
          </p>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            <article className="rounded-[34px] bg-[linear-gradient(135deg,#b00000_0%,#7a0000_88%)] p-6 text-white shadow-[0_28px_70px_rgba(122,0,0,0.22)]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f7dcd8]">Canales directos</p>
              <div className="mt-4 space-y-4 text-sm leading-7 text-stone-100">
                <p className="flex gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#f7dcd8]" />
                  {companyProfile.email}
                </p>
                <p className="flex gap-3">
                  <PhoneCall className="mt-1 h-4 w-4 shrink-0 text-[#f7dcd8]" />
                  {companyProfile.mainPhone} · {companyProfile.valenciaPhone} · {companyProfile.guacaraPhone}
                </p>
                <p className="flex gap-3">
                  <Clock3 className="mt-1 h-4 w-4 shrink-0 text-[#f7dcd8]" />
                  {companyProfile.schedule}
                </p>
                <p className="flex gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#f7dcd8]" />
                  {companyProfile.headquarters}
                </p>
              </div>
            </article>

            <article className={`${surface} p-6`}>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b00000]">Acciones comerciales</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
                >
                  WhatsApp
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Correo
                </a>
                <a
                  href={`tel:${companyProfile.mainPhone.replace(/\D/g, "")}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Llamar
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMotive("Visita a showroom");
                    setMessage(getInitialContactMessage("Visita a showroom"));
                    setPrepared(true);
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Reservar visita
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMotive("Distribucion");
                    setMessage(getInitialContactMessage("Distribucion"));
                    setPrepared(true);
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
                >
                  Quiero ser distribuidor
                </button>
              </div>
            </article>
          </div>

          <div className={`${surface} p-6 sm:p-8`}>
            <div className="grid gap-4 md:grid-cols-2">
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Nombre"
                className="rounded-[20px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
              />
              <input
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Empresa o proyecto"
                className="rounded-[20px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
              />
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Telefono"
                className="rounded-[20px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
              />
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Correo"
                className="rounded-[20px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
              />
            </div>
            <div className="mt-4 grid gap-4">
              <select
                value={motive}
                onChange={(event) => {
                  const next = event.target.value as ContactMotive;
                  setMotive(next);
                  setMessage(getInitialContactMessage(next));
                }}
                className="rounded-[20px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3 text-sm text-stone-900 outline-none"
              >
                {v3ContactMotives.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="min-h-40 rounded-[24px] border border-[#d8d1c7] bg-[#fbf6ef] px-4 py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPrepared(true)}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
              >
                Preparar solicitud
              </button>
              <a
                href={mailtoHref}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
              >
                Preparar correo
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
              >
                Preparar WhatsApp
              </a>
            </div>
            {prepared ? (
              <div className="mt-6 rounded-[26px] border border-[#b00000]/15 bg-[#fff4f1] p-5">
                <p className="text-sm font-semibold text-stone-950">Solicitud lista para seguimiento comercial</p>
                <p className="mt-2 text-sm leading-7 text-stone-600">
                  La experiencia funciona sin backend: prepara el mensaje con contexto y lo envia por correo o WhatsApp de forma elegante y clara.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}

function CreatorLeadForm() {
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState<(typeof v3CreatorMotives)[number]>(v3CreatorMotives[0]);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(
    "Hola, quiero colaborar con Ceramica Carabobo en una activacion de contenido para aniversario, producto o comunidad."
  );
  const [prepared, setPrepared] = useState(false);

  const summary = [
    `Nombre: ${name || "Por definir"}`,
    `Especialidad: ${specialty}`,
    `Correo: ${email || "Por definir"}`,
    "",
    message
  ].join("\n");

  const mailtoHref = buildMailtoLink({
    subject: "Ceramica Carabobo | Creadores y comunidad",
    body: summary
  });

  const whatsappHref = buildWhatsAppLink(summary);

  return (
    <div className="rounded-[34px] bg-[linear-gradient(135deg,#b00000_0%,#7a0000_88%)] p-7 text-white shadow-[0_28px_70px_rgba(122,0,0,0.22)]">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f7dcd8]">Creadores y comunidad</p>
      <h2 className="mt-4 font-heading text-4xl font-semibold md:text-5xl">
        Una seccion final para sumar aliados, embajadores y contenido de marca.
      </h2>
      <p className="mt-4 text-sm leading-7 text-stone-200">
        La propuesta responde al alcance con un formulario funcional para personas interesadas en crear contenido, colaborar o activar experiencias alrededor de la marca.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nombre"
          className="rounded-[20px] border border-white/12 bg-white/8 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-300"
        />
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Correo"
          className="rounded-[20px] border border-white/12 bg-white/8 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-300"
        />
      </div>
      <div className="mt-4 grid gap-4">
        <select
          value={specialty}
          onChange={(event) => setSpecialty(event.target.value as (typeof v3CreatorMotives)[number])}
          className="rounded-[20px] border border-white/12 bg-white/8 px-4 py-3 text-sm text-white outline-none"
        >
          {v3CreatorMotives.map((item) => (
            <option key={item} className="text-stone-950">
              {item}
            </option>
          ))}
        </select>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="min-h-36 rounded-[24px] border border-white/12 bg-white/8 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-300"
        />
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setPrepared(true)}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#fffdf8] px-5 text-sm font-semibold text-[#7a0000] transition hover:bg-white"
        >
          Preparar propuesta
        </button>
        <a
          href={mailtoHref}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Correo
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          WhatsApp
        </a>
      </div>
      {prepared ? (
        <div className="mt-6 rounded-[26px] border border-white/12 bg-white/10 p-5">
          <p className="text-sm font-semibold text-white">Solicitud lista para comunidad y contenido</p>
          <p className="mt-2 text-sm leading-7 text-stone-100">
            El bloque deja la colaboracion preparada con salida por correo o WhatsApp, sin botones muertos y sin backend obligatorio.
          </p>
        </div>
      ) : null}
    </div>
  );
}

function FilterCluster({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#7a0000]">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              value === option
                ? "bg-[#b00000] text-white"
                : "border border-[#d8d1c7] bg-[#fffdf8] text-stone-700 hover:border-[#b00000]/30 hover:text-[#b00000]"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function V3ProductModal({
  product,
  onClose
}: {
  product: V3CatalogProduct;
  onClose: () => void;
}) {
  const [availabilityPrepared, setAvailabilityPrepared] = useState(false);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 px-4 py-8">
      <div className="max-h-full w-full max-w-6xl overflow-auto rounded-[34px] bg-[#fbf7f0] shadow-[0_35px_120px_rgba(0,0,0,0.28)]">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-4 sm:p-5">
            <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-[#d8d1c7]">
              <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 1024px) 48vw, 100vw" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">{product.visualStatus}</p>
                <p className="mt-2 font-heading text-3xl font-semibold">{product.name}</p>
              </div>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <PlaceholderVisualCard title="Render referencial" copy={product.visualStatus} />
              <PlaceholderVisualCard title="Caras / diseno" copy="Material visual por suministrar" />
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b00000]">{product.series}</p>
                <h3 className="mt-2 font-heading text-4xl font-semibold text-stone-950">{product.name}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d8d1c7] text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-stone-600">{product.description}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <DetailCard label="Serie" value={product.series} />
              <DetailCard label="Categoria" value={product.category} />
              <DetailCard label="Formato" value={product.format} />
              <DetailCard label="Acabado" value={product.finishes.join(", ")} />
              <DetailCard label="Uso recomendado" value={product.recommendedUse} />
              <DetailCard label="Cobertura" value={`${product.boxCoverageM2} m²/caja`} />
            </div>

            <div className="mt-6 rounded-[26px] bg-white p-5">
              <p className="text-sm font-semibold text-stone-950">Ficha tecnica basica</p>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-stone-600">
                <li>Aplicacion: {product.technicalSheet.application}</li>
                <li>Mantenimiento: {product.technicalSheet.maintenance}</li>
                <li>Origen: {product.technicalSheet.origin}</li>
                <li>Estado ficha: {product.specStatus}</li>
                <li>Nota: {product.technicalSheet.notes}</li>
              </ul>
            </div>

            <div className="mt-5 rounded-[24px] border border-dashed border-[#c9a24a]/40 bg-[#f8f2ea] p-5">
              <p className="text-sm font-semibold text-stone-950">Nota honesta de insumos</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                Esta ficha presenta la estructura final de la propuesta comercial y deja visibles los espacios premium para renders, caras y fichas tecnicas que aun falten por suministrar.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setAvailabilityPrepared(true)}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0e0e0e] px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                Consultar disponibilidad
              </button>
              <a
                href={buildProductInquiry(product)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
              >
                Cotizar por WhatsApp
              </a>
              <Link
                href="/designs/v3/contacto?intencion=producto"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/30 hover:text-[#b00000]"
              >
                Ir a contacto comercial
              </Link>
            </div>

            {availabilityPrepared ? (
              <div className="mt-5 rounded-[24px] border border-[#b00000]/15 bg-[#fff4f1] p-5">
                <p className="text-sm font-semibold text-stone-950">Consulta comercial preparada</p>
                <p className="mt-2 text-sm leading-7 text-stone-600">
                  La disponibilidad se maneja como estado local elegante y abre salida directa a WhatsApp o contacto, sin dejar botones muertos.
                </p>
                <a
                  href={buildWhatsAppLink(`Hola, quiero validar disponibilidad y lote para ${product.name} (${product.format}) de Ceramica Carabobo.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-[#b00000] px-4 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
                >
                  Abrir consulta
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function PlaceholderVisualCard({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="rounded-[24px] border border-dashed border-[#d8d1c7] bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#b00000]">{title}</p>
      <div className="mt-4 flex min-h-28 items-center justify-center rounded-[20px] bg-[#f5ede3] text-center text-sm leading-6 text-stone-500">
        {copy}
      </div>
    </div>
  );
}

function DetailCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-[#d8d1c7] bg-[#fffdf9] p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">{label}</p>
      <p className="mt-2 text-sm leading-6 text-stone-700">{value}</p>
    </div>
  );
}

function getInitialContactMessage(motive: ContactMotive) {
  if (motive === "Distribucion") {
    return "Hola, quiero conocer el proceso comercial para convertirme en distribuidor de Ceramica Carabobo.";
  }

  if (motive === "Visita a showroom") {
    return "Hola, quiero reservar una visita y recibir orientacion comercial sobre productos y formatos.";
  }

  if (motive === "Disponibilidad de producto") {
    return "Hola, quiero consultar disponibilidad, formato y lote para una referencia del catalogo.";
  }

  if (motive === "Soporte tecnico") {
    return "Hola, necesito orientacion tecnica sobre aplicacion, mantenimiento o especificacion.";
  }

  if (motive === "Creadores / contenido") {
    return "Hola, quiero proponer una colaboracion de contenido o comunidad para la marca.";
  }

  return "Hola, quiero recibir atencion comercial sobre productos, distribuidores o asesorias.";
}
