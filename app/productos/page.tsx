import type { Metadata } from "next";
import { PageHero } from "@/components/commerce/PageHero";
import { ProductCatalog } from "@/components/commerce/ProductCatalog";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Catálogo de Cerámica Carabobo con búsqueda, filtros por acabado, formato y uso, comparador simple y detalle comercial de producto."
};

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Catálogo avanzado"
        title="Explora productos por nombre, acabado, formato y uso recomendado."
        copy="La página de productos ahora opera como herramienta comercial: filtra, compara, calcula consumo y consulta disponibilidad o cotización por referencia."
        chips={["Búsqueda por nombre", "Filtros comerciales", "Comparador simple", "Calculadora de m²"]}
      />
      <ProductCatalog />
    </main>
  );
}
