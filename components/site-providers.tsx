"use client";

import dynamic from "next/dynamic";
import type Lenis from "lenis";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SmoothCursor = dynamic(
  () => import("@/components/ui/smooth-cursor").then((module) => module.SmoothCursor),
  { ssr: false },
);

const ThemeContext = createContext<{ theme: "dark" | "light"; toggleTheme: () => void; setTheme: (theme: "dark" | "light") => void }>({ theme: "dark", toggleTheme: () => undefined, setTheme: () => undefined });

type DocumentWithTransition = Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } };

export function SiteProviders({ children }: Readonly<{ children: React.ReactNode }>) {
  const [theme, setThemeState] = useState<"dark" | "light">("dark");
  const [cursorSupported, setCursorSupported] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const saved = window.localStorage.getItem("nath-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
      setThemeState(saved);
    }
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let loading = false;
    let lenis: Lenis | null = null;
    const sync = () => {
      if (preference.matches) {
        lenis?.destroy();
        lenis = null;
      } else if (!lenis && !loading) {
        loading = true;
        void import("lenis").then(({ default: LenisClass }) => {
          if (cancelled || preference.matches) return;
          lenis = new LenisClass({ duration: 0.62, smoothWheel: true, syncTouch: false, autoRaf: true, respectReducedMotion: true });
        }).catch(() => undefined).finally(() => { loading = false; });
      }
    };
    sync();
    preference.addEventListener("change", sync);
    return () => {
      cancelled = true;
      preference.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    const pointerPreference = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCursorSupported(pointerPreference.matches && !motionPreference.matches);
    sync();
    pointerPreference.addEventListener("change", sync);
    motionPreference.addEventListener("change", sync);
    return () => {
      pointerPreference.removeEventListener("change", sync);
      motionPreference.removeEventListener("change", sync);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem("nath-theme", next);
      setThemeState(next);
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTransition = (document as DocumentWithTransition).startViewTransition;
    if (!reduced && startTransition) startTransition.call(document, apply);
    else apply();
  }, [theme]);

  const setTheme = useCallback((next: "dark" | "light") => {
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("nath-theme", next);
    setThemeState(next);
  }, []);

  const cursorArtwork = pathname === "/about/" ? (
    <svg aria-hidden="true" width="38" height="38" viewBox="0 0 38 38" fill="none"><circle cx="19" cy="19" r="12" stroke="#c8ff00" strokeWidth="1.4"/><circle cx="19" cy="19" r="4" stroke="#c8ff00" strokeWidth="1.2"/><path d="M19 1v8M19 29v8M1 19h8M29 19h8" stroke="#c8ff00" strokeWidth="1.4" strokeLinecap="round"/><circle cx="19" cy="19" r="1.5" fill="#c8ff00"/></svg>
  ) : (
    <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="10.5" stroke="#c8ff00" strokeWidth="1.5"/><path d="M16 1.5v6M16 24.5v6M1.5 16h6M24.5 16h6" stroke="#c8ff00" strokeWidth="1.5" strokeLinecap="round"/><circle cx="16" cy="16" r="2.5" fill="#c8ff00" stroke="#10110e" strokeWidth="1"/></svg>
  );

  return <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>{children}{cursorSupported ? <SmoothCursor className={pathname === "/about/" ? "smooth-cursor--about" : undefined} cursor={cursorArtwork} /> : null}</ThemeContext.Provider>;
}

export function ThemeToggle() {
  const { theme, setTheme } = useContext(ThemeContext);
  return <AnimatedThemeToggler className="theme-toggle" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} theme={theme} onThemeChange={setTheme} variant="circle" duration={480} />;
}
