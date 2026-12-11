"use client";

import { useState } from "react";
import { BrandMarkIcon, CloseIcon, MenuIcon } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Growth", href: "#growth" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)]/80 bg-[var(--bg-page)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-sm font-extrabold tracking-tight text-[var(--ink-primary)]"
        >
          <BrandMarkIcon className="h-8 w-8 shrink-0" />
          <span className="uppercase tracking-wider">{profile.shortBrand}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden items-center justify-center rounded-full bg-[var(--cta-bg)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)] sm:inline-flex"
          >
            Contact Me
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--ink-primary)] md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-mint)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--cta-bg)] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[var(--cta-ink)]"
            >
              Contact Me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
