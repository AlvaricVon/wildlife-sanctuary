"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="flex items-center gap-2 px-3 py-2 rounded-full glass-light text-xs font-medium text-forest-100 hover:text-forest-50 hover:bg-forest-800/40 transition-all"
      aria-label="Toggle language"
    >
      <Globe size={14} />
      <span className="uppercase tracking-wider">
        {lang === "id" ? "ID" : "EN"}
      </span>
      <span className="text-forest-300/60">/</span>
      <span className="uppercase tracking-wider text-forest-400/60">
        {lang === "id" ? "EN" : "ID"}
      </span>
    </button>
  );
}
