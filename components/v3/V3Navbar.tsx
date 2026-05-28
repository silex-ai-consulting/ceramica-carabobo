"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircleMore, X } from "lucide-react";
import { useState } from "react";
import { buildWhatsAppLink } from "@/lib/commerce";
import { withBasePath } from "@/lib/site";

const navItems = [
  { label: "Inicio", href: "/designs/v3" },
  { label: "Productos", href: "/designs/v3/productos" },
  { label: "Nosotros", href: "/designs/v3/nosotros" },
  { label: "Encuentranos", href: "/designs/v3/encuentranos" },
  { label: "Contacto", href: "/designs/v3/contacto" }
] as const;

export function V3Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d8d1c7] bg-[#f4efe7]/96 shadow-[0_14px_40px_rgba(122,0,0,0.06)] backdrop-blur-xl">
      <div className="h-1 w-full bg-[linear-gradient(90deg,#7a0000_0%,#c00000_45%,#c9a24a_100%)]" />
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/designs/v3" className="flex items-center gap-3" aria-label="Ceramica Carabobo V3">
          <span className="relative h-9 w-36 overflow-hidden">
            <Image src={withBasePath("/images/logo-carabobo.png")} alt="Ceramica Carabobo" fill className="object-contain object-left" priority />
          </span>
          <span className="hidden rounded-full border border-[#b00000]/15 bg-[#fff4ef] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b00000] sm:inline-flex">
            70 aniversario · alcance cotizado
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-stone-700 transition hover:text-[#b00000]">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsAppLink("Hola, quiero informacion comercial sobre la propuesta aniversario de Ceramica Carabobo.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#b00000]/15 bg-[#fffdf8] px-4 text-sm font-semibold text-stone-900 transition hover:border-[#b00000]/40 hover:text-[#b00000]"
          >
            Contactar asesor
          </a>
          <Link
            href="/designs/v3/productos"
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#b00000] px-4 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(176,0,0,0.24)] transition hover:bg-[#7a0000]"
          >
            Ver catalogo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d8d1c7] bg-[#fffdf8] text-stone-950 lg:hidden"
          aria-label="Abrir menu V3"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="mx-4 mb-4 rounded-[28px] border border-[#d8d1c7] bg-[#fffdf8] p-4 shadow-soft lg:hidden">
          <div className="grid gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-[#fff1ed] hover:text-[#b00000]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            <Link
              href="/designs/v3/productos"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#b00000] px-5 text-sm font-semibold text-white"
            >
              Ver catalogo
            </Link>
            <a
              href={buildWhatsAppLink("Hola, quiero informacion comercial sobre la propuesta aniversario de Ceramica Carabobo.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#d8d1c7] px-5 text-sm font-semibold text-stone-900"
            >
              <MessageCircleMore className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
