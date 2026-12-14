"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import RollingText from "@/components/smoothui/rolling-text";
import ExpandableNavbar, {
  type ExpandableNavbarItem,
} from "@/components/smoothui/expandable-navbar";
import { ThemeToggle } from "@/components/site-providers";

type NavigationLink = { href: string; label: string };

function NavigationPanel({
  links,
  pathname,
  onNavigate,
}: {
  links: NavigationLink[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div className="expandable-nav-links">
      {links.map((link, index) => {
        const active = isActivePath(pathname, link.href);
        return (
          <Link
            aria-current={active ? "page" : undefined}
            className={`expandable-nav-link${active ? " is-current" : ""}`}
            href={link.href}
            key={link.href}
            onClick={onNavigate}
          >
            <span className="expandable-nav-link__index" aria-hidden="true">
              0{index + 1}
            </span>
            <span className="expandable-nav-link__label">{link.label}</span>
            <ArrowUpRight aria-hidden="true" className="expandable-nav-link__arrow" size={16} />
          </Link>
        );
      })}
    </div>
  );
}

function isActivePath(pathname: string, href: string) {
  const normalize = (path: string) => (path === "/" ? path : path.replace(/\/$/, ""));
  const currentPath = normalize(pathname);
  const targetPath = normalize(href);
  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openId, setOpenId] = useState<string | null>(null);
  const [contactHovered, setContactHovered] = useState(false);
  const [contactFocused, setContactFocused] = useState(false);
  const closeNavigation = useCallback(() => setOpenId(null), []);
  const handleDesktopOpenChange = useCallback((id: string | null) => setOpenId(id), []);
  const handleMobileOpenChange = useCallback(
    (id: string | null) => setOpenId(id === null ? null : "menu"),
    []
  );

  const workLinks = useMemo(
    () => [
      { href: "/work/", label: "Selected work" },
      { href: "/ahadu-labs/", label: "Ahadu Labs" },
      { href: "/services/", label: "Services" },
    ],
    []
  );
  const exploreLinks = useMemo(
    () => [
      { href: "/thinking/", label: "Knowledge Frontier" },
      { href: "/about/", label: "About" },
    ],
    []
  );
  const allLinks = useMemo(
    () => [
      ...workLinks,
      ...exploreLinks,
      { href: "/contact/", label: "Contact" },
    ],
    [exploreLinks, workLinks]
  );

  const desktopItems = useMemo<ExpandableNavbarItem[]>(
    () => [
      {
        id: "work",
        label: "Work",
        active: isActivePath(pathname, "/work/") || isActivePath(pathname, "/ahadu-labs/") || isActivePath(pathname, "/services/"),
        panel: <NavigationPanel links={workLinks} pathname={pathname} onNavigate={closeNavigation} />,
      },
      {
        id: "explore",
        label: "Explore",
        active: isActivePath(pathname, "/thinking/") || isActivePath(pathname, "/about/"),
        panel: <NavigationPanel links={exploreLinks} pathname={pathname} onNavigate={closeNavigation} />,
      },
    ],
    [closeNavigation, exploreLinks, pathname, workLinks]
  );

  const mobileItems = useMemo<ExpandableNavbarItem[]>(
    () => [
      {
        id: "menu",
        label: (
          <>
            <Menu aria-hidden="true" className="mobile-nav-icon" size={16} />
            <span>Menu</span>
          </>
        ),
        panel: <NavigationPanel links={allLinks} pathname={pathname} onNavigate={closeNavigation} />,
      },
    ],
    [allLinks, closeNavigation, pathname]
  );

  const isContact = isActivePath(pathname, "/contact/");

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link
          className={`brand${pathname === "/" ? " brand--active" : ""}`}
          href="/"
          aria-label="Nathan, home"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={closeNavigation}
        >
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>NATHAN</span>
        </Link>
        <div className="nav-wrap">
          <div className="site-expandable-desktop">
            <ExpandableNavbar
              className="site-expandable-navbar"
              closeDelay={180}
              items={desktopItems}
              onOpenChange={handleDesktopOpenChange}
              openId={openId === "menu" ? null : openId}
              openOnHover
              openDelay={100}
              width="auto"
            />
          </div>
          <Link
            aria-current={isContact ? "page" : undefined}
            aria-label="Contact"
            className="nav-link nav-link--contact site-contact-link"
            href="/contact/"
            onClick={closeNavigation}
            onMouseEnter={() => setContactHovered(true)}
            onMouseLeave={() => setContactHovered(false)}
            onFocus={() => setContactFocused(true)}
            onBlur={() => setContactFocused(false)}
          >
            <RollingText text="Contact" trigger="manual" animate={contactHovered || contactFocused} duration={0.58} stagger={0.035} />
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
          <ThemeToggle />
          <div className="site-expandable-mobile">
            <ExpandableNavbar
              className="site-expandable-navbar site-expandable-navbar--mobile"
              closeDelay={180}
              items={mobileItems}
              onOpenChange={handleMobileOpenChange}
              openId={openId === "menu" ? "menu" : null}
              openOnHover={false}
              width="auto"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
