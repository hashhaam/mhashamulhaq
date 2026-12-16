"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BriefcaseBusiness, Factory, House, Menu, MessageCircleMore, UserRound, X, type LucideIcon } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { reducedMotionQuery } from "@/lib/motion";
import { site } from "@/lib/site";

const routeIcons: Record<string, LucideIcon> = {
  "/": House,
  "/projects": BriefcaseBusiness,
  "/industries": Factory,
  "/about": UserRound,
  "/contact": MessageCircleMore,
};

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return site.nav.map((item) => (
    <Link key={item.href} href={item.href} className="nav-route" onClick={onNavigate}
      aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
      {item.label}
    </Link>
  ));
}

/**
 * Mobile navigation as a native modal dialog: the page behind becomes inert,
 * focus stays inside, Escape closes it and focus returns to the menu button.
 */
export function MobileNav() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const routes = [{ label: site.navigation.home, href: "/" }, ...site.nav.filter((item) => item.href !== "/contact")];

  const finishClose = useCallback(() => {
    const element = dialog.current;
    if (!element?.open) return;
    element.close();
    element.removeAttribute("data-closing");
    document.documentElement.classList.remove("menu-open");
    trigger.current?.focus();
  }, []);

  const close = useCallback(() => {
    const element = dialog.current;
    if (!element?.open || element.hasAttribute("data-closing")) return;
    setOpen(false);
    if (matchMedia(reducedMotionQuery).matches) return finishClose();
    element.setAttribute("data-closing", "");
    window.setTimeout(finishClose, 260);
  }, [finishClose]);

  function show() {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
    document.documentElement.classList.add("menu-open");
    setOpen(true);
  }

  // Close after navigation completes.
  useEffect(() => {
    close();
  }, [pathname, close]);

  // Leaving the mobile layout closes the menu.
  useEffect(() => {
    const desktop = matchMedia("(min-width: 831px)");
    const onChange = () => desktop.matches && finishClose();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [finishClose]);

  return (
    <>
      <button type="button" className="nav-icon nav-menu-button" ref={trigger} onClick={show}
        aria-label={site.navigation.menuLabel} aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-menu">
        <Menu size={21} aria-hidden="true" />
      </button>
      <dialog id="mobile-menu" className="mobile-menu" ref={dialog} aria-label={site.navigation.menuTitle}
        onCancel={(event) => { event.preventDefault(); close(); }}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className="mobile-menu-sheet">
          <div className="mobile-menu-glass" aria-hidden="true" />
          <div className="mobile-menu-head">
            <Link href="/" className="site-brand" onClick={close}>
              <BrandMark className="h-7 w-7" />{site.name}
            </Link>
            <button type="button" className="nav-icon" onClick={close} aria-label={site.navigation.closeMenuLabel}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={site.navigation.label}>
            <ul className="mobile-menu-links">
              {routes.map((item, index) => {
                const Icon = routeIcons[item.href];
                const current = isCurrent(pathname, item.href);
                return (
                  <li key={item.href} style={{ "--i": index } as CSSProperties}>
                    <Link href={item.href} onClick={close} aria-current={current ? "page" : undefined}>
                      <span className="dim-orb mobile-menu-orb" aria-hidden="true"><Icon size={20} /></span>
                      <span>{item.label}</span>
                      <ArrowUpRight className="mobile-menu-arrow" size={18} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mobile-menu-foot" style={{ "--i": routes.length } as CSSProperties}>
            <Link href={site.cta.primary.href} className="mobile-menu-contact" onClick={close}
              aria-current={isCurrent(pathname, site.cta.primary.href) ? "page" : undefined}>
              {site.cta.primary.label}<ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a href={`mailto:${site.links.email}`} className="mobile-menu-email">{site.links.email}</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
