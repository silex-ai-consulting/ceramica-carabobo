import type { Metadata } from "next";
import { ProductGallery } from "@/components/sections/ProductGallery";

export const metadata: Metadata = {
  title: "Productos | Cerámica Carabobo",
  description: "Galería de colecciones Cerámica Carabobo: Zeus, Nogal e Hydra."
};

export default function ProductsPage() {
  return (
    <main>
      <ProductGallery />
    </main>
  );
}
