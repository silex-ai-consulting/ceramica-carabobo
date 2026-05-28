import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { companyProfile } from "@/data/catalog/company";
import { buildWhatsAppLink } from "@/lib/commerce";
import { withBasePath } from "@/lib/site";

const navItems = [
  { label: "Inicio", href: "/designs/v3" },
  { label: "Productos", href: "/designs/v3/productos" },
  { label: "Nosotros", href: "/designs/v3/nosotros" },
  { label: "Encuentranos", href: "/designs/v3/encuentranos" },
  { label: "Contacto", href: "/designs/v3/contacto" }
] as const;

export function V3Footer() {
  return (
    <footer className="border-t border-[#d8d1c7] bg-[linear-gradient(180deg,#f4efe7_0%,#efe7dc_100%)] px-4 py-14 text-stone-950 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="relative mb-8 h-12 w-48">
            <Image src={withBasePath("/images/logo-carabobo.png")} alt="Ceramica Carabobo" fill className="object-contain object-left" />
          </div>
          <div className="inline-flex rounded-full border border-[#b00000]/15 bg-[#fffdf8] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b00000]">
            Anniversary Commercial Concept
          </div>
          <h2 className="mt-5 max-w-xl font-heading text-3xl font-semibold leading-tight md:text-4xl">
            70 anos construyendo hogares, industria y diseno ceramico desde Venezuela.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600">
            Una propuesta mas clara, calida y comercial para presentar catalogo, distribuidores, historia y atencion institucional en una sola experiencia.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/designs/v3/productos"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white transition hover:bg-[#7a0000]"
            >
              Abrir catalogo
            </Link>
            <a
              href={buildWhatsAppLink("Hola, quiero recibir asesoria comercial sobre Ceramica Carabobo.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#b00000]/15 bg-[#fffdf8] px-5 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/40 hover:text-[#b00000]"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#b00000]">Contacto</p>
          <div className="space-y-4 text-sm leading-6 text-stone-600">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-carabobo" />
              {companyProfile.headquarters}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-carabobo" />
              {companyProfile.mainPhone}
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-carabobo" />
              {companyProfile.email}
            </p>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#b00000]">Explora V3</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-stone-600 transition hover:text-[#b00000]">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {companyProfile.socials.map((social) => (
              <Link key={social.label} href={social.href} className="text-sm text-stone-600 transition hover:text-[#b00000]">
                {social.label}
              </Link>
            ))}
          </div>
          <Link
            href="/presentacion"
            className="mt-5 inline-flex text-sm font-semibold text-[#b00000] transition hover:text-[#7a0000]"
          >
            Volver a ver todos los diseños
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-[#d8d1c7] pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Ceramica Carabobo. Propuesta comercial aniversario.</p>
        <p>{companyProfile.tagline}</p>
      </div>
    </footer>
  );
}
