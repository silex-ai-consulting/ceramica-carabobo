"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, PhoneCall, X } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { navItems } from "@/data/catalog/company";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/commerce";
import { withBasePath } from "@/lib/site";

export function Navbar() {
  const v1NavItems = navItems.map((item) => ({
    ...item,
    href: item.href === "/" ? "/designs/v1" : `/designs/v1${item.href}`
  }));

  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 120], ["rgba(245,241,235,0)", "rgba(245,241,235,0.94)"]);
  const borderColor = useTransform(scrollY, [0, 120], ["rgba(255,255,255,0)", "rgba(24,24,23,0.08)"]);

  return (
    <motion.header
      style={{ backgroundColor: background, borderColor }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Cerámica Carabobo">
          <span className="relative h-9 w-36 overflow-hidden">
            <Image src={withBasePath("/images/logo-carabobo.png")} alt="Cerámica Carabobo" fill className="object-contain object-left" priority />
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {v1NavItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-stone-700 transition hover:text-carabobo">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsAppLink("Hola, quiero cotizar productos de Cerámica Carabobo.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 px-4 py-2 text-sm font-semibold text-stone-800 transition hover:border-carabobo/30 hover:text-carabobo"
          >
            <PhoneCall className="h-4 w-4" />
            Cotizar
          </a>
          <Button href="/designs/v1/productos" className="min-h-10 px-4">
            Ver catálogo
          </Button>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-900/10 bg-white/85 text-stone-950 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Abrir menú"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 rounded-[28px] border border-stone-900/10 bg-[#f6f2ed] p-4 shadow-soft backdrop-blur-xl lg:hidden"
        >
          <div className="grid gap-1">
            {v1NavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm text-stone-700 transition hover:bg-white hover:text-carabobo"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            <Button href="/designs/v1/productos" className="w-full">
              Ver catálogo
            </Button>
            <Button
              href={buildWhatsAppLink("Hola, quiero cotizar productos de Cerámica Carabobo.")}
              variant="secondary"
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
