import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileNav, NavLinks } from "@/components/layout/MobileNav";
import { site } from "@/lib/site";

export function Navbar() {
  return (
    <header className="site-frame site-nav-shell">
      <div className="site-nav">
        <div className="nav-glass frost" aria-hidden="true" />
        <Link href="/" className="site-brand">
          <BrandMark className="h-7 w-7 sm:h-8 sm:w-8" />
          {site.name}
        </Link>
        <nav className="nav-desktop" aria-label={site.navigation.label}><NavLinks /></nav>
        <div className="nav-controls">
          <ThemeToggle />
          <Link href={site.cta.primary.href} className="nav-contact">
            {site.cta.primary.label} <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <MobileNav />
        </div>
      </div>
      <noscript>
        <nav className="nav-noscript frost" aria-label={site.navigation.label}>
          {site.nav.map((item) => <Link key={item.href} href={item.href} className="nav-route">{item.label}</Link>)}
        </nav>
      </noscript>
    </header>
  );
}
