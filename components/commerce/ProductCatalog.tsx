"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { Calculator, Check, Search, X } from "lucide-react";
import { productFinishes, productFormats, products, productUses } from "@/data/catalog/products";
import { buildProductInquiry } from "@/lib/commerce";
import type { Product, ProductFinish, ProductFormat, ProductUse } from "@/data/catalog/types";

const buttonBase =
  "rounded-full border px-4 py-2 text-sm font-medium transition";

export function ProductCatalog() {
  const [query, setQuery] = useState("");
  const [finish, setFinish] = useState<"Todos" | ProductFinish>("Todos");
  const [format, setFormat] = useState<"Todos" | ProductFormat>("Todos");
  const [use, setUse] = useState<"Todos" | ProductUse>("Todos");
  const [selected, setSelected] = useState<Product | null>(products[0] ?? null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [calculatorProductId, setCalculatorProductId] = useState(products[0]?.id ?? "");
  const [area, setArea] = useState("35");
  const deferredQuery = useDeferredValue(query);

  const visible = products.filter((product) => {
    const matchesQuery =
      !deferredQuery.trim() ||
      `${product.name} ${product.collection} ${product.description}`.toLowerCase().includes(deferredQuery.trim().toLowerCase());
    const matchesFinish = finish === "Todos" || product.finishes.includes(finish);
    const matchesFormat = format === "Todos" || product.format === format;
    const matchesUse = use === "Todos" || product.uses.includes(use);

    return matchesQuery && matchesFinish && matchesFormat && matchesUse;
  });

  const compareProducts = products.filter((product) => compareIds.includes(product.id));
  const calculatorProduct = products.find((product) => product.id === calculatorProductId) ?? products[0];
  const numericArea = Number(area);
  const adjustedArea = Number.isFinite(numericArea) && calculatorProduct ? numericArea * 1.1 : 0;
  const estimatedBoxes =
    Number.isFinite(numericArea) && calculatorProduct ? Math.ceil(adjustedArea / calculatorProduct.boxCoverageM2) : 0;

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
    <section className="bg-[#f5f1eb] px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 rounded-[32px] border border-stone-900/10 bg-white p-5 shadow-soft lg:grid-cols-[1.3fr_0.7fr] lg:p-6">
          <div>
            <label className="flex items-center gap-3 rounded-[22px] border border-stone-900/10 bg-[#f6f2ed] px-4 py-3">
              <Search className="h-4 w-4 text-stone-500" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400"
                placeholder="Buscar por nombre o colección"
              />
            </label>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              <FilterGroup
                label="Acabado"
                value={finish}
                options={["Todos", ...productFinishes]}
                onChange={(next) => setFinish(next as "Todos" | ProductFinish)}
              />
              <FilterGroup
                label="Formato"
                value={format}
                options={["Todos", ...productFormats]}
                onChange={(next) => setFormat(next as "Todos" | ProductFormat)}
              />
              <FilterGroup
                label="Uso"
                value={use}
                options={["Todos", ...productUses]}
                onChange={(next) => setUse(next as "Todos" | ProductUse)}
              />
            </div>
          </div>

          <div className="rounded-[28px] bg-[#111111] p-5 text-white">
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
                {products.map((product) => (
                  <option key={product.id} value={product.id} className="text-stone-950">
                    {product.name} · {product.format}
                  </option>
                ))}
              </select>
              <input
                value={area}
                onChange={(event) => setArea(event.target.value)}
                className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-400"
                placeholder="Área en m²"
              />
            </div>
            {calculatorProduct ? (
              <div className="mt-4 rounded-[22px] bg-white/5 p-4">
                <p className="text-sm text-stone-300">Resultado referencial</p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-2xl font-semibold text-white">{adjustedArea.toFixed(1)} m²</p>
                    <p className="text-xs text-stone-400">incluye 10% de merma</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-white">{estimatedBoxes}</p>
                    <p className="text-xs text-stone-400">cajas aproximadas</p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <p className="text-sm text-stone-600">
            {visible.length} productos visibles · compara hasta 3 referencias.
          </p>
          {compareIds.length ? (
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-sm font-semibold text-carabobo transition hover:text-[#b40004]"
            >
              Limpiar comparador
            </button>
          ) : null}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((product) => {
            const compared = compareIds.includes(product.id);

            return (
              <article key={product.id} className="overflow-hidden rounded-[30px] border border-stone-900/10 bg-white shadow-soft">
                <div className="relative aspect-[4/3]">
                  <Image src={product.image} alt={`${product.name} de Cerámica Carabobo`} fill className="object-cover" sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-200">
                      {product.collection}
                    </p>
                    <h2 className="mt-2 font-heading text-3xl font-semibold text-white">{product.name}</h2>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#f7ebe9] px-3 py-1 text-xs font-semibold text-carabobo">
                      {product.format}
                    </span>
                    {product.finishes.map((item) => (
                      <span key={item} className="rounded-full border border-stone-900/10 px-3 py-1 text-xs text-stone-600">
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-stone-600">{product.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.uses.map((item) => (
                      <span key={item} className="rounded-full bg-[#f5f1eb] px-3 py-1 text-xs text-stone-700">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      className="inline-flex min-h-10 items-center justify-center rounded-full bg-stone-950 px-4 text-sm font-semibold text-white transition hover:bg-stone-800"
                    >
                      Ver detalle
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompare(product.id)}
                      className={`inline-flex min-h-10 items-center justify-center rounded-full px-4 text-sm font-semibold transition ${
                        compared
                          ? "bg-[#f8e3e3] text-carabobo"
                          : "border border-stone-900/10 text-stone-900 hover:border-carabobo/30 hover:text-carabobo"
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
          <div className="mt-8 rounded-[28px] border border-dashed border-stone-900/15 bg-white p-8 text-center text-stone-600">
            No encontramos referencias con esos filtros. Prueba combinaciones más amplias.
          </div>
        ) : null}

        {compareProducts.length ? (
          <section className="mt-12 rounded-[32px] border border-stone-900/10 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Comparador</p>
                <h3 className="mt-2 font-heading text-3xl font-semibold text-stone-950">Comparación rápida</h3>
              </div>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-900/10 text-stone-500">
                    <th className="pb-3 pr-6 font-medium">Producto</th>
                    <th className="pb-3 pr-6 font-medium">Formato</th>
                    <th className="pb-3 pr-6 font-medium">Acabado</th>
                    <th className="pb-3 pr-6 font-medium">Uso</th>
                    <th className="pb-3 font-medium">Estilo</th>
                  </tr>
                </thead>
                <tbody>
                  {compareProducts.map((product) => (
                    <tr key={product.id} className="border-b border-stone-900/5 align-top">
                      <td className="py-4 pr-6 font-semibold text-stone-950">{product.name}</td>
                      <td className="py-4 pr-6 text-stone-600">{product.format}</td>
                      <td className="py-4 pr-6 text-stone-600">{product.finishes.join(", ")}</td>
                      <td className="py-4 pr-6 text-stone-600">{product.uses.join(", ")}</td>
                      <td className="py-4 text-stone-600">{product.style}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}
      </div>

      {selected ? <ProductDetailModal product={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  );
}

function FilterGroup({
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
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`${buttonBase} ${
              value === option
                ? "border-carabobo bg-carabobo text-white"
                : "border-stone-900/10 bg-white text-stone-700 hover:border-carabobo/30 hover:text-carabobo"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductDetailModal({
  product,
  onClose
}: {
  product: Product;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 px-4 py-10">
      <div className="max-h-full w-full max-w-5xl overflow-auto rounded-[32px] bg-white shadow-[0_35px_120px_rgba(0,0,0,0.35)]">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[320px]">
            <Image src={product.image} alt={`${product.name} de Cerámica Carabobo`} fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">{product.collection}</p>
                <h3 className="mt-2 font-heading text-4xl font-semibold text-stone-950">{product.name}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-900/10 text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
                aria-label="Cerrar detalle"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-7 text-stone-600">{product.description}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <DetailItem label="Formato" value={product.format} />
              <DetailItem label="Acabado" value={product.finishes.join(", ")} />
              <DetailItem label="Uso recomendado" value={product.uses.join(", ")} />
              <DetailItem label="Estilo" value={product.style} />
              <DetailItem label="Origen" value={product.technicalSheet.origin} />
              <DetailItem label="Cobertura referencial" value={`${product.boxCoverageM2} m²/caja`} />
            </div>
            <div className="mt-6 rounded-[26px] bg-[#f5f1eb] p-5">
              <p className="text-sm font-semibold text-stone-900">Ficha técnica básica</p>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-stone-600">
                <li>Aplicación: {product.technicalSheet.application}</li>
                <li>Mantenimiento: {product.technicalSheet.maintenance}</li>
                <li>Nota: {product.technicalSheet.notes}</li>
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/designs/v1/contacto?intencion=producto"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                Consultar disponibilidad
              </Link>
              <a
                href={buildProductInquiry(product)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-stone-900/10 px-5 text-sm font-semibold text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
              >
                Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-stone-900/10 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">{label}</p>
      <p className="mt-2 text-sm leading-6 text-stone-700">{value}</p>
    </div>
  );
}
