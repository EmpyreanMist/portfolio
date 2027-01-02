"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuredProjects, otherProjects } from "../../data/portfolio";
import { motion, reducedMotion } from "../../lib/motion";
import { useLanguage } from "../language/LanguageProvider";
import { localize } from "../../data/copy";

gsap.registerPlugin(ScrollTrigger);

const count = featuredProjects.length;
const ordinal = (n) => String(n).padStart(2, "0");

function ProjectLinks({ project }) {
  const { t, language } = useLanguage();
  return (
    <div className="project-links">
      {project.code && (
        <a href={project.code} target="_blank" rel="noopener noreferrer">
          {t.work[5]} <span>↗</span>
        </a>
      )}
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer">
          {project.demo ? (language === "sv" ? "Testa live" : "Try live") : t.work[6]} <span>↗</span>
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer">
          {language === "sv" ? "Se demo" : "Watch demo"} <span aria-hidden="true">▷</span>
        </a>
      )}
    </div>
  );
}

function ProjectPanel({ project, active, mobile = false }) {
  const { t, language } = useLanguage();
  const imageRef = useRef(null);
  const onMove = (event) => {
    if (!imageRef.current || mobile) return;
    const rect = imageRef.current.getBoundingClientRect();
    imageRef.current.style.setProperty(
      "--pointer-x",
      `${((event.clientX - rect.left) / rect.width - 0.5) * 10}px`,
    );
    imageRef.current.style.setProperty(
      "--pointer-y",
      `${((event.clientY - rect.top) / rect.height - 0.5) * 10}px`,
    );
  };
  const onLeave = () => {
    if (imageRef.current) {
      imageRef.current.style.setProperty("--pointer-x", "0px");
      imageRef.current.style.setProperty("--pointer-y", "0px");
    }
  };
  return (
    <article
      className={`project-panel ${active ? "project-panel--active" : ""}`}
      aria-hidden={!mobile && !active}
    >
      <div className="project-copy">
        <div className="project-kicker">
          <span>{project.number} / {ordinal(count)}</span>
          <span>{localize(project.type, language)}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{localize(project.description, language)}</p>
        <div className="project-tech">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <ProjectLinks project={project} />
      </div>
      <div
        className="project-visual"
        ref={imageRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ "--project-accent": project.accent }}
      >
        <div className="project-image">
          <Image
            style={project.showFullImage ? { objectFit: "contain" } : undefined}
            src={project.image}
            alt={localize(project.alt, language)}
            fill
            sizes="(max-width: 899px) 100vw, 55vw"
          />
        </div>
        <span className="visual-corner visual-corner--tl" />
        <span className="visual-corner visual-corner--br" />
        <span className="visual-label">
          FIG. {project.number} — {t.work[0]}
        </span>
      </div>
    </article>
  );
}

export default function SelectedWork() {
  const { t, language } = useLanguage();
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: stageRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * (count - 1 + 0.1)}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) =>
          setActive(Math.min(count - 1, Math.floor(self.progress * count))),
      });
      return () => trigger.kill();
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (reducedMotion() || !stageRef.current) return;
    const panel = stageRef.current.querySelectorAll(".project-panel")[active];
    if (!panel) return;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: motion.ease } });
      timeline
        .fromTo(
          panel.querySelector(".project-kicker"),
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: motion.reveal },
          0,
        )
        .fromTo(
          panel.querySelector("h3"),
          { clipPath: "inset(0 0 100% 0)", y: 22 },
          { clipPath: "inset(0 0 0% 0)", y: 0, duration: motion.transition },
          0.1,
        )
        .fromTo(
          panel.querySelector(".project-image img"),
          { scale: 1.12 },
          { scale: 1, duration: motion.cinematic },
          0,
        )
        .fromTo(
          panel.querySelectorAll(".project-tech, .project-links"),
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: motion.reveal },
          0.3,
        );
    }, stageRef);
    return () => ctx.revert();
  }, [active]);

  return (
    <section id="work" data-nav-section className="work-section section-shell">
      <div className="section-header">
        <span className="eyebrow">03 / {t.work[0]}</span>
        <h2 className="section-heading">
          {t.work[1]}
          <br />
          <em>{t.work[2]}</em>
        </h2>
        <p>
          {t.work[3]}
        </p>
      </div>
      <div className="work-stage" ref={stageRef}>
        <div className="work-rail">
          <span>{t.work[4]}</span>
          <div>
            <span style={{ width: `${100 / count}%`, transform: `translateX(${active * 100}%)` }} />
          </div>
          <span>{ordinal(active + 1)} / {ordinal(count)}</span>
        </div>
        <div className="project-stack">
          {featuredProjects.map((project, index) => (
            <ProjectPanel
              key={project.number}
              project={project}
              active={index === active}
            />
          ))}
        </div>
      </div>
      <div className="work-mobile">
        {featuredProjects.map((project) => (
          <ProjectPanel key={project.number} project={project} active mobile />
        ))}
      </div>
      <div className="more-work">
        <div>
          <span className="eyebrow">{t.work[7]}</span>
          <h3>
            {t.work[8]}
            <br />
            {t.work[9]}
          </h3>
        </div>
        <div className="more-work-list">
          {otherProjects.map((project, index) => (
            <div className="more-work-row" key={project.title}>
              <span>{ordinal(index + count + 1)}</span>
              <div>
                <strong>{project.title}</strong>
                <small>{localize(project.category, language)}</small>
              </div>
              <div className="more-work-links">
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} ${t.work[5]}`}
                >
                  {t.work[10]} ↗
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} ${t.work[6]}`}
                  >
                    {t.work[6]} ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
