"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "../language/LanguageProvider";
import LanguageSwitcher from "../language/LanguageSwitcher";

const links = [
  { href: "/#experience", id: "experience" },
  { href: "/#work", id: "work" },
  { href: "/labs", id: "playground" },
  { href: "/#contact", id: "contact" },
];

export default function SiteNav() {
  const { t, language } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    setOpen(false);
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (pathname === "/" && window.scrollY < window.innerHeight * 0.4)
        setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = document.querySelectorAll("[data-nav-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting);
        if (entered) setActive(entered.target.id);
        else
          setActive((current) =>
            entries.some((entry) => entry.target.id === current) ? "" : current,
          );
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-nav ${scrolled || open ? "site-nav--solid" : ""}`}>
      <nav className="nav-inner" aria-label={t.nav[7]}>
        <Link
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label={language === "sv" ? "Christian Fryksten, startsida" : "Christian Fryksten, home"}
        >
          <span className="brand-mark">
            C<span>F</span>
          </span>
          <span className="brand-name">
            CHRISTIAN
            <br />
            FRYKSTEN
          </span>
        </Link>
        <div className="nav-links">
          {links.map((link, index) => (
            <Link
              key={link.id}
              href={link.href}
              className={
                (
                  pathname === "/labs"
                    ? link.id === "playground"
                    : active === link.id
                )
                  ? "is-active"
                  : ""
              }
            >
              {t.nav[index]}
              <span />
            </Link>
          ))}
        </div>
        <Link
          href="mailto:christianfryksten1@gmail.com"
          className="nav-availability"
        >
          <span className="status-dot" /> {t.nav[4]}{" "}
          <span aria-hidden="true">↗</span>
        </Link>
        <LanguageSwitcher />
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? t.nav[6] : t.nav[5]}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </nav>
      <div
        className={`mobile-menu ${open ? "mobile-menu--open" : ""}`}
        aria-hidden={!open}
      >
        {links.map((link, i) => (
          <Link
            key={link.id}
            href={link.href}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
          >
            <small>0{i + 1}</small>
            {t.nav[i]}
            <span>↗</span>
          </Link>
        ))}
        <p>{t.nav[8]}</p>
      </div>
    </header>
  );
}
