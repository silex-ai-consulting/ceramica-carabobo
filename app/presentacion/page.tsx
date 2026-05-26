import type { Metadata } from "next";
import { PresentationHub } from "@/components/presentation/PresentationHub";

export const metadata: Metadata = {
  title: "Presentación",
  description:
    "Dashboard de presentación para abrir la web real de referencia, el Diseño Original, el Diseño V1 preservado y el Diseño V2 actual."
};

export default function PresentacionPage() {
  return <PresentationHub />;
}
