import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-300",
        variant === "primary" &&
          "bg-warm text-obsidian shadow-glow hover:bg-white hover:shadow-[0_22px_70px_rgba(243,239,231,0.22)]",
        variant === "secondary" &&
          "border border-warm/20 bg-warm/8 text-warm backdrop-blur hover:border-warm/40 hover:bg-warm/14",
        variant === "ghost" && "text-warm/80 hover:bg-warm/10 hover:text-warm",
        className
      )}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
