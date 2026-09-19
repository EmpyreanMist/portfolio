"use client";

import Link from "next/link";
import { useLanguage } from "../components/language/LanguageProvider";

export default function CookiesPage() {
  const { language } = useLanguage();
  const swedish = language === "sv";

  return (
    <main className="cookie-page section-shell">
      <span className="eyebrow">{swedish ? "OM WEBBPLATSEN" : "ABOUT THIS SITE"}</span>
      <h1>{swedish ? "Kakor" : "Cookies"}</h1>
      <p>
        {swedish
          ? "Webbplatsen använder en kaka för att komma ihåg vilket språk du själv väljer. Ingen statistik- eller marknadsföringskaka används."
          : "This site uses one cookie to remember the language you choose. It does not use analytics or marketing cookies."}
      </p>
      <dl>
        <div><dt>{swedish ? "Namn" : "Name"}</dt><dd>site-language</dd></div>
        <div><dt>{swedish ? "Syfte" : "Purpose"}</dt><dd>{swedish ? "Visar webbplatsen på ditt valda språk vid nästa besök." : "Shows the site in your chosen language on your next visit."}</dd></div>
        <div><dt>{swedish ? "Innehåll" : "Content"}</dt><dd>sv {swedish ? "eller" : "or"} en</dd></div>
        <div><dt>{swedish ? "Sparas" : "Duration"}</dt><dd>{swedish ? "Upp till 12 månader från ditt senaste språkval." : "Up to 12 months from your most recent language selection."}</dd></div>
        <div><dt>{swedish ? "Avsändare" : "Provider"}</dt><dd>fryksten.dev</dd></div>
      </dl>
      <p>
        {swedish
          ? "Kakan sätts när du väljer språk. Du kan när som helst radera den i webbläsarens inställningar."
          : "The cookie is set when you choose a language. You can delete it at any time in your browser settings."}
      </p>
      <Link href="/">← {swedish ? "Tillbaka till portfolion" : "Back to portfolio"}</Link>
    </main>
  );
}
