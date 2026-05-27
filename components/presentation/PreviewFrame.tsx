"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toPublicPath } from "@/lib/site";

type PreviewFrameProps = {
  href: string;
  title: string;
  isExternal?: boolean;
};

export function PreviewFrame({ href, title, isExternal = false }: PreviewFrameProps) {
  const [loaded, setLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const previewHref = isExternal ? href : toPublicPath(appendPreviewQuery(href));

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTimedOut(true);
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [previewHref]);

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-stone-900/10 bg-[#111111]">
      {!loaded ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[radial-gradient(circle_at_top,rgba(148,0,3,0.38),transparent_24%),linear-gradient(180deg,rgba(20,20,20,0.88),rgba(20,20,20,0.95))]">
          <div className="max-w-sm px-6 text-center text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f0b7b7]">Vista previa</p>
            <h3 className="mt-3 font-heading text-3xl font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-stone-300">
              {timedOut
                ? "Si la vista embebida no está disponible en este entorno, puedes abrir el diseño completo en una nueva pestaña."
                : "Cargando vista en vivo para la presentación."}
            </p>
          </div>
        </div>
      ) : null}

      <iframe
        key={previewHref}
        src={previewHref}
        title={title}
        loading="lazy"
        scrolling="no"
        onLoad={() => setLoaded(true)}
        className="h-[320px] w-full bg-white sm:h-[360px] md:h-[400px]"
      />

      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-white/10 bg-black/65 px-4 py-3 backdrop-blur">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-300">{isExternal ? "Externo" : "Integrado"}</p>
        {isExternal ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-carabobo px-4 text-xs font-semibold text-white transition hover:bg-[#b40004]"
          >
            Abrir diseño
          </a>
        ) : (
          <Link
            href={href}
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-carabobo px-4 text-xs font-semibold text-white transition hover:bg-[#b40004]"
          >
            Abrir diseño
          </Link>
        )}
      </div>
    </div>
  );
}

function appendPreviewQuery(href: string) {
  const [withoutHash, hash = ""] = href.split("#", 2);
  const joiner = withoutHash.includes("?") ? "&" : "?";
  const nextHref = `${withoutHash}${joiner}preview=true`;

  return hash ? `${nextHref}#${hash}` : nextHref;
}
