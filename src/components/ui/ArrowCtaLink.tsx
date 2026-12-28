import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ArrowCtaLinkProps {
  href: string;
  label: string;
  className?: string;
}

/**
 * Compact navy-blue text + circular arrow CTA link that inverts to white on hover.
 */
export function ArrowCtaLink({ href, label, className = "" }: ArrowCtaLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 font-label text-[13px] font-bold tracking-wide text-deep-brand transition-colors duration-200 hover:text-primary-brand ${className}`.trim()}
    >
      <span>{label}</span>
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-deep-brand border border-deep-brand text-white shadow-[0_6px_16px_rgba(0,42,119,0.18)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-deep-brand">
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
