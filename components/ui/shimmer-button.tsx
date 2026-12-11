import { cn } from "@/lib/utils";
export function ShimmerButton({ children, className, href, target }: { children: React.ReactNode; className?: string; href: string; target?: string }) {
  return (
    <a href={href} target={target} rel={target ? "noopener noreferrer" : undefined}
      className={cn("group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-orange px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_10px_40px_-10px_rgba(235,117,53,0.8)] transition-transform duration-300 hover:scale-[1.03] active:scale-95", className)}>
      <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <span className="relative flex items-center gap-2">{children}</span>
    </a>
  );
}
