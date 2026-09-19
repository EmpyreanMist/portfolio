"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="language-switcher" role="group" aria-label={language === "sv" ? "Välj språk" : "Choose language"}>
      {["en", "sv"].map((option) => (
        <button key={option} type="button" onClick={() => setLanguage(option)}
          aria-pressed={language === option} lang={option}
          aria-label={option === "sv" ? "Svenska" : "English"}>
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
