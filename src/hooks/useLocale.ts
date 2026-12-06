import { useEffect, useState } from "react";
import { Locale, translations } from "../i18n/translations";

const STORAGE_KEY = "huurbaken-locale";

function getInitialLocale(): Locale {
  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "nl") {
      return saved;
    }
    if (window.navigator.language.toLowerCase().startsWith("nl")) {
      return "nl";
    }
  }
  return "en";
}

export function useLocale() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const t = translations[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale, t.meta.title]);

  return { locale, setLocale, t };
}
