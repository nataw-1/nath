"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import { Reveal } from "@/components/reveal";

const GitHubStarsAnimation = dynamic(() => import("@/components/smoothui/github-stars-animation"), { ssr: false });

type ProjectCardProps = {
  id?: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  visual?: "lab" | "research";
  imageSrc?: string;
  imageFit?: "cover" | "contain";
  cta: string;
  /** Public GitHub URL or owner/repo slug. Leave unset until the repository is confirmed. */
  githubRepo?: string;
};

const REPOSITORY_PART = /^[a-zA-Z0-9_.-]+$/;

function parseGitHubRepository(value?: string) {
  if (!value) return null;
  let path = value.trim();

  if (path.startsWith("https://") || path.startsWith("http://")) {
    try {
      const url = new URL(path);
      if (url.protocol !== "https:" || url.hostname !== "github.com") return null;
      path = url.pathname;
    } catch {
      return null;
    }
  }

  const parts = path.replace(/^\/+|\/+$/g, "").replace(/\.git$/i, "").split("/");
  if (parts.length !== 2 || !REPOSITORY_PART.test(parts[0]) || !REPOSITORY_PART.test(parts[1])) return null;
  return { owner: parts[0], repo: parts[1] };
}

export function ProjectCard({
  id,
  number,
  eyebrow,
  title,
  description,
  tags,
  href,
  visual = "lab",
  imageSrc,
  imageFit = "cover",
  cta,
  githubRepo,
}: ProjectCardProps) {
  const repository = parseGitHubRepository(githubRepo);
  const trackSpotlight = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <Reveal className="project-card-reveal">
      <article id={id} data-project={id ?? "project"} className={`project-card${imageSrc ? " project-card--supplied-image" : ""}`} onPointerMove={trackSpotlight}>
        <div className={`project-card__visual project-card__visual--${visual}${imageSrc ? " project-card__visual--image" : ""}`} aria-hidden="true">
          {imageSrc ? <Image
            className="project-card__image"
            src={imageSrc}
            alt=""
            fill
            style={{ objectFit: imageFit }}
            sizes="(max-width: 680px) 100vw, 44vw"
            loading="lazy"
          /> : null}
          {!imageSrc ? <span className="project-card__visual-label">{eyebrow}</span> : null}
          {!imageSrc ? (
            <div className={`project-art project-art--${id ?? visual}`}>
              <span className="project-art__orbit" />
              <span className="project-art__core" />
              <span className="project-art__signal project-art__signal--one" />
              <span className="project-art__signal project-art__signal--two" />
            </div>
          ) : null}
          {!imageSrc ? <span className="project-card__index">{number}</span> : null}
        </div>
        <div className="project-card__body">
          <div className="project-card__meta">
            <span className="project-card__number">ENTRY / {number}</span>
            <div className="project-card__tags">
              {tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
            </div>
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
          {repository ? (
            <GitHubStarsAnimation
              className="project-card__github-stars"
              owner={repository.owner}
              repo={repository.repo}
            />
          ) : null}
          <Link className="project-card__more" href={href}>
            {cta}<ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
