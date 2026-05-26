import type { Metadata } from "next";
import { companyProfile } from "@/data/catalog/company";
import { ContactForm } from "@/components/commerce/ContactForm";
import { PageHero } from "@/components/commerce/PageHero";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta al equipo comercial de Cerámica Carabobo para cotizaciones, distribuidores, proyectos y disponibilidad."
};

type ContactPageProps = {
  searchParams?: {
    intencion?: string;
  };
};

export default function ContactoPage({ searchParams }: ContactPageProps) {
  const defaultInterest =
    searchParams?.intencion === "distribuidor"
      ? "Quiero ser distribuidor"
      : searchParams?.intencion === "producto"
        ? "Cotización de producto"
        : "Solicitud comercial";

  return (
    <main>
      <PageHero
        eyebrow="Contacto"
        title="Una experiencia comercial más clara para cotizar, consultar y crecer la red."
        copy="La página de contacto ahora funciona como hub comercial y no como un cierre genérico del sitio."
        chips={["Cotización", "Atención comercial", "Distribuidores", "Asesoría"]}
      />
      <section className="bg-[#f5f1eb] px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Dirección</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">{companyProfile.headquarters}</p>
            </article>
            <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Atención</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">{companyProfile.schedule}</p>
            </article>
            <article className="rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-carabobo">Canales</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {companyProfile.mainPhone} · {companyProfile.valenciaPhone} · {companyProfile.guacaraPhone}
              </p>
              <p className="mt-2 text-sm leading-7 text-stone-600">{companyProfile.email}</p>
            </article>
          </div>

          <ContactForm defaultInterest={defaultInterest} />
        </div>
      </section>
    </main>
  );
}
