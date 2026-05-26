"use client";

import Link from "next/link";
import { useState } from "react";
import { buildMailtoLink, buildWhatsAppLink } from "@/lib/commerce";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  compact?: boolean;
  defaultInterest?: string;
};

const fieldStyles =
  "w-full rounded-[20px] border border-stone-900/10 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-carabobo";

export function ContactForm({ compact = false, defaultInterest = "Solicitud comercial" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(defaultInterest);
  const initialMessage =
    defaultInterest === "Quiero ser distribuidor"
      ? "Hola, quiero conocer el proceso comercial y los requisitos para convertirme en distribuidor de Cerámica Carabobo."
      : "Hola, quiero recibir orientación comercial sobre productos, disponibilidad y distribuidores.";
  const [message, setMessage] = useState(initialMessage);
  const [ready, setReady] = useState(false);

  const summary = [
    `Nombre: ${name || "Por definir"}`,
    `Empresa: ${company || "Por definir"}`,
    `Teléfono: ${phone || "Por definir"}`,
    `Correo: ${email || "Por definir"}`,
    `Interés: ${interest}`,
    "",
    message
  ].join("\n");

  const mailtoHref = buildMailtoLink({
    subject: `Cerámica Carabobo | ${interest}`,
    body: summary
  });

  const whatsappHref = buildWhatsAppLink(summary);

  return (
    <div className="rounded-[32px] border border-stone-900/10 bg-[#f7f3ee] p-6 shadow-soft sm:p-8">
      <div className={cn("grid gap-4", compact ? "md:grid-cols-1" : "md:grid-cols-2")}>
        <input className={fieldStyles} value={name} onChange={(event) => setName(event.target.value)} placeholder="Nombre" />
        <input className={fieldStyles} value={company} onChange={(event) => setCompany(event.target.value)} placeholder="Empresa o proyecto" />
        <input className={fieldStyles} value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Teléfono" />
        <input className={fieldStyles} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Correo" />
      </div>
      <div className="mt-4 grid gap-4">
        <select className={fieldStyles} value={interest} onChange={(event) => setInterest(event.target.value)}>
          <option>Solicitud comercial</option>
          <option>Cotización de producto</option>
          <option>Quiero ser distribuidor</option>
          <option>Asesoría para proyecto</option>
        </select>
        <textarea
          className={cn(fieldStyles, "min-h-36 resize-y")}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Cuéntanos qué necesitas"
        />
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setReady(true)}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-carabobo px-5 text-sm font-semibold text-white transition hover:bg-[#b40004]"
        >
          Preparar consulta
        </button>
        <Link
          href="/designs/v1/encuentranos"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-stone-900/10 px-5 text-sm font-semibold text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
        >
          Encontrar distribuidor
        </Link>
      </div>
      {ready ? (
        <div className="mt-6 rounded-[28px] border border-carabobo/10 bg-white p-5">
          <p className="text-sm font-semibold text-stone-900">Consulta lista para enviar</p>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Esta primera versión funciona sin backend: genera tu mensaje y lo envía por correo o WhatsApp con los datos ya estructurados.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Enviar por correo
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-stone-900/10 px-5 text-sm font-semibold text-stone-900 transition hover:border-carabobo/30 hover:text-carabobo"
            >
              Enviar por WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
