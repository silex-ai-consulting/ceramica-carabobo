"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircleMore, X } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { companyProfile, navItems } from "@/data/catalog/company";
import { buildWhatsAppLink } from "@/lib/commerce";
import { withBasePath } from "@/lib/site";

export function V2Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 120], ["rgba(8,8,8,0.08)", "rgba(8,8,8,0.9)"]);

  return (
    <motion.header
      style={{ backgroundColor: background }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Cerámica Carabobo">
          <span className="relative h-9 w-36 overflow-hidden">
            <Image src={withBasePath("/images/logo-carabobo.png")} alt="Cerámica Carabobo" fill className="object-contain object-left" priority />
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-stone-200 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsAppLink("Hola, quiero hablar con un asesor comercial de Cerámica Carabobo.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
          >
            Hablar con asesor
          </a>
          <Link
            href={companyProfile.catalogHref}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
          >
            Ver catálogo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white lg:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="mx-4 mb-4 rounded-[28px] border border-white/10 bg-[#121212] p-4 shadow-soft lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm text-stone-200 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            <a
              href={buildWhatsAppLink("Hola, quiero hablar con un asesor comercial de Cerámica Carabobo.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <MessageCircleMore className="h-4 w-4" />
              Hablar con asesor
            </a>
            <Link
              href="/productos"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
            >
              Ver catálogo
            </Link>
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
