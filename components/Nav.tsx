"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/content";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [homeActive, setHomeActive] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which home section is in view so the indicator follows the reader.
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = nav.map((n) => n.href.slice(2));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setHomeActive(`/#${visible[visible.length - 1].target.id}`);
        else if (window.scrollY < window.innerHeight * 0.5) setHomeActive(null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  // Mobile menu: lock scroll, focus the first link, close on Escape, restore focus.
  useEffect(() => {
    if (!open) return;
    const button = menuButton.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  const active = pathname === "/" ? homeActive : pathname.startsWith("/research") ? "/#research" : null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? "border-b border-line bg-ink/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center border border-line-strong font-mono text-[0.625rem] tracking-tight text-paper transition-colors group-hover:border-accent group-hover:text-accent"
          >
            PYK
          </span>
          <span className="sr-only text-sm font-medium tracking-tight sm:not-sr-only">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative px-3 py-2 text-[0.8125rem] transition-colors hover:text-paper ${
                      isActive ? "text-paper" : "text-muted"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-500 ease-out-expo ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.cv}
            download
            className="inline-flex h-9 items-center gap-2 border border-line-strong px-3.5 text-[0.8125rem] font-medium transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
          >
            CV <span aria-hidden="true">↓</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-9 items-center gap-2 px-2 text-[0.8125rem] md:hidden"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span className={`absolute left-0 h-px w-4 bg-paper transition-transform duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-paper transition-transform duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu: a full-height editorial index rather than a squeezed desktop bar. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100svh-4rem)] overflow-y-auto bg-ink px-5 pb-10 pt-6 md:hidden"
      >
        <nav aria-label="Mobile">
          <ol className="border-t border-line">
            {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 text-4xl font-medium tracking-[-0.04em] fade-in"
                  style={{ "--d": i } as React.CSSProperties}
                >
                  {item.label}
                  <span className="label">0{i}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-10 grid gap-3 text-sm text-muted">
          <a href={`mailto:${site.email}`} className="text-paper underline">{site.email}</a>
          <p>{site.location}</p>
        </div>
      </div>
    </header>
  );
}
