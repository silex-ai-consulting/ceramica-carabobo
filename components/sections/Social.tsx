import { Camera, Music2, Play } from "lucide-react";
import { contact } from "@/data/siteData";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const channels = [
  { name: "Instagram", icon: Camera, copy: "Inspiración visual, ambientes y lanzamientos." },
  { name: "YouTube", icon: Play, copy: "Aprende a instalar nuestros formatos más grandes." },
  { name: "TikTok", icon: Music2, copy: "Ideas rápidas para renovar espacios reales." }
];

export function Social() {
  return (
    <section className="bg-[#0d0c0a] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Contenido"
            title="Aprende a instalar nuestros formatos más grandes."
            copy="Conecta con nuestras redes para ver inspiración, guías y novedades de Cerámica Carabobo."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {channels.map((channel, index) => {
            const Icon = channel.icon;
            const href = contact.socials.find((item) => item.label === channel.name)?.href ?? "#";
            return (
              <Reveal key={channel.name} delay={index * 0.06}>
                <a href={href} className="block rounded-[24px] border border-warm/10 bg-warm/[0.04] p-7 transition hover:-translate-y-1 hover:border-copper/35">
                  <Icon className="mb-12 h-7 w-7 text-copper" />
                  <h3 className="font-heading text-2xl font-semibold text-warm">{channel.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-warm/58">{channel.copy}</p>
                </a>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-10">
          <Button href={contact.socials[0].href} variant="secondary">Conecta con nuestras redes</Button>
        </Reveal>
      </div>
    </section>
  );
}
