import { companyProfile } from "@/data/catalog/company";
import { ContactForm } from "@/components/commerce/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  return (
    <section className="bg-[#f5f1eb] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <SectionHeading
            eyebrow="Contacto comercial"
            title="Cotización, asesoría, disponibilidad y expansión de distribuidores desde una sola experiencia."
            copy="El formulario queda listo para la primera fase sin backend y preparado para conectarse después a CRM, correo transaccional o automatización comercial."
          />
          <div className="mt-8 space-y-5 rounded-[30px] border border-stone-900/10 bg-white p-6 shadow-soft">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-carabobo">Dirección</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">{companyProfile.headquarters}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-carabobo">Teléfonos</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                {companyProfile.mainPhone} · {companyProfile.valenciaPhone} · {companyProfile.guacaraPhone}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-carabobo">Correo</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">{companyProfile.email}</p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
