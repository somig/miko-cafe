"use client";

import { useEffect, useRef, useState, Children, ReactNode } from "react";

interface FullPageScrollProps {
  children: ReactNode;
}

const TRANSITION = "transform 0.85s cubic-bezier(0.77, 0, 0.175, 1)";

function atEdge(el: HTMLElement, dir: 1 | -1): boolean {
  if (dir === 1) return el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
  return el.scrollTop <= 0;
}

export function FullPageScroll({ children }: FullPageScrollProps) {
  const [page, setPage] = useState(0);
  const pageRef = useRef(0);
  const isAnimating = useRef(false);
  const lastSwitchAt = useRef(0);
  const touchStartY = useRef(0);
  const innerRef = useRef<HTMLDivElement>(null);
  const pages = Children.toArray(children);
  const total = pages.length;

  const goTo = (next: number) => {
    if (isAnimating.current) return;
    const clamped = Math.max(0, Math.min(total - 1, next));
    if (clamped === pageRef.current) return;
    isAnimating.current = true;
    lastSwitchAt.current = Date.now();
    pageRef.current = clamped;
    setPage(clamped);
    window.dispatchEvent(new CustomEvent("fullpage-change", { detail: { page: clamped } }));
  };

  useEffect(() => {
    const step = (dir: 1 | -1) => {
      if (isAnimating.current) return;
      const inner = innerRef.current;
      if (!inner) return;
      const pageEl = inner.children[pageRef.current] as HTMLElement;
      if (pageEl && !atEdge(pageEl, dir)) return;
      goTo(pageRef.current + dir);
    };

    const onWheel = (e: WheelEvent) => {
      // Ignore small accidental nudges
      if (Math.abs(e.deltaY) < 30) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const inner = innerRef.current;
      if (!inner) return;
      const pageEl = inner.children[pageRef.current] as HTMLElement;

      // If page has scrollable content and isn't at the edge, let it scroll naturally
      if (pageEl && !atEdge(pageEl, dir)) return;

      // Cooldown: ignore scrolls for 1 s after the last page switch
      if (Date.now() - lastSwitchAt.current < 1000) { e.preventDefault(); return; }

      // At edge — prevent natural scroll and switch pages
      e.preventDefault();
      step(dir);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); step(1); }
      if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); step(-1); }
      if (e.key === " ") { e.preventDefault(); step(e.shiftKey ? -1 : 1); }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const delta = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(delta) > 50) step(delta > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [total]);

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div style={{ height: "100vh", overflow: "hidden", position: "relative" }}>
      <div
        ref={innerRef}
        style={{
          transform: `translateY(-${page * 100}vh)`,
          transition: prefersReduced ? "none" : TRANSITION,
          willChange: "transform",
        }}
        onTransitionEnd={() => { isAnimating.current = false; }}
      >
        {pages.map((child, i) => (
          <div
            key={i}
            className="fullpage-slide"
            style={{
              height: "100vh",
              overflowY: "auto",
              overflowX: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Nav dots */}
      <nav
        aria-label="Навигация по секциям"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-[10px]"
      >
        {pages.map((_, i) => (
          <button
            key={i}
            aria-label={`Перейти к секции ${i + 1}`}
            onClick={() => goTo(i)}
            className="w-[7px] h-[7px] rounded-full cursor-pointer transition-all duration-300"
            style={{
              background: i === page ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.3)",
              transform: i === page ? "scale(1.4)" : "scale(1)",
              boxShadow: i === page ? "0 0 0 1px rgba(255,255,255,0.2)" : "none",
            }}
          />
        ))}
      </nav>
    </div>
  );
}
