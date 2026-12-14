"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, PointerEvent, ReactNode } from "react";

export function MagneticLink({ href, children, className = "", ...props }: Readonly<{ href: string; children: ReactNode; className?: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">>) {
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.055;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.055;
    event.currentTarget.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };
  const reset = (event: PointerEvent<HTMLAnchorElement>) => { event.currentTarget.style.transform = "translate3d(0, 0, 0)"; };
  return <Link href={href} className={`button-link ${className}`} onPointerMove={move} onPointerLeave={reset} {...props}>{children}</Link>;
}
