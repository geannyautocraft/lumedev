"use client";

import { useLocale } from "@/lib/locale-context";

export default function Contact() {
  const { t } = useLocale();

  return (
    <section
      id="contact"
      className="mx-auto max-w-2xl px-6 py-24 text-center"
    >
      <h2 className="animate-fade-in-up text-3xl font-bold tracking-tight">
        {t.contact.title}
      </h2>
      <p className="animate-fade-in-up animate-delay-100 mt-4 text-text-secondary">
        {t.contact.subtitle}
      </p>
      <a
        href="mailto:lumedev.co@gmail.com"
        className="animate-fade-in-up animate-delay-200 mt-6 inline-block rounded-full border border-border px-6 py-3 text-sm font-medium text-text-primary transition-all hover:border-accent hover:shadow-[0_0_20px_var(--color-accent-glow)]"
      >
        lumedev.co@gmail.com
      </a>
    </section>
  );
}
