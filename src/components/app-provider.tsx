"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

type App = {
  /** true once the preloader starts clearing; entrances wait for it */
  ready: boolean;
  markReady: () => void;
  goTo: (id: string) => void;
  setScrollLocked: (locked: boolean) => void;
};

const AppContext = createContext<App | null>(null);

export function useApp(): App {
  const app = useContext(AppContext);
  if (!app) throw new Error("useApp needs AppProvider");
  return app;
}

const glide = (t: number) => 1 - Math.pow(1 - t, 4);

export function AppProvider({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ lerp: 0.09, autoRaf: true });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (locked) lenis.current?.stop();
    else lenis.current?.start();
  }, []);

  useEffect(() => {
    setScrollLocked(!ready);
    return () => setScrollLocked(false);
  }, [ready, setScrollLocked]);

  const goTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.4, easing: glide, force: true });
    else el.scrollIntoView();
    // keep keyboard and screen reader users in step with the scroll
    el.focus({ preventScroll: true });
  }, []);

  const markReady = useCallback(() => setReady(true), []);
  const app = useMemo(() => ({ ready, markReady, goTo, setScrollLocked }), [ready, markReady, goTo, setScrollLocked]);

  return (
    <AppContext value={app}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppContext>
  );
}
