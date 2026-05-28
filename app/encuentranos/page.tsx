import type { Metadata } from "next";
import { V2LocatorPage } from "@/components/v2/V2LocatorPage";

export const metadata: Metadata = {
  title: "Encuéntranos",
  description:
    "Diseño V2 del locator de Cerámica Carabobo con filtros, tarjetas premium y enlaces a Google Maps, llamada y WhatsApp."
};

export default function EncuentranosPage() {
  return <V2LocatorPage />;
}
