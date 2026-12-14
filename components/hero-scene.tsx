"use client";

import { Meteors } from "@/components/ui/meteors";

export function HeroScene() {
  return (
    <div className="hero-stage hero-stage--reserved" aria-hidden="true">
      <Meteors number={10} minDelay={0.6} maxDelay={2.8} minDuration={3} maxDuration={7} className="bg-lime" />
    </div>
  );
}
