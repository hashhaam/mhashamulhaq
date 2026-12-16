"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { registerReveals, type RevealKind } from "@/components/motion/scrollReveal";

type RevealProps = {
  children: ReactNode;
  /** Existing caller offsets in seconds, mapped to small scroll-range stagger steps. */
  delay?: number;
  className?: string;
  /** Kept for existing callers. Every reveal now follows scroll position. */
  mode?: "load" | "inView";
  kind?: RevealKind;
};

/** Scroll-linked reveal for a single content group. Server markup is fully visible. */
export function Reveal({ children, delay = 0, className, kind = "group" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return registerReveals([{ element: ref.current, kind, stagger: Math.min(Math.round(delay * 12), 3) }]);
  }, [delay, kind]);

  return <div ref={ref} className={className}>{children}</div>;
}

/** Scroll-link every `[data-reveal]` descendant. Use around server-rendered sections. */
export function RevealScope({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    return registerReveals([...root.querySelectorAll<HTMLElement>("[data-reveal]")].map((element) => ({
      element,
      kind: element.dataset.reveal === "heading" ? "heading" : "group",
      stagger: Math.min(Number(element.dataset.stagger || 0), 3),
    })));
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
