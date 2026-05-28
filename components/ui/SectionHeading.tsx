import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  className?: string;
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  className,
  inverse = false
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "mb-4 text-xs font-semibold uppercase tracking-[0.28em]",
          inverse ? "text-stone-300" : "text-carabobo"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-heading text-3xl font-semibold leading-[1.05] text-balance md:text-5xl",
          inverse ? "text-white" : "text-stone-950"
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p className={cn("mt-5 text-base leading-7 md:text-lg", inverse ? "text-stone-300" : "text-stone-600")}>
          {copy}
        </p>
      ) : null}
    </div>
  );
}
