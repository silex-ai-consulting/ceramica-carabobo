"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, PhoneCall, X } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { buildWhatsAppLink } from "@/lib/commerce";
import { Button } from "@/components/ui/Button";
import { withBasePath } from "@/lib/site";

const originalNavItems = [
  { label: "Inicio", href: "/designs/original" },
  { label: "Nosotros", href: "/designs/original/nosotros" },
  { label: "Productos", href: "/designs/original/productos" },
  { label: "Encuéntranos", href: "/designs/original/encuentranos" },
  { label: "Contacto", href: "/designs/original/contacto" }
];

export function OriginalNavbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 120], ["rgba(7,7,6,0.18)", "rgba(7,7,6,0.92)"]);
  const borderColor = useTransform(scrollY, [0, 120], ["rgba(255,255,255,0.02)", "rgba(214,202,183,0.12)"]);

  return (
    <motion.header
      style={{ backgroundColor: background, borderColor }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/designs/original" className="flex items-center gap-3" aria-label="Cerámica Carabobo diseño original">
          <span className="relative h-9 w-36 overflow-hidden">
            <Image src={withBasePath("/images/logo-carabobo.png")} alt="Cerámica Carabobo" fill className="object-contain object-left" priority />
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {originalNavItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-warm/70 transition hover:text-warm">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsAppLink("Hola, quiero información sobre el diseño original de Cerámica Carabobo.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-warm/12 px-4 py-2 text-sm font-semibold text-warm transition hover:border-warm/25 hover:bg-white/5"
          >
            <PhoneCall className="h-4 w-4" />
            Hablar con asesor
          </a>
          <Button href="/designs/original/productos" className="min-h-10 px-4">
            Explorar colecciones
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-warm/12 bg-white/5 text-warm lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Abrir menú del diseño original"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 rounded-[28px] border border-warm/10 bg-[#10100d] p-4 shadow-soft backdrop-blur-xl lg:hidden"
        >
          <div className="grid gap-1">
            {originalNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm text-warm/72 transition hover:bg-white/5 hover:text-warm"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            <Button href="/designs/original/productos" className="w-full">
              Ver catálogo
            </Button>
            <Button
              href={buildWhatsAppLink("Hola, quiero conocer las colecciones del diseño original de Cerámica Carabobo.")}
              variant="dark"
              external
              className="w-full"
            >
              WhatsApp
            </Button>
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
