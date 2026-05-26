import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { contact, navItems } from "@/data/siteData";
import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-warm/10 bg-obsidian px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <div className="relative mb-8 h-12 w-48">
            <Image src="/images/logo-carabobo.png" alt="Cerámica Carabobo" fill className="object-contain object-left" />
          </div>
          <h2 className="max-w-xl font-heading text-3xl font-semibold leading-tight text-warm md:text-4xl">
            Revestimientos venezolanos para proyectos que marcan diferencia.
          </h2>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/productos">Nuestros productos</Button>
            <Button href="/#distribuidores" variant="secondary">Distribuidores</Button>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-copper">Contacto</p>
          <div className="space-y-4 text-sm leading-6 text-warm/70">
            <p className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-copper" />{contact.address}</p>
            <p className="flex gap-3"><Phone className="mt-1 h-4 w-4 shrink-0 text-copper" />{contact.phone}</p>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-copper">Menú</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {navItems.map((item) => (
              <Link className="text-warm/66 transition hover:text-warm" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {contact.socials.map((social) => (
              <Link key={social.label} href={social.href} className="text-sm text-warm/66 transition hover:text-warm">
                {social.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-warm/10 pt-6 text-xs text-warm/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Cerámica Carabobo. Prototipo conceptual de rediseño.</p>
        <p>Hecho en Venezuela con los más altos estándares internacionales.</p>
      </div>
    </footer>
  );
}
