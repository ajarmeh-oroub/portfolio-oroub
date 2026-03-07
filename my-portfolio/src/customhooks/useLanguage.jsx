import { useState, useEffect } from "react";
import translations from "../i18n/translations";

// Detect device language — returns 'ar' if Arabic, 'en' otherwise
function detectLanguage() {
  const lang = navigator.language || navigator.userLanguage || "en";
  return lang.startsWith("ar") ? "ar" : "en";
}

export default function useLanguage() {
  const [lang, setLang] = useState(() => {
    // 1. Check if user previously picked a language
    const saved = localStorage.getItem("portfolio-lang");
    if (saved === "ar" || saved === "en") return saved;
    // 2. Fall back to device language
    return detectLanguage();
  });

  // Apply dir and lang attributes to <html> whenever lang changes
  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    localStorage.setItem("portfolio-lang", lang);
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));
  const t = translations[lang];
  const isRTL = lang === "ar";

  return { lang, toggleLang, t, isRTL };
}