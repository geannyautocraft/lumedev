"use client";

import { useLocale } from "@/lib/locale-context";

export default function Hero() {
  const { t } = useLocale();

  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="animate-fade-in-up">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Lume
        </h1>
      </div>
      <p className="animate-fade-in-up animate-delay-100 mt-4 text-xl text-text-secondary sm:text-2xl">
        {t.hero.tagline}
      </p>
      <p className="animate-fade-in-up animate-delay-200 mt-6 max-w-md text-base text-text-secondary/80">
        {t.hero.description}
      </p>
      <a
        href="#apps"
        className="animate-fade-in-up animate-delay-300 mt-10 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_0_20px_var(--color-accent-glow)] transition-all hover:shadow-[0_0_30px_var(--color-accent-glow)] hover:brightness-110"
      >
        {t.hero.cta}
      </a>
    </section>
  );
}
