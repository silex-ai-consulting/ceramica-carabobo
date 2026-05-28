import type { Metadata } from "next";
import { V1ContactoPage, v1Metadata } from "@/components/designs/v1/V1Pages";

export const metadata: Metadata = v1Metadata.contact;

type DesignV1ContactPageProps = {
  searchParams?: {
    intencion?: string;
  };
};

export default function DesignV1ContactoPage({ searchParams }: DesignV1ContactPageProps) {
  const defaultInterest =
    searchParams?.intencion === "distribuidor"
      ? "Quiero ser distribuidor"
      : searchParams?.intencion === "producto"
        ? "Cotización de producto"
        : "Solicitud comercial";

  return <V1ContactoPage defaultInterest={defaultInterest} />;
}
