"use client";

import { Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export interface Stargazer {
  avatar_url: string;
  html_url: string;
  login: string;
}

export interface GitHubStarsAnimationProps {
  /** Optional JSON endpoint returning { stars: number, stargazers?: Stargazer[] }. */
  apiEndpoint?: string;
  avatarClassName?: string;
  className?: string;
  countClassName?: string;
  maxAvatars?: number;
  owner: string;
  repo: string;
  showAvatars?: boolean;
  starCount?: number;
  stargazers?: Stargazer[];
}

interface GitHubRepositoryResponse {
  stargazers_count?: number;
}

const COUNTDOWN_MS = 1000;
const AVATAR_LIMIT = 5;
const STAGGER_MS = 55;
const REPOSITORY_PART = /^[a-zA-Z0-9_.-]+$/;

function isSafeGitHubUrl(value: string, host: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === host;
  } catch {
    return false;
  }
}

function sanitizeStargazers(value: unknown): Stargazer[] {
  if (!Array.isArray(value)) return [];
  return value.filter((user): user is Stargazer =>
    typeof user?.login === "string" &&
    isSafeGitHubUrl(user?.html_url, "github.com") &&
    isSafeGitHubUrl(user?.avatar_url, "avatars.githubusercontent.com")
  );
}

export default function GitHubStarsAnimation({
  owner,
  repo,
  apiEndpoint,
  starCount: providedStarCount,
  stargazers: providedStargazers,
  className = "",
  avatarClassName = "",
  countClassName = "",
  showAvatars = true,
  maxAvatars = AVATAR_LIMIT,
}: GitHubStarsAnimationProps) {
  const [stargazers, setStargazers] = useState<Stargazer[]>([]);
  const [starCount, setStarCount] = useState(0);
  const [displayCount, setDisplayCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const reduceMotion = useReducedMotion();
  const repoSlug = `${owner}/${repo}`;
  const validRepository = REPOSITORY_PART.test(owner) && REPOSITORY_PART.test(repo);
  const repositoryUrl = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  const safeMaxAvatars = Math.min(AVATAR_LIMIT, Math.max(0, Math.floor(maxAvatars)));

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepository() {
      if (!validRepository) {
        setHasError(true);
        setIsLoading(false);
        return;
      }

      if (providedStarCount !== undefined && providedStargazers !== undefined) {
        setStarCount(Math.max(0, Math.floor(providedStarCount)));
        setStargazers(sanitizeStargazers(providedStargazers).slice(0, safeMaxAvatars));
        setHasError(false);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setHasError(false);
      try {
        if (apiEndpoint) {
          const endpoint = new URL(apiEndpoint, window.location.origin);
          endpoint.searchParams.set("owner", owner);
          endpoint.searchParams.set("repo", repo);
          const response = await fetch(endpoint, { signal: controller.signal });
          if (!response.ok) throw new Error("Repository data unavailable");
          const payload = await response.json() as { stars?: number; stargazers?: unknown };
          if (!Number.isFinite(payload.stars)) throw new Error("Invalid repository data");
          setStarCount(Math.max(0, Math.floor(payload.stars ?? 0)));
          setStargazers(sanitizeStargazers(payload.stargazers).slice(0, safeMaxAvatars));
          return;
        }

        const apiRepo = `${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
        const headers = { Accept: "application/vnd.github+json" };
        const [repositoryResponse, stargazersResponse] = await Promise.all([
          fetch(`https://api.github.com/repos/${apiRepo}`, { headers, signal: controller.signal }),
          fetch(`https://api.github.com/repos/${apiRepo}/stargazers?per_page=${safeMaxAvatars}`, { headers, signal: controller.signal }),
        ]);
        if (!repositoryResponse.ok) throw new Error("Repository data unavailable");
        const repository = await repositoryResponse.json() as GitHubRepositoryResponse;
        if (!Number.isFinite(repository.stargazers_count)) throw new Error("Star count unavailable");
        setStarCount(Math.max(0, Math.floor(repository.stargazers_count ?? 0)));

        if (stargazersResponse.ok) {
          const users = await stargazersResponse.json() as unknown;
          setStargazers(sanitizeStargazers(users).slice(0, safeMaxAvatars));
        } else {
          setStargazers([]);
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setHasError(true);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadRepository();
    return () => controller.abort();
  }, [apiEndpoint, owner, repo, validRepository, providedStarCount, providedStargazers, safeMaxAvatars]);

  useEffect(() => {
    if (isLoading) return;
    if (reduceMotion || starCount === 0) {
      setDisplayCount(starCount);
      return;
    }

    setDisplayCount(0);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / COUNTDOWN_MS, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplayCount(Math.floor(starCount * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setDisplayCount(starCount);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isLoading, reduceMotion, starCount]);

  const visibleAvatars = stargazers.slice(0, safeMaxAvatars);

  if (isLoading) {
    return (
      <div aria-busy="true" className={`github-stars github-stars--loading ${className}`.trim()}>
        <span className="github-stars__status" role="status">Loading GitHub stars for {repoSlug}…</span>
        <span aria-hidden="true" className="github-stars__skeleton" />
      </div>
    );
  }

  if (hasError) {
    return (
      <div className={`github-stars github-stars--error ${className}`.trim()}>
        <span className="github-stars__status" role="status">GitHub stars unavailable</span>
        <a className="github-stars__repo" href={repositoryUrl} rel="noopener noreferrer" target="_blank">
          View {repoSlug} <span aria-hidden="true">↗</span>
        </a>
      </div>
    );
  }

  return (
    <div aria-busy="false" className={`github-stars ${className}`.trim()}>
      {showAvatars && visibleAvatars.length > 0 ? (
        <div aria-label={`Recent stargazers of ${repoSlug}`} className="github-stars__avatars">
          {visibleAvatars.map((stargazer, index) => (
            <motion.a
              animate={{ opacity: 1, scale: 1, x: 0 }}
              aria-label={`${stargazer.login}'s GitHub profile`}
              className={`github-stars__avatar-link ${avatarClassName}`.trim()}
              href={stargazer.html_url}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.82, x: -8 }}
              key={stargazer.login}
              rel="noopener noreferrer"
              style={{ marginLeft: index > 0 ? "-8px" : "0" }}
              target="_blank"
              transition={reduceMotion ? { duration: 0 } : { delay: index * STAGGER_MS / 1000, duration: 0.28, ease: "easeOut" }}
              whileHover={reduceMotion ? undefined : { scale: 1.08, zIndex: 2 }}
            >
              {/* API avatar URLs are checked to remain on GitHub's avatar host. */}
              <img alt={`${stargazer.login}'s avatar`} className="github-stars__avatar" draggable={false} loading="lazy" src={stargazer.avatar_url} />
            </motion.a>
          ))}
        </div>
      ) : <span className="github-stars__avatar-placeholder" aria-hidden="true">GH</span>}

      <div className={`github-stars__count ${countClassName}`.trim()}>
        <Star aria-hidden="true" className="github-stars__star" />
        <span className="github-stars__number">{displayCount.toLocaleString()}</span>
        <span className="github-stars__label">{displayCount === 1 ? "star" : "stars"}</span>
      </div>

      <a aria-label={`${repoSlug} on GitHub`} className="github-stars__repo" href={repositoryUrl} rel="noopener noreferrer" target="_blank">
        <span>{repo}</span><span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
