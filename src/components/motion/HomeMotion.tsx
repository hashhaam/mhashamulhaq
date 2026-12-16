"use client";

import { animate, cubicBezier } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { connectHeroDepth } from "@/components/motion/heroDepth";
import { activeAt, setVariable } from "@/components/motion/JourneyMotion";
import { registerReveals } from "@/components/motion/scrollReveal";
import { cinematic, reducedMotionQuery } from "@/lib/motion";

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

function connectWorkflow(process: HTMLElement) {
  const list = process.querySelector<HTMLOListElement>(".process-list")!;
  const steps = [...list.children];
  const mobile = matchMedia("(max-width: 680px)");
  let workflowTop = 0;
  let range = 1;
  let points: number[] = [];
  let active = -1;

  return {
    measure() {
      const bounds = process.getBoundingClientRect();
      workflowTop = bounds.top + scrollY;
      range = Math.min(bounds.height * .5, innerHeight * .44);
      if (mobile.matches) {
        const boxes = steps.map((step) => step.getBoundingClientRect());
        points = boxes.map((box) => box.top + scrollY + 23);
        const last = boxes[boxes.length - 1];
        setVariable(list, "--last-step-gap", Math.max(0, last.height - 23) + "px");
      }
    },
    update() {
      const index = mobile.matches
        ? activeAt(points, scrollY + innerHeight * .6)
        : Math.round(clamp((160 + scrollY - workflowTop) / range, 1) * (steps.length - 1));
      if (index === active) return;
      active = index;
      steps.forEach((step, i) => step.classList.toggle("is-active", i === index));
      setVariable(list, "--run", index / (steps.length - 1));
    },
  };
}

export function HomeMotion({ children }: { children: ReactNode }) {
  const home = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = home.current;
    const hero = root?.querySelector<HTMLElement>("[data-hero-depth]");
    const process = root?.querySelector<HTMLElement>(".process");
    const stats = root?.querySelector<HTMLElement>(".hero-stats");
    if (!root || !hero || !process || !stats) return;

    const reduced = matchMedia(reducedMotionQuery);
    const workflow = connectWorkflow(process);
    const depthCleanup = connectHeroDepth(hero);
    const counters = [...stats.querySelectorAll<HTMLElement>("[data-count]")];
    const revealCleanup = registerReveals([...root.querySelectorAll<HTMLElement>("[data-reveal]")].map((element) => ({
      element,
      kind: element.dataset.reveal === "heading" ? "heading" : "group",
      stagger: Math.min(Number(element.dataset.stagger || 0), 3),
    })));
    let animation: ReturnType<typeof animate> | undefined;
    let frame: number | undefined;

    function render() {
      frame = undefined;
      workflow.update();
    }
    function requestRender() {
      if (frame === undefined) frame = requestAnimationFrame(render);
    }
    function measure() {
      workflow.measure();
      requestRender();
    }
    function showFinalCounts() {
      counters.forEach((counter) => { counter.textContent = counter.dataset.count ?? ""; });
    }

    const entrance = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entrance.disconnect();
      if (reduced.matches) return;

      const targets = counters.map((counter) => Number.parseInt(counter.dataset.count ?? "", 10));
      animation = animate(0, 1, {
        duration: cinematic.count / 1000,
        ease: cubicBezier(...cinematic.easing),
        onUpdate(progress) {
          counters.forEach((counter, index) => {
            if (!Number.isFinite(targets[index])) return;
            const text = Math.floor(targets[index] * progress) + "+";
            if (counter.textContent !== text) counter.textContent = text;
          });
        },
        onComplete: showFinalCounts,
      });
    }, { threshold: .25 });
    entrance.observe(stats);

    function onMotionChange() {
      entrance.disconnect();
      animation?.stop();
      showFinalCounts();
      requestRender();
    }

    const sizes = new ResizeObserver(measure);
    sizes.observe(root);
    sizes.observe(process);
    addEventListener("scroll", requestRender, { passive: true });
    addEventListener("resize", measure);
    addEventListener("pageshow", measure);
    reduced.addEventListener("change", onMotionChange);
    measure();

    return () => {
      revealCleanup();
      depthCleanup();
      animation?.stop();
      showFinalCounts();
      if (frame !== undefined) cancelAnimationFrame(frame);
      entrance.disconnect();
      sizes.disconnect();
      removeEventListener("scroll", requestRender);
      removeEventListener("resize", measure);
      removeEventListener("pageshow", measure);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <div className="aqua aqua-home" ref={home}>{children}</div>;
}
