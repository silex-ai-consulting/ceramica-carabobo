import type { Metadata } from "next";
import { V3ProductsPage, v3Metadata } from "@/components/designs/v3/V3Pages";

export const metadata: Metadata = v3Metadata.products;

type DesignV3ProductsPageProps = {
  searchParams?: {
    serie?: string;
  };
};

export default function DesignV3ProductsPage({ searchParams }: DesignV3ProductsPageProps) {
  return <V3ProductsPage initialSeries={searchParams?.serie} />;
}
