"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { Calculator, Check, Search, SlidersHorizontal, X } from "lucide-react";
import { productFinishes, productFormats, products, productStyles, productUses } from "@/data/catalog/products";
import { buildProductInquiry, buildWhatsAppLink } from "@/lib/commerce";
import type { Product, ProductFinish, ProductFormat, ProductUse } from "@/data/catalog/types";

export function V2ProductsPage() {
  const [query, setQuery] = useState("");
  const [finish, setFinish] = useState<"Todos" | ProductFinish>("Todos");
  const [format, setFormat] = useState<"Todos" | ProductFormat>("Todos");
  const [use, setUse] = useState<"Todos" | ProductUse>("Todos");
  const [style, setStyle] = useState<"Todos" | Product["style"]>("Todos");
  const [selected, setSelected] = useState<Product | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [calculatorProductId, setCalculatorProductId] = useState(products[0]?.id ?? "");
  const [area, setArea] = useState("48");
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(
    () =>
      products.filter((product) => {
        const haystack = `${product.name} ${product.collection} ${product.description} ${product.style}`.toLowerCase();
        const matchesQuery = !deferredQuery.trim() || haystack.includes(deferredQuery.trim().toLowerCase());
        const matchesFinish = finish === "Todos" || product.finishes.includes(finish);
        const matchesFormat = format === "Todos" || product.format === format;
        const matchesUse = use === "Todos" || product.uses.includes(use);
        const matchesStyle = style === "Todos" || product.style === style;

        return matchesQuery && matchesFinish && matchesFormat && matchesUse && matchesStyle;
      }),
    [deferredQuery, finish, format, style, use]
  );

  const compareProducts = useMemo(
    () => products.filter((product) => compareIds.includes(product.id)),
    [compareIds]
  );

  const calculatorProduct = useMemo(
    () => products.find((product) => product.id === calculatorProductId) ?? products[0],
    [calculatorProductId]
  );

  const adjustedArea = Number.isFinite(Number(area)) ? Number(area) * 1.1 : 0;
  const estimatedBoxes = calculatorProduct ? Math.ceil(adjustedArea / calculatorProduct.boxCoverageM2) : 0;

  function clearFilters() {
    setQuery("");
    setFinish("Todos");
    setFormat("Todos");
    setUse("Todos");
    setStyle("Todos");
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
    <main className="bg-[#0a0a0a] text-white">
      <section className="relative overflow-hidden px-4 pb-12 pt-32 sm:px-6 lg:px-8 lg:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(148,0,3,0.35),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_38%)]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0b7b7]">Catálogo V2</p>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.94] text-balance md:text-7xl">
            Una herramienta comercial avanzada, no una simple grilla.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            Busca, filtra, compara, calcula consumo y prepara consultas con una interfaz más oscura, técnica y orientada a ventas.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">Búsqueda y filtros</p>
              <p className="mt-2 text-sm leading-7 text-stone-300">Encuentra rápidamente superficies por formato, acabado, uso y estilo.</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">Consulta comercial</p>
              <p className="mt-2 text-sm leading-7 text-stone-300">Cada referencia puede abrir cotización, disponibilidad y vista rápida con contexto.</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">Apoyo a decisión</p>
              <p className="mt-2 text-sm leading-7 text-stone-300">Calculadora, comparador y recomendaciones para orientar mejor la selección.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 rounded-[34px] border border-white/10 bg-white/5 p-5 lg:grid-cols-[1.18fr_0.82fr] lg:p-6">
            <div>
              <label className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-black/20 px-4 py-3">
                <Search className="h-4 w-4 text-stone-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-stone-500"
                  placeholder="Buscar por producto, colección o estilo"
                />
              </label>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <FilterRow label="Acabado" value={finish} options={["Todos", ...productFinishes]} onChange={(value) => setFinish(value as "Todos" | ProductFinish)} />
                <FilterRow label="Formato" value={format} options={["Todos", ...productFormats]} onChange={(value) => setFormat(value as "Todos" | ProductFormat)} />
                <FilterRow label="Uso" value={use} options={["Todos", ...productUses]} onChange={(value) => setUse(value as "Todos" | ProductUse)} />
                <FilterRow label="Estilo" value={style} options={["Todos", ...productStyles]} onChange={(value) => setStyle(value as "Todos" | Product["style"])} />
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Limpiar filtros
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setCompareIds([]);
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Volver a ver todos
                </button>
              </div>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-[#111111] p-5">
              <div className="flex items-center gap-2 text-sm text-stone-300">
                <Calculator className="h-4 w-4" />
                Calculadora comercial
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-stone-500">Cálculo referencial para estimación inicial</p>
              <div className="mt-4 grid gap-3">
                <select
                  value={calculatorProductId}
                  onChange={(event) => setCalculatorProductId(event.target.value)}
                  className="rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
                >
                  {products.map((product) => (
                    <option key={product.id} value={product.id} className="text-stone-950">
                      {product.name} · {product.format}
                    </option>
                  ))}
                </select>
                <input
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  className="rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-500"
                  placeholder="Área estimada en m²"
                />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[22px] bg-white/5 p-4">
                  <p className="text-2xl font-semibold text-white">{adjustedArea.toFixed(1)} m²</p>
                  <p className="mt-1 text-xs text-stone-400">área con 10% de merma</p>
                </div>
                <div className="rounded-[22px] bg-white/5 p-4">
                  <p className="text-2xl font-semibold text-white">{estimatedBoxes}</p>
                  <p className="mt-1 text-xs text-stone-400">cajas aproximadas</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-3">
            <p className="text-sm text-stone-400">{visible.length} resultados visibles</p>
            <div className="flex items-center gap-2 text-sm text-stone-400">
              <SlidersHorizontal className="h-4 w-4" />
              {compareIds.length} productos en comparador
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((product) => {
              const compared = compareIds.includes(product.id);

              return (
                <article key={product.id} className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5">
                  <div className="relative aspect-[4/3]">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-stone-300">{product.collection}</p>
                      <h2 className="mt-2 font-heading text-3xl font-semibold text-white">{product.name}</h2>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-carabobo/15 px-3 py-1 text-xs font-semibold text-[#f4cccc]">{product.format}</span>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-stone-300">{product.style}</span>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-stone-300">{product.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {product.finishes.map((item) => (
                        <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-stone-300">
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 text-sm text-stone-400">Beneficio: {product.tone}</div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSelected(product)}
                        className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
                      >
                        Vista rápida
                      </button>
                      <a
                        href={buildProductInquiry(product)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        Cotizar por WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleCompare(product.id)}
                        className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition ${
                          compared ? "bg-white text-stone-950" : "border border-white/10 text-white hover:bg-white/10"
                        }`}
                      >
                        {compared ? (
                          <>
                            <Check className="mr-2 h-4 w-4" />
                            En comparador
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
            <div className="mt-8 rounded-[30px] border border-dashed border-white/15 bg-white/5 p-8 text-center">
              <p className="font-heading text-3xl font-semibold text-white">Sin resultados</p>
              <p className="mt-3 text-sm leading-7 text-stone-400">
                No encontramos productos con esos criterios. Puedes limpiar filtros o volver a ver todos.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
              >
                Limpiar filtros
              </button>
            </div>
          ) : null}

          {compareProducts.length ? (
            <section className="mt-12 rounded-[34px] border border-white/10 bg-white/5 p-6">
              <h3 className="font-heading text-3xl font-semibold text-white">Comparador simple</h3>
              <p className="mt-2 text-sm text-stone-400">Comparación referencial basada en la ficha comercial disponible.</p>
              <div className="mt-6 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-stone-400">
                      <th className="pb-3 pr-6 font-medium">Producto</th>
                      <th className="pb-3 pr-6 font-medium">Formato</th>
                      <th className="pb-3 pr-6 font-medium">Acabado</th>
                      <th className="pb-3 pr-6 font-medium">Uso</th>
                      <th className="pb-3 font-medium">Estilo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compareProducts.map((product) => (
                      <tr key={product.id} className="border-b border-white/5 align-top">
                        <td className="py-4 pr-6 font-semibold text-white">{product.name}</td>
                        <td className="py-4 pr-6 text-stone-300">{product.format}</td>
                        <td className="py-4 pr-6 text-stone-300">{product.finishes.join(", ")}</td>
                        <td className="py-4 pr-6 text-stone-300">{product.uses.join(", ")}</td>
                        <td className="py-4 text-stone-300">{product.style}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          <section className="mt-12 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,#171717_0%,#0d0d0d_72%)] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Recomendaciones</p>
              <h3 className="mt-3 font-heading text-3xl font-semibold text-white">
                Sigue explorando formatos, estilos y superficies relacionadas.
              </h3>
              <p className="mt-4 text-sm leading-7 text-stone-300">
                El catálogo no termina en la búsqueda: estas referencias ayudan a abrir alternativas cercanas para especificación, venta o comparación rápida.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contacto?intencion=producto"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
                >
                  Solicita una cotización
                </Link>
                <a
                  href={buildWhatsAppLink("Hola, quiero orientación comercial para elegir productos de Cerámica Carabobo.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Hablar con asesor
                </a>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {products.slice(0, 3).map((product) => (
                <article key={`recommended-${product.id}`} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-400">{product.collection}</p>
                  <h4 className="mt-2 font-heading text-2xl font-semibold text-white">{product.name}</h4>
                  <p className="mt-3 text-sm leading-7 text-stone-300">{product.description}</p>
                  <button
                    type="button"
                    onClick={() => setSelected(product)}
                    className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full border border-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Ver detalle
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      {selected ? (
        <V2ProductModal
          key={selected.id}
          product={selected}
          onClose={() => setSelected(null)}
          onSelect={(next) => setSelected(next)}
        />
      ) : null}
    </main>
  );
}

function FilterRow({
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
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-stone-500">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              value === option ? "bg-carabobo text-white" : "border border-white/10 text-stone-300 hover:bg-white/10"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function V2ProductModal({
  product,
  onClose,
  onSelect
}: {
  product: Product;
  onClose: () => void;
  onSelect: (product: Product) => void;
}) {
  const [availabilityReady, setAvailabilityReady] = useState(false);
  const related = products.filter((item) => item.id !== product.id && (item.style === product.style || item.format === product.format)).slice(0, 3);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 px-4 py-8">
      <div className="max-h-full w-full max-w-6xl overflow-auto rounded-[34px] border border-white/10 bg-[#121212] text-white">
        <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
          <div className="relative min-h-[320px]">
            <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">{product.collection}</p>
                <h3 className="mt-2 font-heading text-4xl font-semibold">{product.name}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar producto"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-7 text-stone-300">{product.description}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <DetailBox label="Formato" value={product.format} />
              <DetailBox label="Acabado" value={product.finishes.join(", ")} />
              <DetailBox label="Uso recomendado" value={product.uses.join(", ")} />
              <DetailBox label="Estilo" value={product.style} />
              <DetailBox label="Beneficio" value={product.tone} />
              <DetailBox label="Ficha básica" value={product.technicalSheet.application} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setAvailabilityReady(true)}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
              >
                Consultar disponibilidad
              </button>
              <a
                href={buildProductInquiry(product)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Cotizar por WhatsApp
              </a>
            </div>
            {availabilityReady ? (
              <div className="mt-5 rounded-[24px] border border-carabobo/20 bg-carabobo/10 p-5">
                <p className="text-sm font-semibold text-white">Consulta lista para enviar</p>
                <p className="mt-2 text-sm leading-7 text-stone-200">
                  Nuestro equipo comercial puede ayudarte a validar disponibilidad actual y orientar la mejor opción para tu proyecto.
                </p>
                <a
                  href={buildWhatsAppLink(`Hola, quiero consultar disponibilidad actual para ${product.name} (${product.format}) de Cerámica Carabobo.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-stone-950 transition hover:bg-stone-200"
                >
                  Abrir consulta
                </a>
              </div>
            ) : null}
            <div className="mt-6">
              <p className="text-sm font-semibold text-white">Recomendaciones relacionadas</p>
              <div className="mt-3 grid gap-3">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelect(item)}
                    className="rounded-[20px] border border-white/10 px-4 py-3 text-left transition hover:bg-white/10"
                  >
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="mt-1 text-sm text-stone-300">{item.format} · {item.style}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">{label}</p>
      <p className="mt-2 text-sm leading-6 text-stone-300">{value}</p>
    </div>
  );
}
