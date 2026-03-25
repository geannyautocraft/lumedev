"use client";

import { useLocale } from "@/lib/locale-context";

export default function About() {
  const { t } = useLocale();

  return (
    <section
      id="about"
      className="mx-auto max-w-2xl px-6 py-24 text-center"
    >
      <h2 className="animate-fade-in-up text-3xl font-bold tracking-tight">
        {t.about.title}
      </h2>
      <p className="animate-fade-in-up animate-delay-100 mt-6 leading-relaxed text-text-secondary">
        {t.about.text}
      </p>
    </section>
  );
}
