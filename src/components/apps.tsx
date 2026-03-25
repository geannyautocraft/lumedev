"use client";

import { useLocale } from "@/lib/locale-context";
import AppCard from "./app-card";

const icons = {
  hydrio: (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  linea: (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M4 12h10M4 17h13" />
    </svg>
  ),
  newApp: (
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  ),
};

export default function Apps() {
  const { t } = useLocale();

  const apps = [
    { ...t.apps.hydrio, icon: icons.hydrio },
    { ...t.apps.linea, icon: icons.linea },
    { ...t.apps.newApp, icon: icons.newApp, comingSoon: true },
  ];

  return (
    <section id="apps" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="animate-fade-in-up text-center text-3xl font-bold tracking-tight">
        {t.apps.title}
      </h2>
      <p className="animate-fade-in-up animate-delay-100 mt-3 text-center text-text-secondary">
        {t.apps.subtitle}
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app, i) => (
          <div
            key={app.name}
            className={`animate-fade-in-up ${
              i === 0
                ? "animate-delay-200"
                : i === 1
                  ? "animate-delay-300"
                  : "animate-delay-400"
            }`}
          >
            <AppCard {...app} comingSoonLabel={t.apps.comingSoon} />
          </div>
        ))}
      </div>
    </section>
  );
}
