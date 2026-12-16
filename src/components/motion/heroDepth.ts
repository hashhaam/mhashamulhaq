import { heroDepth, reducedMotionQuery } from "@/lib/motion";

/**
 * Damped pointer parallax for the hero. Only fine pointers with motion enabled
 * take part. One pair of custom properties drives every layer; each layer sets
 * its own travel in CSS through `--depth`.
 */
export function connectHeroDepth(hero: HTMLElement) {
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const reduced = matchMedia(reducedMotionQuery);
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let frame: number | undefined;
  let bounds: DOMRect | undefined;

  for (const layer of hero.querySelectorAll<HTMLElement>("[data-depth]")) {
    const travel = heroDepth.layers[layer.dataset.depth as keyof typeof heroDepth.layers];
    if (travel !== undefined) layer.style.setProperty("--depth", String(travel));
  }

  const enabled = () => fine.matches && !reduced.matches;

  function write() {
    hero.style.setProperty("--depth-x", x.toFixed(4));
    hero.style.setProperty("--depth-y", y.toFixed(4));
  }

  function tick() {
    frame = undefined;
    x += (targetX - x) * heroDepth.smoothing;
    y += (targetY - y) * heroDepth.smoothing;
    const settled = Math.abs(targetX - x) < .001 && Math.abs(targetY - y) < .001;
    if (settled) {
      x = targetX;
      y = targetY;
    }
    write();
    if (!settled) frame = requestAnimationFrame(tick);
  }

  function request() {
    if (frame === undefined) frame = requestAnimationFrame(tick);
  }

  function onMove(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !enabled()) return;
    bounds ??= hero.getBoundingClientRect();
    targetX = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - .5) * 2));
    targetY = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - .5) * 2));
    request();
  }

  function reset() {
    bounds = undefined;
    targetX = 0;
    targetY = 0;
    request();
  }

  function invalidate() {
    bounds = undefined;
  }

  function onPreferenceChange() {
    if (enabled()) return;
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    targetX = targetY = x = y = 0;
    write();
  }

  hero.addEventListener("pointerenter", reset);
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", reset);
  addEventListener("scroll", invalidate, { passive: true });
  addEventListener("resize", invalidate);
  fine.addEventListener("change", onPreferenceChange);
  reduced.addEventListener("change", onPreferenceChange);

  return () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    hero.removeEventListener("pointerenter", reset);
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", reset);
    removeEventListener("scroll", invalidate);
    removeEventListener("resize", invalidate);
    fine.removeEventListener("change", onPreferenceChange);
    reduced.removeEventListener("change", onPreferenceChange);
    hero.style.removeProperty("--depth-x");
    hero.style.removeProperty("--depth-y");
  };
}
