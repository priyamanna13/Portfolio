import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMediaQuery } from "../lib/useMediaQuery";
import LatticeLoader from "./LatticeLoader";
import "./LoadingScreen.css";

type Phase = "working" | "completing" | "exiting";

interface LoadingScreenProps {
  onComplete: () => void;
}

/**
 * Minimal dark-themed intro screen powered by React Bits LatticeLoader.
 * Runs only on initial portfolio load, holds briefly until fonts and initial
 * paint settle, then reveals the homepage without layout shifts.
 */
export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phase, setPhase] = useState<Phase>("working");
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const isSm = useMediaQuery("(min-width: 640px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    let raf1 = 0;
    let raf2 = 0;

    const startedAt = performance.now();
    const minHoldMs = prefersReducedMotion ? 350 : 850;
    const maxWaitMs = 2200;
    const completeBeatMs = prefersReducedMotion ? 100 : 240;
    const exitDurationMs = prefersReducedMotion ? 260 : 560;

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    let loadHandler: (() => void) | null = null;
    const waitForLoad =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            loadHandler = () => resolve();
            window.addEventListener("load", loadHandler, { once: true });
          });

    const waitForFonts =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const waitForTwoFrames = () =>
      new Promise<void>((resolve) => {
        raf1 = window.requestAnimationFrame(() => {
          raf2 = window.requestAnimationFrame(() => resolve());
        });
      });

    const waitForTimeout = new Promise<void>((resolve) => {
      schedule(resolve, maxWaitMs);
    });

    const readiness = Promise.all([waitForLoad, waitForFonts]).then(waitForTwoFrames);

    Promise.race([readiness, waitForTimeout]).then(() => {
      if (cancelled) return;

      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minHoldMs - elapsed);

      schedule(() => {
        setPhase("completing");

        schedule(() => {
          setPhase("exiting");

          schedule(() => {
            onCompleteRef.current();
          }, exitDurationMs);
        }, completeBeatMs);
      }, remaining);
    });

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (loadHandler) window.removeEventListener("load", loadHandler);
    };
  }, [prefersReducedMotion]);

  // Lock root scroll while the loading overlay is mounted so no vertical
  // scrollbar strip peeks over the dark edge-to-edge intro, while preserving
  // the exact viewport width via paddingRight to avoid any reveal shift.
  // Also ensure the homepage starts at the top (Hero) rather than a restored
  // footer/bottom scroll position when there is no explicit section hash.
  useLayoutEffect(() => {
    const html = document.documentElement;
    const hash = window.location.hash;
    const shouldResetToTop = !hash || hash === "#top";
    const resetTop = () => {
      if (!shouldResetToTop) return;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      html.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetTop();

    const prevOverflow = html.style.overflow;
    const prevPaddingRight = html.style.paddingRight;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      html.style.paddingRight = `${scrollbarWidth}px`;
    }

    const el = overlayRef.current;
    const blockScroll = (e: Event) => {
      e.preventDefault();
    };
    el?.addEventListener("wheel", blockScroll, { passive: false });
    el?.addEventListener("touchmove", blockScroll, { passive: false });

    return () => {
      html.style.overflow = prevOverflow;
      html.style.paddingRight = prevPaddingRight;
      resetTop();
      el?.removeEventListener("wheel", blockScroll);
      el?.removeEventListener("touchmove", blockScroll);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-busy={phase === "working"}
      className={`loading-screen fixed inset-0 z-[9999] flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-ink px-6 text-paper select-none ${
        phase === "exiting" ? "loading-screen--exiting" : ""
      }`}
    >
      {/* Subtle dark architectural grid */}
      <div
        aria-hidden="true"
        className="loading-screen__grid pointer-events-none absolute inset-0"
      />

      {/* Centered identity & lattice composition */}
      <div className="loading-screen__content relative z-10 flex max-w-full flex-col items-center text-center">
        <LatticeLoader
          status={phase === "working" ? "working" : "done"}
          pattern="orbit"
          grid={4}
          shape="square"
          cellSize={isSm ? 15 : 12}
          gap={isSm ? 5 : 4}
          step={75}
          idleOpacity={0.14}
          color="#FAFAF8"
          doneColor="#FAFAF8"
          glow
          glowColor="rgba(250, 250, 248, 0.28)"
          showTimer={false}
          label="Initializing portfolio"
          doneLabel="Portfolio ready"
          className="loading-screen__lattice"
        />

        <p className="mt-9 font-sans text-[13px] font-semibold uppercase tracking-[0.28em] text-paper sm:mt-11 sm:text-[15px] sm:tracking-[0.3em]">
          Priya Manna
        </p>

        <div aria-hidden="true" className="my-3.5 h-px w-8 bg-paper/15 sm:my-4" />

        <p
          aria-hidden="true"
          className="font-sans text-[10px] font-normal uppercase tracking-[0.24em] text-paper/50 sm:text-[10.5px] sm:tracking-[0.26em]"
        >
          INITIALIZING PORTFOLIO...
        </p>
      </div>
    </div>
  );
}
