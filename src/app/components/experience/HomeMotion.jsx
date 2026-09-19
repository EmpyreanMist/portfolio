"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, reducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function HomeMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    const setStage = (stage) =>
      window.dispatchEvent(
        new CustomEvent("core:stage", { detail: { stage } }),
      );
    const ctx = gsap.context(() => {
      const sections = [
        ["#intro", "intro"],
        ["#work", "work"],
        ["#technology", "technology"],
        ["#contact", "contact"],
      ];
      sections.forEach(([selector, stage]) =>
        ScrollTrigger.create({
          trigger: selector,
          start: "top 65%",
          end: "bottom 35%",
          onEnter: () => setStage(stage),
          onEnterBack: () => setStage(stage),
          onLeaveBack: () =>
            setStage(
              stage === "intro"
                ? "hero"
                : stage === "work"
                  ? "intro"
                  : stage === "technology"
                    ? "work"
                    : "technology",
            ),
        }),
      );

      if (reducedMotion()) return;
      gsap.fromTo(
        ".statement-line",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          stagger: 0.16,
          ease: "none",
          scrollTrigger: {
            trigger: ".statement",
            start: "top 72%",
            end: "bottom 48%",
            scrub: 0.6,
          },
        },
      );
      gsap.utils.toArray(".section-heading").forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 28, opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            duration: motion.reveal,
            ease: motion.ease,
            scrollTrigger: { trigger: heading, start: "top 84%", once: true },
          },
        );
      });
    });
    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        const hero = gsap.timeline({
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "+=55%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });
        hero
          .to(
            ".hero-name",
            {
              scale: 0.9,
              transformOrigin: "left center",
              xPercent: -2,
              opacity: 0.35,
            },
            0,
          )
          .to(".hero-support", { y: -55, opacity: 0 }, 0)
          .to(".hero-scroll", { opacity: 0 }, 0);
      },
    );
    let frameOne;
    let frameTwo;
    const alignHash = () => {
      frameOne = requestAnimationFrame(() => {
        frameTwo = requestAnimationFrame(() => {
          const target = document.getElementById(
            decodeURIComponent(window.location.hash.slice(1)),
          );
          if (!target) return;
          ScrollTrigger.refresh();
          const top = target.getBoundingClientRect().top + window.scrollY - 78;
          window.scrollTo({ top, behavior: "auto" });
        });
      });
    };
    const refresh = setTimeout(() => {
      ScrollTrigger.refresh();
      if (window.location.hash) alignHash();
    }, 300);
    window.addEventListener("hashchange", alignHash);
    return () => {
      clearTimeout(refresh);
      cancelAnimationFrame(frameOne);
      cancelAnimationFrame(frameTwo);
      window.removeEventListener("hashchange", alignHash);
      mm.revert();
      ctx.revert();
    };
  }, []);
  return null;
}
