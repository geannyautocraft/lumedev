"use client";

import { useLocale } from "@/lib/locale-context";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-border/50 py-8 text-center text-sm text-text-secondary">
      <p>&copy; {new Date().getFullYear()} Lume. {t.footer.copy}</p>
    </footer>
  );
}
