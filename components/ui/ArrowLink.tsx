import Link from "next/link";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function ArrowLink({ href, children, className = "", dark = false }: ArrowLinkProps) {
  const colorClass = dark ? "text-[#03090D] border-[#03090D]" : "text-white border-white/25";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 overline border px-4 py-2 hover:opacity-70 transition-opacity duration-200 cursor-pointer ${colorClass} ${className}`}
      style={{ borderRadius: "var(--radius-btn)" }}
    >
      {children}
      <span aria-hidden className="text-base leading-none">→</span>
    </Link>
  );
}
