"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, t, toggleLocale } = useLocale();

  const navLinks = [
    { label: t.nav.apps, href: "#apps" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#" className="text-lg font-semibold tracking-tight">
          Lume
        </a>

        <div className="flex items-center gap-6">
          {/* Desktop nav */}
          <nav className="hidden gap-8 sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Language toggle */}
          <button
            onClick={toggleLocale}
            className="rounded-full border border-border px-3 py-1 text-xs font-medium text-text-secondary transition-all hover:border-accent hover:text-text-primary"
          >
            {locale === "pt" ? "EN" : "PT"}
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden text-text-secondary"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {menuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-border/50 bg-bg/95 px-6 py-4 backdrop-blur-md sm:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
