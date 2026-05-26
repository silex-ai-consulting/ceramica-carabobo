"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { navItems } from "@/data/siteData";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 80], ["rgba(7,7,6,0)", "rgba(7,7,6,0.78)"]);

  return (
    <motion.header
      style={{ backgroundColor: blur }}
      className="fixed inset-x-0 top-0 z-50 border-b border-warm/10 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Cerámica Carabobo">
          <span className="relative h-9 w-36 overflow-hidden">
            <Image src="/images/logo-carabobo.png" alt="Cerámica Carabobo" fill className="object-contain object-left" priority />
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-warm/68 transition hover:text-warm">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button href="/productos" className="min-h-10 px-4">Explorar productos</Button>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-warm/15 bg-warm/8 text-warm lg:hidden"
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
          className="mx-4 mb-4 rounded-2xl border border-warm/12 bg-obsidian/96 p-4 shadow-soft backdrop-blur-xl lg:hidden"
        >
          <div className="grid gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm text-warm/78 transition hover:bg-warm/8 hover:text-warm"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Button href="/productos" className="mt-4 w-full" >Explorar productos</Button>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
