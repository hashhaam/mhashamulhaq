"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { reducedMotionQuery } from "@/lib/motion";

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

export function activeAt(points: number[], probe: number) {
  const next = points.findIndex((point) => point > probe);
  return next === -1 ? points.length - 1 : Math.max(0, next - 1);
}

export function setVariable(element: HTMLElement, name: string, value: string | number) {
  const text = String(value);
  if (element.style.getPropertyValue(name) !== text) element.style.setProperty(name, text);
}

/**
 * Scroll-linked vertical career rail shared by Home and About. The marker
 * follows measured milestone anchors in both directions. Without JavaScript or
 * with reduced motion, the static track and complete narrative remain.
 */
export function JourneyMotion(props: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const journey = ref.current;
    const rail = journey?.querySelector<HTMLElement>(".journey-rail");
    if (!journey || !rail) return;
    const eras = [...journey.querySelectorAll<HTMLElement>(".era")];
    const stops = eras.map((era) => era.querySelector<HTMLElement>(".era-stop")!);
    const years = [...journey.querySelectorAll<HTMLAnchorElement>(".year-links a")];
    const reduced = matchMedia(reducedMotionQuery);
    let points: number[] = [];
    let length = 0;
    let active = -1;
    let frame: number | undefined;

    function measure() {
      points = stops.map((stop) => {
        const rect = stop.getBoundingClientRect();
        return rect.top + rect.height / 2 + scrollY;
      });
      length = points[points.length - 1] - points[0];
      setVariable(rail!, "--rail-length", length + "px");
      request();
    }

    function render() {
      frame = undefined;
      if (!points.length) return;
      const probe = scrollY + Math.max(145, innerHeight * .43);
      const index = activeAt(points, probe);
      if (index !== active) {
        active = index;
        journey!.dataset.active = String(index);
        eras.forEach((era, i) => era.classList.toggle("is-active", i === index));
        years.forEach((link, i) => {
          if (i === index) link.setAttribute("aria-current", "step");
          else link.removeAttribute("aria-current");
        });
      }
      const offset = clamp(probe - points[0], length);
      setVariable(rail!, "--rail-offset", (reduced.matches ? 0 : offset) + "px");
      setVariable(rail!, "--rail-progress", reduced.matches || !length ? 0 : offset / length);
    }

    function request() {
      if (frame === undefined) frame = requestAnimationFrame(render);
    }

    const sizes = new ResizeObserver(measure);
    sizes.observe(journey);
    sizes.observe(document.body);
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", measure);
    addEventListener("pageshow", measure);
    reduced.addEventListener("change", request);
    measure();

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      sizes.disconnect();
      removeEventListener("scroll", request);
      removeEventListener("resize", measure);
      removeEventListener("pageshow", measure);
      reduced.removeEventListener("change", request);
    };
  }, []);

  return <div ref={ref} {...props} />;
}
