"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from "react";

type Props = {
  heading: ReactNode;
  headingId: string;
  slides: { author: string; card: ReactNode }[];
};

type Direction = -1 | 1;
type Playback = {
  index: number;
  direction: Direction | 0;
  announce: boolean;
};

const trackId = "testimonial-track";
const interval = 3000;
const transitionFallback = 860;

export function TestimonialCarousel({ heading, headingId, slides }: Props) {
  const count = slides.length;
  const canMove = count > 1;
  const viewport = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const [view, setView] = useState({ ready: false, wide: false, reduced: false, foreground: false });
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playback, setPlayback] = useState<Playback>({ index: 0, direction: 0, announce: false });

  useEffect(() => {
    const element = viewport.current;
    if (!canMove || !element) return;

    const wide = matchMedia("(min-width: 768px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setView({
      ready: true,
      wide: wide.matches,
      reduced: reduced.matches,
      foreground: document.visibilityState === "visible",
    });
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting && entry.intersectionRatio >= 0.25);
    }, { threshold: 0.25 });

    update();
    observer.observe(element);
    wide.addEventListener("change", update);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [canMove]);

  const finishMove = useCallback(() => {
    setPlayback((current) => current.direction ? {
      ...current,
      index: (current.index + current.direction + count) % count,
      direction: 0,
    } : current);
  }, [count]);

  const move = useCallback((direction: Direction, announce: boolean) => {
    setPlayback((current) => {
      if (current.direction) return current;
      if (view.reduced) {
        return { index: (current.index + direction + count) % count, direction: 0, announce };
      }
      return { ...current, direction, announce };
    });
  }, [count, view.reduced]);

  useEffect(() => {
    if (!view.ready || view.reduced || !view.foreground || !inView || hovered || focused || touching || paused) return;
    const timer = window.setInterval(() => move(1, false), interval);
    return () => window.clearInterval(timer);
  }, [view, inView, hovered, focused, touching, paused, move]);

  useEffect(() => {
    if (!playback.direction) return;
    const timer = window.setTimeout(finishMove, view.reduced ? 0 : transitionFallback);
    return () => window.clearTimeout(timer);
  }, [playback.direction, view.reduced, finishMove]);

  const enhanced = canMove && view.ready;
  const firstVisible = playback.index + 1;
  const visibleCount = view.wide ? 2 : 1;
  // A leading copy and two trailing copies preserve the same pair when wrapping in either direction.
  const trackSlides = enhanced ? [slides[count - 1], ...slides, slides[0], slides[1]] : slides;
  const position = enhanced ? firstVisible + playback.direction : 0;

  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    setFocused(true);
    if (event.target.closest(".testimonial-slide")) {
      setPlayback((current) => current.direction ? { ...current, direction: 0, announce: false } : current);
    }
  }

  const announcement = playback.announce && !playback.direction
    ? `Showing ${slides[playback.index].author}${view.wide ? ` and ${slides[(playback.index + 1) % count].author}` : ""}.`
    : "";

  return (
    <div
      className="testimonial-carousel"
      data-enhanced={enhanced}
      data-single={!canMove}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocus={handleFocus}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className="testimonial-heading">
        {heading}
        {canMove && (
          <div className="testimonial-controls" role="group" aria-label="Testimonial controls">
            <button type="button" className="nav-icon testimonial-toggle" hidden={view.reduced}
              aria-label={paused ? "Play testimonials" : "Pause testimonials"} aria-controls={trackId}
              onClick={() => setPaused(!paused)}>
              {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
            </button>
            <button type="button" className="nav-icon" aria-label="Previous testimonial" aria-controls={trackId}
              onClick={() => move(-1, true)}><ArrowLeft size={19} aria-hidden="true" /></button>
            <button type="button" className="nav-icon" aria-label="Next testimonial" aria-controls={trackId}
              onClick={() => move(1, true)}><ArrowRight size={19} aria-hidden="true" /></button>
          </div>
        )}
      </div>
      <div
        className="testimonial-viewport"
        ref={viewport}
        tabIndex={canMove ? 0 : undefined}
        role="group"
        aria-labelledby={headingId}
        aria-roledescription={canMove ? "carousel" : undefined}
        onKeyDown={(event) => {
          if (!enhanced || event.target !== event.currentTarget) return;
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1, true);
        }}
        onPointerDown={(event) => {
          suppressClick.current = false;
          if (!enhanced || event.pointerType !== "touch" || !event.isPrimary) return;
          swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          setTouching(true);
        }}
        onPointerUp={(event) => {
          const start = swipeStart.current;
          if (start?.id !== event.pointerId) return;
          swipeStart.current = null;
          setTouching(false);
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          if (Math.abs(dx) < 38 || Math.abs(dx) <= Math.abs(dy)) return;
          suppressClick.current = true;
          move(dx > 0 ? -1 : 1, true);
        }}
        onPointerCancel={(event) => {
          if (swipeStart.current?.id !== event.pointerId) return;
          swipeStart.current = null;
          setTouching(false);
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current || event.detail === 0) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        <div
          className="testimonial-track"
          id={trackId}
          data-moving={Boolean(playback.direction)}
          style={{ "--testimonial-position": position } as CSSProperties}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === "transform") finishMove();
          }}
        >
          {trackSlides.map(({ author, card }, index) => (
            <div
              key={`${index - (enhanced ? 1 : 0)}-${author}`}
              className="testimonial-slide"
              inert={enhanced && (index < firstVisible || index >= firstVisible + visibleCount)}
            >
              {card}
            </div>
          ))}
        </div>
      </div>
      {canMove && <p className="sr-only" role="status">{announcement}</p>}
    </div>
  );
}
