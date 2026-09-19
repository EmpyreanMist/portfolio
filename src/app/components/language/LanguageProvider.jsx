"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { copy } from "../../data/copy";
import { usePathname } from "next/navigation";

const LanguageContext = createContext(null);

export function LanguageProvider({ children, initialLanguage }) {
  const [language, setLanguage] = useState(initialLanguage);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = pathname === "/labs"
      ? `${language === "sv" ? "Lekplats" : "Playground"} | Christian Fryksten`
      : `Christian Fryksten | ${language === "sv" ? "Systemutvecklare och IT-specialist" : "System Developer & IT Specialist"}`;
    const frame = requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    return () => cancelAnimationFrame(frame);
  }, [language, pathname]);

  const changeLanguage = (nextLanguage) => {
    if (nextLanguage !== "sv" && nextLanguage !== "en") return;
    setLanguage(nextLanguage);
    document.cookie = `site-language=${nextLanguage}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  };

  const value = useMemo(
    () => ({ language, t: copy[language], setLanguage: changeLanguage }),
    [language],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used within LanguageProvider");
  return value;
}
