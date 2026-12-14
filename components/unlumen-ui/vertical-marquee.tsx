"use client";

import type { CSSProperties } from "react";

export interface MarqueeInterest {
  id: string;
  topic: string;
  title: string;
  text: string;
}

export interface VerticalMarqueeProps {
  items: MarqueeInterest[];
  className?: string;
  speed?: number;
}

export function VerticalMarquee({ items, className = "", speed = 24 }: VerticalMarqueeProps) {
  const columns = [items.filter((_, index) => index % 2 === 0), items.filter((_, index) => index % 2 === 1)];
  return (
    <section aria-label="Research interests, vertical marquee" className={`vertical-marquee ${className}`} style={{ "--marquee-duration": `${speed}s` } as CSSProperties}>
      {columns.map((column, columnIndex) => {
        const visible = column.length ? column : items;
        return (
          <div className={`vertical-marquee__column ${columnIndex === 1 ? "is-reverse" : ""}`} key={columnIndex}>
            {[...visible, ...visible].map((item, index) => (
              <article className="vertical-marquee__card" key={`${item.id}-${index}`}>
                <span className="eyebrow">{item.topic}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        );
      })}
    </section>
  );
}
