import type { Metadata } from "next";
import { V2NosotrosPage } from "@/components/v2/V2NosotrosPage";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Diseño V2 de Nosotros para Cerámica Carabobo con storytelling industrial, timeline moderno y manifiesto visual."
};

export default function NosotrosPage() {
  return <V2NosotrosPage />;
}
