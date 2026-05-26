"use client";

import { useMemo, useState } from "react";
import { companyProfile } from "@/data/catalog/company";
import { buildMailtoLink, buildWhatsAppLink } from "@/lib/commerce";

const motives = [
  "Cotización",
  "Distribución",
  "Disponibilidad de producto",
  "Visita a showroom",
  "Soporte técnico"
] as const;

export function V2ContactPage({
  defaultMotive = "Cotización"
}: {
  defaultMotive?: (typeof motives)[number];
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const defaultMessage =
    defaultMotive === "Distribución"
      ? "Hola, quiero conocer el proceso comercial para convertirme en distribuidor de Cerámica Carabobo."
      : defaultMotive === "Visita a showroom"
        ? "Hola, quiero reservar una visita y recibir orientación comercial."
        : "Hola, quiero recibir atención comercial de Cerámica Carabobo.";
  const [motive, setMotive] = useState<(typeof motives)[number]>(defaultMotive);
  const [message, setMessage] = useState(defaultMessage);
  const [prepared, setPrepared] = useState(false);

  const summary = useMemo(
    () =>
      [
        `Nombre: ${name || "Por definir"}`,
        `Empresa o proyecto: ${company || "Por definir"}`,
        `Teléfono: ${phone || "Por definir"}`,
        `Correo: ${email || "Por definir"}`,
        `Motivo: ${motive}`,
        "",
        message
      ].join("\n"),
    [company, email, message, motive, name, phone]
  );

  const mailtoHref = buildMailtoLink({
    subject: `Cerámica Carabobo | ${motive}`,
    body: summary
  });
  const whatsappHref = buildWhatsAppLink(summary);

  return (
    <main className="bg-[#0a0a0a] text-white">
      <section className="px-4 pb-14 pt-32 sm:px-6 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#f0b7b7]">Contacto V2</p>
          <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.94] text-balance md:text-7xl">
            Una página comercial elegante, preparada para convertir.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            Cotización, distribución, disponibilidad, soporte y visitas desde un mismo sistema local listo para conectarse después con CRM o agenda real.
          </p>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="space-y-5">
            {[
              { title: "Correo", copy: companyProfile.email },
              { title: "Teléfonos", copy: `${companyProfile.mainPhone} · ${companyProfile.valenciaPhone} · ${companyProfile.guacaraPhone}` },
              { title: "Horario", copy: companyProfile.schedule },
              { title: "Dirección", copy: companyProfile.headquarters }
            ].map((item) => (
              <article key={item.title} className="rounded-[30px] border border-white/10 bg-white/5 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">{item.title}</p>
                <p className="mt-3 text-sm leading-7 text-stone-300">{item.copy}</p>
              </article>
            ))}
            <article className="rounded-[30px] border border-white/10 bg-white/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f0b7b7]">Acciones rápidas</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]">
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMotive("Visita a showroom");
                    setPrepared(true);
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Reservar visita
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMotive("Distribución");
                    setPrepared(true);
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Quiero ser distribuidor
                </button>
              </div>
            </article>
          </div>

          <div className="rounded-[34px] border border-white/10 bg-white/5 p-6 sm:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nombre" className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-500" />
              <input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="Empresa o proyecto" className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-500" />
              <input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Teléfono" className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-500" />
              <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Correo" className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-500" />
            </div>
            <div className="mt-4 grid gap-4">
              <select value={motive} onChange={(event) => setMotive(event.target.value as (typeof motives)[number])} className="rounded-[20px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none">
                {motives.map((item) => (
                  <option key={item} className="text-stone-950">
                    {item}
                  </option>
                ))}
              </select>
              <textarea value={message} onChange={(event) => setMessage(event.target.value)} className="min-h-40 rounded-[24px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-stone-500" />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPrepared(true)}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
              >
                Preparar solicitud
              </button>
              <a href={mailtoHref} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10">
                Preparar correo
              </a>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/10">
                Preparar WhatsApp
              </a>
            </div>
            {prepared ? (
              <div className="mt-6 rounded-[26px] border border-carabobo/20 bg-carabobo/10 p-5">
                <p className="text-sm font-semibold text-white">Gracias, un asesor comercial te contactará</p>
                <p className="mt-2 text-sm leading-7 text-stone-200">
                  Este estado es local y de demostración. Aquí se integraría CRM, agenda de visitas o automatización comercial real.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
