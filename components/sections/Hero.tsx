"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { withBasePath } from "@/lib/site";

const chips = ["Diseño", "Textura", "Precisión", "Venezuela"];

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 140]);

  return (
    <section className="noise relative min-h-screen overflow-hidden bg-obsidian">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={withBasePath("/images/hero-cipres.jpg")}
          alt="Ambiente con revestimientos Cerámica Carabobo"
          fill
          priority
          className="scale-105 object-cover"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/55 via-obsidian/52 to-obsidian" />
      <div className="absolute inset-0 surface-line opacity-40" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-travertine">
            Cerámica Carabobo
          </p>
          <h1 className="font-heading text-[clamp(2.45rem,10vw,4.8rem)] font-semibold leading-[0.95] text-warm text-balance sm:text-7xl lg:text-8xl">
            Hecho en Venezuela.
            <span className="block text-warm/78">Diseñado para espacios extraordinarios.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-warm/72 md:text-xl">
            Revestimientos cerámicos con estándares internacionales, formatos modernos y una estética pensada para los gustos más exigentes.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/productos">Explorar colecciones</Button>
            <Button href="/#distribuidores" variant="secondary">Encontrar distribuidores</Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:max-w-2xl sm:grid-cols-4"
        >
          {chips.map((chip) => (
            <div key={chip} className="glass rounded-2xl px-4 py-4 text-sm font-medium text-warm/82">
              {chip}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
