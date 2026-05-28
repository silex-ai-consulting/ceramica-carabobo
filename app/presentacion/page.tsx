import type { Metadata } from "next";
import { PresentationHub } from "@/components/presentation/PresentationHub";

export const metadata: Metadata = {
  title: "Presentacion",
  description:
    "Dashboard para abrir la web real de referencia, el Diseno Original, el Diseno V1, el Diseno V2 y el nuevo Diseno V3."
};

export default function PresentacionPage() {
  return <PresentationHub />;
}
