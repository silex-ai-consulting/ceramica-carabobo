import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { companyProfile } from "@/data/catalog/company";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/commerce";
import { withBasePath } from "@/lib/site";

const footerLinks = [
  { label: "Inicio", href: "/designs/original" },
  { label: "Nosotros", href: "/designs/original/nosotros" },
  { label: "Productos", href: "/designs/original/productos" },
  { label: "Encuéntranos", href: "/designs/original/encuentranos" },
  { label: "Contacto", href: "/designs/original/contacto" }
];

export function OriginalFooter() {
  return (
    <footer className="border-t border-warm/10 bg-obsidian px-4 py-14 text-warm sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.25fr_0.75fr_0.85fr]">
        <div>
          <div className="relative mb-8 h-12 w-48">
            <Image src={withBasePath("/images/logo-carabobo.png")} alt="Cerámica Carabobo" fill className="object-contain object-left" />
          </div>
          <h2 className="max-w-xl font-heading text-3xl font-semibold leading-tight text-warm md:text-4xl">
            La primera propuesta que transformó la marca en una experiencia digital más atmosférica.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-warm/62">
            Este diseño original conserva la lectura oscura, editorial y aspiracional con la que comenzó la evolución del proyecto.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/designs/original/productos">Ver catálogo</Button>
            <Button href="/designs/original/contacto" variant="dark">
              Contacto
            </Button>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-travertine/70">Contacto</p>
          <div className="space-y-4 text-sm leading-6 text-warm/64">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-copper" />
              {companyProfile.headquarters}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-copper" />
              {companyProfile.mainPhone}
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-copper" />
              {companyProfile.email}
            </p>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-travertine/70">Menú</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {footerLinks.map((item) => (
              <Link className="text-warm/62 transition hover:text-warm" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {companyProfile.socials.map((social) => (
              <Link key={social.label} href={social.href} className="text-sm text-warm/62 transition hover:text-warm">
                {social.label}
              </Link>
            ))}
          </div>
          <a
            href={buildWhatsAppLink("Hola, quiero conversar sobre Cerámica Carabobo.")}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex text-sm font-semibold text-copper transition hover:text-warm"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-warm/42 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Cerámica Carabobo. Diseño Original preservado para presentación.</p>
        <p>{companyProfile.tagline}</p>
      </div>
    </footer>
  );
}
