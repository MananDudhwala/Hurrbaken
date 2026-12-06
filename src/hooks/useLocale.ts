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

function updateMetaTag(selector: string, attribute: "name" | "property", key: string, value: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", value);
}

export function useLocale() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const t = translations[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    updateMetaTag('meta[name="description"]', "name", "description", t.meta.description);
    updateMetaTag('meta[property="og:title"]', "property", "og:title", t.meta.title);
    updateMetaTag('meta[property="og:description"]', "property", "og:description", t.meta.description);
    updateMetaTag(
      'meta[property="og:locale"]',
      "property",
      "og:locale",
      locale === "nl" ? "nl_NL" : "en_US",
    );
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale, t.meta.description, t.meta.title]);

  return { locale, setLocale, t };
}
