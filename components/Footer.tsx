import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { companyProfile, navItems } from "@/data/catalog/company";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/commerce";
import { withBasePath } from "@/lib/site";

export function Footer() {
  const v1NavItems = navItems.map((item) => ({
    ...item,
    href: item.href === "/" ? "/designs/v1" : `/designs/v1${item.href}`
  }));

  return (
    <footer className="border-t border-stone-900/10 bg-[#111111] px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <div className="relative mb-8 h-12 w-48">
            <Image src={withBasePath("/images/logo-carabobo.png")} alt="Cerámica Carabobo" fill className="object-contain object-left" />
          </div>
          <h2 className="max-w-xl font-heading text-3xl font-semibold leading-tight text-white md:text-4xl">
            Plataforma comercial para una marca que sigue construyendo industria desde Venezuela.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-stone-300">
            Catálogo, asesoría comercial, distribuidores autorizados y una experiencia digital pensada para vender mejor.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/designs/v1/productos">Ver catálogo</Button>
            <Button href="/designs/v1/encuentranos" variant="dark">
              Distribuidores
            </Button>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-stone-400">Contacto</p>
          <div className="space-y-4 text-sm leading-6 text-stone-300">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#cf3c3d]" />
              {companyProfile.headquarters}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-[#cf3c3d]" />
              {companyProfile.mainPhone}
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-[#cf3c3d]" />
              {companyProfile.email}
            </p>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-stone-400">Menú</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {v1NavItems.map((item) => (
              <Link className="text-stone-300 transition hover:text-white" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {companyProfile.socials.map((social) => (
              <Link key={social.label} href={social.href} className="text-sm text-stone-300 transition hover:text-white">
                {social.label}
              </Link>
            ))}
          </div>
          <a
            href={buildWhatsAppLink("Hola, quiero hablar con el equipo comercial de Cerámica Carabobo.")}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex text-sm font-semibold text-[#ef8a8a] transition hover:text-white"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Cerámica Carabobo. Propuesta digital comercial.</p>
        <p>{companyProfile.tagline}</p>
      </div>
    </footer>
  );
}
