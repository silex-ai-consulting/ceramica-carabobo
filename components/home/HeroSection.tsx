import Image from "next/image";
import { homeMetrics } from "@/data/catalog/company";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/commerce";
import { withBasePath } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#111111] px-4 pb-16 pt-28 text-white sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
      <div className="absolute inset-0">
        <Image
          src={withBasePath("/images/hero-cipres.jpg")}
          alt="Ambiente arquitectónico con piezas de Cerámica Carabobo"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(12,12,11,0.92)_0%,rgba(12,12,11,0.7)_38%,rgba(12,12,11,0.45)_60%,rgba(12,12,11,0.86)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(148,0,3,0.45),transparent_24%),linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:auto,90px_90px,90px_90px]" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-4xl pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-stone-300">Cerámica Carabobo</p>
          <h1 className="mt-6 font-heading text-[clamp(3rem,8vw,6.8rem)] font-semibold leading-[0.92] text-balance">
            Fabricación venezolana.
            <span className="block text-[#f0b7b7]">Calidad internacional.</span>
            <span className="block">Liderazgo cerámico con ambición mundial.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-200">
            Una propuesta digital comercial para mostrar historia, catálogo, distribuidores y atención premium con una narrativa de industria, diseño y confianza.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/designs/v1/productos">Ver catálogo</Button>
            <Button
              href={buildWhatsAppLink("Hola, quiero cotizar productos de Cerámica Carabobo para mi proyecto.")}
              variant="dark"
              external
            >
              Cotizar por WhatsApp
            </Button>
            <Button href="/designs/v1/encuentranos" variant="dark">
              Encontrar distribuidor
            </Button>
          </div>
        </div>

        <div className="grid gap-4 self-end pb-6 sm:grid-cols-2">
          {homeMetrics.map((item) => (
            <div key={item.label} className="rounded-[28px] border border-white/12 bg-white/8 p-5 backdrop-blur">
              <p className="font-heading text-3xl font-semibold text-white">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-stone-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
