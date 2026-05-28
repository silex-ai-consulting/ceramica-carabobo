import type { Metadata } from "next";
import { V3ContactPage, v3Metadata } from "@/components/designs/v3/V3Pages";

export const metadata: Metadata = v3Metadata.contact;

type DesignV3ContactPageProps = {
  searchParams?: {
    intencion?: string;
  };
};

export default function DesignV3ContactPage({ searchParams }: DesignV3ContactPageProps) {
  const defaultMotive =
    searchParams?.intencion === "distribuidor"
      ? "Distribucion"
      : searchParams?.intencion === "visita"
        ? "Visita a showroom"
        : searchParams?.intencion === "producto"
          ? "Disponibilidad de producto"
          : "Cotizacion";

  return <V3ContactPage defaultMotive={defaultMotive} />;
}
