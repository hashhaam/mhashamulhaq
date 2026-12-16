import { liteRevealQuery, reducedMotionQuery, scrollReveal } from "@/lib/motion";

export type RevealKind = "heading" | "group";

export type RevealTarget = {
  element: HTMLElement;
  kind?: RevealKind;
  /** Stagger step. Each step moves the range slightly lower in the viewport. */
  stagger?: number;
};

type Entry = {
  element: HTMLElement;
  kind: RevealKind;
  stagger: number;
  /** Document-relative top edge without the reveal transform. */
  top: number;
  height: number;
  shown: number;
  lift: number;
  done: boolean;
};

const entries = new Set<Entry>();
let frame: number | undefined;
let listening = false;
let reduced: MediaQueryList | undefined;
let layout: ResizeObserver | undefined;
let stale = true;
let lite = false;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function paint(entry: Entry) {
  const { style } = entry.element;
  if (entry.done) {
    style.removeProperty("opacity");
    style.removeProperty("transform");
    style.removeProperty("filter");
    entry.lift = 0;
    return;
  }
  const from = scrollReveal[entry.kind];
  const rest = 1 - entry.shown;
  entry.lift = from.lift * rest;
  style.opacity = String(from.opacity + (1 - from.opacity) * entry.shown);
  style.transform = `translate3d(0, ${entry.lift.toFixed(2)}px, 0)`;
  if (!lite) style.filter = rest > .01 ? `blur(${(from.blur * rest).toFixed(2)}px)` : "none";
}

function finish(entry: Entry) {
  entry.done = true;
  entry.shown = 1;
  paint(entry);
  entries.delete(entry);
}

function measure() {
  stale = false;
  for (const entry of entries) {
    const rect = entry.element.getBoundingClientRect();
    entry.top = rect.top + scrollY - entry.lift;
    entry.height = rect.height;
  }
}

function render() {
  frame = undefined;
  if (stale) measure();
  const viewport = innerHeight;
  // At the end of the page nothing can scroll higher, so everything on screen finishes revealing.
  const atEnd = scrollY + viewport >= document.documentElement.scrollHeight - 4;
  let moving = false;

  for (const entry of entries) {
    const offset = scrollReveal.stagger * entry.stagger;
    const start = (scrollReveal.start - offset) * viewport;
    const end = (scrollReveal.end - offset) * viewport;
    const top = entry.top - scrollY;
    const target = top + entry.height < 0 || (atEnd && top < viewport) ? 1 : clamp((start - top) / (start - end));

    if (target >= 1) {
      finish(entry);
      continue;
    }
    const next = entry.shown + (target - entry.shown) * scrollReveal.smoothing;
    const settled = Math.abs(target - next) < .003;
    const value = settled ? target : next;
    if (value !== entry.shown) {
      entry.shown = value;
      paint(entry);
    }
    if (!settled) moving = true;
  }

  if (moving) request();
  if (!entries.size) stop();
}

function request() {
  if (frame === undefined) frame = requestAnimationFrame(render);
}

function invalidate() {
  stale = true;
  request();
}

function completeAll() {
  entries.forEach(finish);
}

function onFocus(event: FocusEvent) {
  for (const entry of entries) {
    if (entry.element.contains(event.target as Node)) finish(entry);
  }
}

function onMotionChange() {
  if (reduced?.matches) completeAll();
}

function start() {
  if (listening) return;
  listening = true;
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", invalidate);
  addEventListener("focusin", onFocus);
  reduced?.addEventListener("change", onMotionChange);
  layout = new ResizeObserver(invalidate);
  layout.observe(document.body);
}

function stop() {
  if (!listening) return;
  listening = false;
  removeEventListener("scroll", request);
  removeEventListener("resize", invalidate);
  removeEventListener("focusin", onFocus);
  reduced?.removeEventListener("change", onMotionChange);
  layout?.disconnect();
  if (frame !== undefined) cancelAnimationFrame(frame);
  frame = undefined;
}

/**
 * Link already visible server markup to scroll position after hydration.
 * Content in or above the first viewport stays sharp, reduced motion keeps
 * everything final, and each element stays sharp after it has fully revealed.
 */
export function registerReveals(targets: RevealTarget[]) {
  reduced ??= matchMedia(reducedMotionQuery);
  if (reduced.matches || !targets.length) return () => {};
  lite = matchMedia(liteRevealQuery).matches || (navigator.hardwareConcurrency ?? 8) <= 4;

  const added: Entry[] = [];
  for (const { element, kind = "group", stagger = 0 } of targets) {
    const rect = element.getBoundingClientRect();
    if (rect.top < innerHeight * scrollReveal.start) continue;
    const entry: Entry = { element, kind, stagger, top: rect.top + scrollY, height: rect.height, shown: 0, lift: 0, done: false };
    paint(entry);
    entries.add(entry);
    added.push(entry);
  }
  if (!added.length) return () => {};
  start();
  stale = true;
  request();

  return () => {
    for (const entry of added) {
      if (!entries.has(entry)) continue;
      entry.done = true;
      paint(entry);
      entries.delete(entry);
    }
    if (!entries.size) stop();
  };
}
