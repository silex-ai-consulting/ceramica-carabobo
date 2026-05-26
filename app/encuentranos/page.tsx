import type { Metadata } from "next";
import { DistributorDirectory } from "@/components/commerce/DistributorDirectory";
import { PageHero } from "@/components/commerce/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Encuéntranos",
  description:
    "Busca distribuidores de Cerámica Carabobo por estado o ciudad y accede a rutas, llamadas y atención comercial."
};

export default function EncuentranosPage() {
  return (
    <main>
      <PageHero
        eyebrow="Encuéntranos"
        title="Ubica distribuidores por estado, ciudad y punto de atención."
        copy="Esta nueva experiencia de distribuidores mejora la búsqueda, acelera el contacto y deja la base preparada para futuras integraciones con mapas y cobertura nacional expandida."
        chips={["Estados", "Ciudades", "Llamada", "Cómo llegar"]}
      />
      <DistributorDirectory />
      <section className="bg-white px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl rounded-[34px] bg-[#111111] p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-300">Expansión comercial</p>
          <h2 className="mt-4 max-w-3xl font-heading text-4xl font-semibold text-balance md:text-5xl">
            ¿Quieres distribuir Cerámica Carabobo en tu zona?
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-300">
            La plataforma ya incluye un flujo claro para captar nuevos distribuidores y redirigirlos al equipo comercial.
          </p>
          <Button href="/contacto?intencion=distribuidor" variant="dark" className="mt-7">
            Quiero ser distribuidor
          </Button>
        </div>
      </section>
    </main>
  );
}
