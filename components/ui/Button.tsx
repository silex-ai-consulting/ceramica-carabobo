import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external = false
}: ButtonProps) {
  const classes = cn(
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-300",
    variant === "primary" &&
      "bg-carabobo text-white shadow-[0_18px_50px_rgba(148,0,3,0.25)] hover:bg-[#b40004]",
    variant === "secondary" &&
      "border border-stone-900/12 bg-white text-stone-900 hover:border-carabobo/30 hover:text-carabobo",
    variant === "ghost" &&
      "border border-transparent bg-transparent text-stone-800 hover:bg-stone-900/5 hover:text-carabobo",
    variant === "dark" &&
      "border border-white/12 bg-stone-950 text-white hover:border-white/30 hover:bg-white/10",
    className
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {children}
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
