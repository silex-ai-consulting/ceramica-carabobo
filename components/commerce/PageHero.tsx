import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  chips?: string[];
  inverse?: boolean;
};

export function PageHero({ eyebrow, title, copy, chips = [], inverse = true }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden px-4 pb-12 pt-32 sm:px-6 lg:px-8 lg:pb-16 lg:pt-40",
        inverse ? "bg-[#111111] text-white" : "bg-[#f5f1eb] text-stone-950"
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(148,0,3,0.26),transparent_28%),radial-gradient(circle_at_left,rgba(255,255,255,0.06),transparent_22%)]" />
      <div className="relative mx-auto max-w-7xl">
        <p className={cn("text-xs font-semibold uppercase tracking-[0.32em]", inverse ? "text-stone-300" : "text-carabobo")}>
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-5xl font-heading text-5xl font-semibold leading-[0.96] text-balance md:text-7xl">
          {title}
        </h1>
        <p className={cn("mt-6 max-w-3xl text-lg leading-8", inverse ? "text-stone-300" : "text-stone-600")}>
          {copy}
        </p>
        {chips.length ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {chips.map((chip) => (
              <span
                key={chip}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm",
                  inverse
                    ? "border-white/12 bg-white/5 text-stone-200"
                    : "border-stone-900/10 bg-white text-stone-700"
                )}
              >
                {chip}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
