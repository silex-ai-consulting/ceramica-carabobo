"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { collections } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedCollections() {
  return (
    <section id="productos" className="bg-[#0d0c0a] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Colecciones destacadas"
            title="Texturas con presencia para proyectos modernos."
            copy="Zeus, Nogal e Hydra son una primera lectura de la nueva dirección visual: materialidad, escala y atmósfera."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {collections.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -8, rotateX: 1.8, rotateY: -1.8 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                className="group overflow-hidden rounded-[28px] border border-warm/10 bg-warm/[0.035]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/18 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-travertine">{item.tone}</p>
                    <h3 className="mt-2 font-heading text-4xl font-semibold text-warm">{item.name}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-6 text-warm/66">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-warm/10 px-3 py-1 text-xs text-warm/55">{tag}</span>
                    ))}
                  </div>
                  <Link href={`/productos#${item.slug}`} className="mt-6 inline-flex text-sm font-semibold text-warm transition hover:text-copper">
                    Ver colección
                  </Link>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
