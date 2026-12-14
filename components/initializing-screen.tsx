"use client";

import { useEffect, useState } from "react";
import GridLoader from "@/components/smoothui/grid-loader";

const INTRO_DURATION_MS = 340;
const EXIT_DURATION_MS = 220;

export function InitializingScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let exitTimer: number | undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const introTimer = window.setTimeout(() => {
      setLeaving(true);
      exitTimer = window.setTimeout(() => setVisible(false), reducedMotion ? 0 : EXIT_DURATION_MS);
    }, reducedMotion ? 100 : INTRO_DURATION_MS);

    return () => {
      window.clearTimeout(introTimer);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
    };
  }, []);

  if (!visible) return null;
  return (
    <div
      className={`initializing-screen${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading NATHAN portfolio"
      aria-busy={!leaving}
    >
      <div className="initializing-screen__inner">
        <div className="initializing-screen__brand">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>NATHAN</span>
        </div>
        <GridLoader
          className="initializing-screen__grid"
          pattern="plus-hollow"
          mode="pulse"
          color="#c8ff00"
          size={38}
          gap={3}
        />
        <p className="initializing-screen__label"><span className="initializing-screen__signal" aria-hidden="true" />Building your space</p>
        <div className="initializing-screen__track" aria-hidden="true">
          <span />
        </div>
        <div className="initializing-screen__meta">
          <span>Personal portfolio / 01</span>
          <span>Starting</span>
        </div>
      </div>
      <div className="initializing-screen__index" aria-hidden="true">BOOT SEQUENCE / 01</div>
    </div>
  );
}
