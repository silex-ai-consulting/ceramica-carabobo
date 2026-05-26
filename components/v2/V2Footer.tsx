import Link from "next/link";
import { companyProfile, navItems } from "@/data/catalog/company";
import { buildWhatsAppLink } from "@/lib/commerce";

export function V2Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070707] px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr_0.8fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0b7b7]">Cerámica Carabobo</p>
          <h2 className="mt-4 max-w-xl font-heading text-4xl font-semibold leading-tight text-balance">
            Showroom digital para una industria venezolana con vocación internacional.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-stone-300">
            {companyProfile.tagline} Esta versión V2 propone una experiencia más inmersiva, comercial y arquitectónica.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/presentacion"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
            >
              Abrir presentación
            </Link>
            <a
              href={buildWhatsAppLink("Hola, quiero información comercial de Cerámica Carabobo.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              WhatsApp comercial
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">Explorar</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-stone-300 transition hover:text-white">
                {item.label}
              </Link>
            ))}
            <Link href="/presentacion" className="text-stone-300 transition hover:text-white">
              Presentación
            </Link>
            <Link href="/designs/v1" className="text-stone-300 transition hover:text-white">
              Diseño V1
            </Link>
          </div>
          <div className="mt-6 space-y-2 text-sm text-stone-300">
            <a href={companyProfile.socials[0]?.href} target="_blank" rel="noreferrer" className="block transition hover:text-white">
              Instagram oficial
            </a>
            <a href="https://www.youtube.com/@ceramicacarabobove" target="_blank" rel="noreferrer" className="block transition hover:text-white">
              YouTube oficial
            </a>
            <a href="https://www.tiktok.com/@ceramicacarabobo.ve?_t=ZM-8wA11fsLO5N&_r=1" target="_blank" rel="noreferrer" className="block transition hover:text-white">
              TikTok oficial
            </a>
            <a href="https://www.youtube.com/watch?v=QjTSYHUnz0w" target="_blank" rel="noreferrer" className="block transition hover:text-white">
              Video de referencia
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">Contacto</p>
          <div className="mt-5 space-y-3 text-sm leading-7 text-stone-300">
            <p>{companyProfile.headquarters}</p>
            <p>{companyProfile.mainPhone}</p>
            <p>{companyProfile.email}</p>
            <p>{companyProfile.schedule}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs text-stone-500">
        © 2026 Cerámica Carabobo · Diseño V2 Vanguard Concept
      </div>
    </footer>
  );
}
