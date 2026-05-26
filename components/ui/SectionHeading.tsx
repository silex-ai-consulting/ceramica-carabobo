import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, copy, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-copper">{eyebrow}</p>
      <h2 className="font-heading text-3xl font-semibold leading-[1.05] text-warm text-balance md:text-5xl">
        {title}
      </h2>
      {copy ? <p className="mt-5 text-base leading-7 text-warm/68 md:text-lg">{copy}</p> : null}
    </div>
  );
}
