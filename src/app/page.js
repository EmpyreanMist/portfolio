"use client";

import Image from "next/image";
import Link from "next/link";
import { localize } from "./data/copy";
import { useLanguage } from "./components/language/LanguageProvider";
import HomeMotion from "./components/experience/HomeMotion";
import MagneticLink from "./components/experience/MagneticLink";
import SelectedWork from "./components/experience/SelectedWork";
import { contact, experience } from "./data/portfolio";

const disciplines = [
  {
    number: "01",
    name: "FRONTEND",
    items: "React · Next.js · TypeScript · CSS · React Native",
  },
  {
    number: "02",
    name: "BACKEND",
    items: "Node.js · Express · REST APIs · Spring Boot",
  },
  {
    number: "03",
    name: "JAVA",
    items: "Object oriented design · Maven · JUnit · CLI tools",
  },
  {
    number: "04",
    name: "DATA",
    items: "MongoDB · PostgreSQL · Supabase · Elasticsearch",
  },
  {
    number: "05",
    name: "DELIVERY",
    items: "Git · Docker · GitHub Actions · Vercel",
  },
];

export default function Home() {
  const { t, language } = useLanguage();
  return (
    <main className="home-page">
      <HomeMotion />
      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">
            <span className="tiny-cross">✳</span> {t.hero[0]}
          </p>
          <h1 className="hero-name">
            <span>CHRISTIAN</span>
            <span>
              FRYKSTEN<span className="hero-period">.</span>
            </span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-support">
              {t.hero[1]}
            </p>
            <div className="hero-actions">
              <MagneticLink className="button button--primary" href="#experience">
                {t.hero[2]} <span>↘</span>
              </MagneticLink>
              <MagneticLink className="button button--text" href="/labs">
                {t.hero[3]} <span>↗</span>
              </MagneticLink>
            </div>
          </div>
        </div>
        <div className="hero-annotation" aria-hidden="true">
          <span>CF / 001</span>
          <span>{t.hero[4]}</span>
        </div>
        <a className="hero-scroll" href="#intro">
          {t.hero[5]} <span>↓</span>
        </a>
      </section>

      <section className="intro-section section-shell" id="intro">
        <div className="intro-top">
          <span className="eyebrow">01 / {t.intro[0]}</span>
          <span className="micro-note">{t.intro[1]}&nbsp; ↗</span>
        </div>
        <div className="statement">
          <p>{t.intro[2]}</p>
          <h2>
            <span className="statement-line">{t.intro[3]}</span>
            <span className="statement-line">{t.intro[4]}</span>
            <span className="statement-line outlined">{t.intro[5]}</span>
            <span className="statement-line">{t.intro[6]}</span>
          </h2>
        </div>
        <div className="intro-end">
          <p>{t.intro[7]}</p>
          <span>↓</span>
        </div>
      </section>

      <section
        className="experience-section section-shell"
        id="experience"
        data-nav-section
      >
        <div className="experience-head">
          <span className="eyebrow">02 / {t.experience[0]}</span>
          <h2 className="section-heading">
            {t.experience[1]}
            <br />
            <em>{t.experience[2]}</em>
          </h2>
          <p>{t.experience[3]}</p>
        </div>
        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.place}>
              <span className="timeline-date">{localize(item.date, language)}</span>
              <div>
                <h3>{localize(item.role, language)}</h3>
                <strong>{localize(item.place, language)}</strong>
                <p>{localize(item.description, language)}</p>
                <div className="timeline-links">
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.experience[4]} ↗
                    </a>
                  )}
                  {item.code && (
                    <a
                      href={item.code}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.experience[5]} ↗
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>


      <SelectedWork />

      <section className="about-section section-shell" id="about">
        <div className="about-image">
          <Image
            src="/images/christian.jpg"
            alt={t.about[4]}
            fill
            sizes="(max-width: 767px) 100vw, 38vw"
          />
          <span>{t.about[3]} ↗</span>
        </div>
        <div className="about-copy">
          <span className="eyebrow">04 / {t.about[0]}</span>
          <h2 className="section-heading">
            {t.about[1]}
            <br />
            <em>{t.about[2]}</em>
          </h2>
          <p className="about-lead">
            {t.about[5]}
          </p>
          <p>
            {t.about[6]}
          </p>
          <div className="about-facts">
            <div>
              <span>{t.about[7]}</span>
              <a
                href="https://www.lernia.se/utbildning/yrkeshogskoleutbildning/systemutvecklare-i-java-och-javascript/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.about[11]} ↗
              </a>
            </div>
            <div>
              <span>{t.about[8]}</span>
              <a
                href="/images/spring-boot-fundamentals.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Spring Boot: Mastering the Fundamentals ↗
              </a>
            </div>
            <div>
              <span>{t.about[9]}</span>
              <a
                href="https://www.freecodecamp.org/certification/christianfryksten/responsive-web-design"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.about[12]} ↗
              </a>
            </div>
            <div>
              <span>{t.about[8]}</span>
              <a
                href="https://www.udemy.com/certificate/UC-ef294d0f-6d72-4947-9164-545980a0512d/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Full-Stack Web Development Bootcamp ↗
              </a>
            </div>
            <div>
              <span>{t.about[10]}</span>
              <a
                href="https://www.udemy.com/course/java-the-complete-java-developer-course/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.about[13]} ↗
              </a>
            </div>
          </div>
          <div className="cv-links">
            <a
              href={contact.cvEnglish}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.about[14]} / EN ↗
            </a>
            <a
              href={contact.cvSwedish}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.about[14]} / SV ↗
            </a>
          </div>
        </div>
      </section>

      <section className="technology-section section-shell" id="technology">
        <div className="technology-head">
          <span className="eyebrow">05 / {t.technology[0]}</span>
          <h2 className="section-heading">
            {t.technology[1]}
            <br />
            <em>{t.technology[2]}</em>
          </h2>
          <p>
            {t.technology[3]}
          </p>
        </div>
        <div className="discipline-list">
          {disciplines.map((item) => (
            <div className="discipline" key={item.number}>
              <span>{item.number}</span>
              <h3>{t.technology[Number(item.number) + 3]}</h3>
              <p>{item.number === "03" ? t.technology[9] : item.items}</p>
              <span aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="playground-teaser section-shell">
        <div>
          <span className="eyebrow">06 / {t.teaser[0]}</span>
          <h2>
            <em>{t.teaser[1]}</em>
            <br />
            {t.teaser[2]}
          </h2>
        </div>
        <div>
          <p>
            {t.teaser[3]}
          </p>
          <MagneticLink className="button button--primary" href="/labs">
            {t.teaser[4]} <span>↗</span>
          </MagneticLink>
        </div>
      </section>

      <section
        className="contact-section section-shell"
        id="contact"
        data-nav-section
      >
        <span className="eyebrow">07 / {t.contact[0]}</span>
        <p>{t.contact[1]}</p>
        <a className="contact-title" href={`mailto:${contact.email}`}>
          {t.contact[2]}
          <br />
          {t.contact[3]}<span>↗</span>
        </a>
        <div className="contact-bottom">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <div>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              GITHUB ↗
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LINKEDIN ↗
            </a>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} CHRISTIAN FRYKSTEN</span>
        <span>{t.contact[4]}</span>
        <Link href="/cookies">{language === "sv" ? "KAKOR" : "COOKIES"}</Link>
        <a href="#top">{t.contact[5]} ↑</a>
      </footer>
    </main>
  );
}
