import type { Metadata } from "next";
import { V2ProductsPage } from "@/components/v2/V2ProductsPage";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Diseño V2 del catálogo Cerámica Carabobo con filtros avanzados, comparador, calculadora, recomendaciones y cotización."
};

export default function ProductsPage() {
  return <V2ProductsPage />;
}
