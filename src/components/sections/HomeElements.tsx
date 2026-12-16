import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function HomeHeading({ id, label, title, description }: {
  id: string;
  label?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id} data-reveal="heading">{title}</h2>
      {description && <p className="section-description" data-reveal="group" data-stagger="1">{description}</p>}
    </div>
  );
}

export function HomeLink({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} className={`text-link ${className}`}>
      {label}<ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
