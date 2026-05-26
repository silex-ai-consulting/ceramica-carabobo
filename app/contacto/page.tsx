import type { Metadata } from "next";
import { V2ContactPage } from "@/components/v2/V2ContactPage";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Diseño V2 de contacto Cerámica Carabobo con motivos de consulta, preparación local de solicitudes y CTAs comerciales."
};

type ContactPageProps = {
  searchParams?: {
    intencion?: string;
  };
};

export default function ContactoPage({ searchParams }: ContactPageProps) {
  const defaultMotive =
    searchParams?.intencion === "distribuidor"
      ? "Distribución"
      : searchParams?.intencion === "visita"
        ? "Visita a showroom"
        : searchParams?.intencion === "producto"
          ? "Disponibilidad de producto"
          : "Cotización";

  return <V2ContactPage defaultMotive={defaultMotive} />;
}
