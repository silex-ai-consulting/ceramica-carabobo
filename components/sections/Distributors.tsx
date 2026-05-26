import { MapPin, Navigation, Store } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Distributors() {
  return (
    <section id="distribuidores" className="bg-obsidian px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-copper">Distribuidores</p>
          <h2 className="font-heading text-5xl font-semibold leading-[1.02] text-warm md:text-7xl">
            Encuentra. Contacta. Acércate.
          </h2>
          <p className="mt-6 text-lg leading-8 text-warm/68">
            Visita nuestros distribuidores autorizados y descubre cómo renovar tus espacios con productos Cerámica Carabobo.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/#mapa">Ubicación de las tiendas</Button>
            <Button href="/#contacto" variant="secondary">Quiero ser distribuidor</Button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div id="mapa" className="glass rounded-[28px] p-5">
            <div className="relative h-[420px] overflow-hidden rounded-2xl bg-[#181713] surface-line">
              <div className="absolute left-[18%] top-[28%] h-28 w-28 rounded-full border border-copper/30 bg-copper/10 blur-xl" />
              <div className="absolute right-[20%] top-[40%] h-32 w-32 rounded-full border border-carabobo/30 bg-carabobo/15 blur-xl" />
              <div className="absolute inset-6 rounded-2xl border border-warm/10" />
              <div className="absolute left-10 top-10 rounded-2xl border border-warm/10 bg-obsidian/80 p-4">
                <MapPin className="mb-3 h-5 w-5 text-copper" />
                <p className="text-sm font-semibold text-warm">Valencia, Carabobo</p>
                <p className="mt-1 max-w-[240px] text-xs leading-5 text-warm/50">Av. Lisandro Alvarado junto la Guacamaya.</p>
              </div>
              <div className="absolute bottom-8 right-8 grid gap-3 sm:w-72">
                {["Tiendas autorizadas", "Asesoría comercial"].map((label) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-warm/10 bg-warm/8 p-4">
                    {label.includes("Tiendas") ? <Store className="h-5 w-5 text-copper" /> : <Navigation className="h-5 w-5 text-copper" />}
                    <span className="text-sm text-warm/76">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
