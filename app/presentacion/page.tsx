import type { Metadata } from "next";
import { PresentationHub } from "@/components/presentation/PresentationHub";

export const metadata: Metadata = {
  title: "Presentación",
  description:
    "Presentación comercial para comparar la web actual, el Diseño Original, el Diseño V1, el Diseño V2 y el Diseño V3."
};

export default function PresentacionPage() {
  return <PresentationHub />;
}
